/* Constellation Lab : le rendu de la carte du ciel (Canvas 2D, 3D faite main, sans dépendance).
   Le plan de la carte est le sol (X, Z) ; la hauteur d'une étoile est Y. Vue « carte » = caméra à la verticale, sans perspective. */
(function (G) {
  'use strict';
  const GOLD = '#d9b86a', ICE = '#cfe6ff', CORAL = '#e8846b', W0 = 960, H0 = 600, D = 1700, HZ = 3;
  const TAU = Math.PI * 2;
  const lerp = (a, b, t) => a + (b - a) * t;
  function rng(seed) { let a = seed >>> 0; return () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  const rgba = (hex, a) => { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; };

  /* Voie lactée : bruit fractal calculé une fois, dans une petite image étirée. */
  function milkyWay() {
    const w = 320, h = 200, c = document.createElement('canvas'); c.width = w; c.height = h;
    const g = c.getContext('2d'), img = g.createImageData(w, h), r = rng(3);
    const grid = (n) => { const a = []; for (let i = 0; i < (n + 1) * (n + 1); i++) a.push(r()); return (x, y) => { const X = Math.floor(x), Y = Math.floor(y), fx = x - X, fy = y - Y, sx = fx * fx * (3 - 2 * fx), sy = fy * fy * (3 - 2 * fy), v = (i, j) => a[((Y + j) % n) * (n + 1) + ((X + i) % n)]; return lerp(lerp(v(0, 0), v(1, 0), sx), lerp(v(0, 1), v(1, 1), sx), sy); }; };
    const oct = [grid(64), grid(64), grid(64), grid(64), grid(64)];
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      let v = 0, amp = .5, fr = 1;
      for (let o = 0; o < 5; o++) { v += oct[o](x / w * 4 * fr + o * 7, y / h * 9 * fr + o * 3) * amp; amp *= .5; fr *= 2; }
      const band = Math.exp(-Math.pow((y / h - x / w * .9 - .05) / .22, 2));
      const a = Math.max(0, Math.min(1, v * 2.2 - 1.05)) * band;
      const i = (y * w + x) * 4; img.data[i] = 192; img.data[i + 1] = 204; img.data[i + 2] = 255; img.data[i + 3] = a * 255;
    }
    g.putImageData(img, 0, 0); return c;
  }

  function Sky(canvas) {
    this.cv = canvas; this.ctx = canvas.getContext('2d');
    this.cam = { yaw: 0, elev: Math.PI / 2, m: 0, zoom: 1 }; this.camT = Object.assign({}, this.cam);
    this.spin = false; this.disp = { stars: {}, links: {}, comets: {}, texts: {} };
    this.target = null; this.focus = null; this.sel = null; this.pending = null; this.hover = null;
    this.hit = { stars: [], links: [], comets: [], texts: [] };
    const r = rng(20); this.bg = [];
    for (let i = 0; i < 900; i++) this.bg.push({ X: (r() - .5) * 2400, Z: (r() - .5) * 1700, Y: (r() - .5) * 1600, s: r() < .9 ? .4 + r() * .8 : 1.2 + r() * 1, a: .25 + r() * .7, tw: r() < .08 ? 2 + r() * 4 : 0, ph: r() * TAU });
    this.milky = milkyWay(); this.t = performance.now(); this.last = this.t;
    this.resize(); this.loop = this.loop.bind(this); requestAnimationFrame(this.loop);
  }

  Sky.prototype.resize = function () {
    const r = this.cv.getBoundingClientRect(), dpr = Math.min(2, window.devicePixelRatio || 1);
    this.W = Math.max(1, r.width); this.H = Math.max(1, r.height); this.dpr = dpr;
    this.cv.width = Math.round(this.W * dpr); this.cv.height = Math.round(this.H * dpr);
  };

  /** Nouvel état à afficher. opts.stagger : les éléments nouveaux apparaissent l'un après l'autre. */
  Sky.prototype.setState = function (st, opts) {
    opts = opts || {}; const now = performance.now(), d = this.disp; let order = 0;
    const step = opts.stagger ? 380 : 0, born = () => now + (opts.instant ? 0 : order++ * step);
    this.target = st; this.focus = opts.focus || null;
    Object.values(st.stars).forEach(s => { if (!d.stars[s.id]) d.stars[s.id] = { x: s.x, y: s.y, z: opts.instant ? s.z : 0, eclat: opts.instant ? s.eclat : 0, alpha: opts.instant ? 1 : 0, la: this.labelTarget(s), t0: born() }; });
    st.links.forEach(l => { const k = Scen.linkKey(l); if (!d.links[k]) d.links[k] = { prog: opts.instant ? 1 : 0, alpha: 1, t0: born() }; });
    Object.values(st.comets).forEach(c => { if (!d.comets[c.id]) d.comets[c.id] = { x: c.x, y: c.y, angle: c.angle, alpha: opts.instant ? 1 : 0, t0: born() }; });
    Object.values(st.texts).forEach(t => { if (!d.texts[t.id]) d.texts[t.id] = { x: t.x, y: t.y, alpha: opts.instant ? 1 : 0, t0: born() }; });
    if (opts.view !== false) this.setView(st.view, st.spin, opts.viewDur);
  };

  /** Opacité visée pour le nom d'une étoile : masqué (à faire deviner), sauf si l'enseignant révèle tout (touche N). */
  Sky.prototype.labelTarget = function (s) {
    const hide = (s.hidden || (this.target && this.target.names === false)) && !this.revealAll;
    return hide ? (this.editing ? .35 : 0) : 1;
  };

  /** Carte à plat ou relief. dur : durée de la bascule en secondes (lente pour un effet de révélation). */
  Sky.prototype.setView = function (view, spin, dur) {
    const c = this.camT, cam = this.cam;
    this.spin = !!spin && view === '3d';
    if (view === this.view && !dur) return;
    if (view === '3d') { const was3d = this.view === '3d' && cam.m > .5; c.yaw = was3d ? cam.yaw : cam.yaw - .55; c.elev = was3d ? cam.elev : .42; c.m = 1; if (!was3d) c.zoom = .9; }
    else { c.yaw = Math.round(cam.yaw / TAU) * TAU; c.elev = Math.PI / 2; c.m = 0; c.zoom = 1; }
    this.view = view;
    this.tw = { from: { yaw: cam.yaw, elev: cam.elev, m: cam.m }, to: { yaw: c.yaw, elev: c.elev, m: c.m }, t0: performance.now(), dur: (dur || 1.6) * 1000 };
  };

  Sky.prototype.loop = function (now) {
    const dt = Math.min(.1, (now - this.last) / 1000); this.last = now; this.t = now;
    this.update(dt, now); this.draw(this.ctx, this.W, this.H, this.dpr, now);
    requestAnimationFrame(this.loop);
  };

  Sky.prototype.update = function (dt, now) {
    const c = this.cam, T = this.camT;
    if (this.dragging) { this.tw = null; c.yaw = T.yaw; c.elev = T.elev; }
    else if (this.tw) { // bascule : courbe douce, durée fixe
      const p = Math.min(1, (now - this.tw.t0) / this.tw.dur), e = p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
      ['yaw', 'elev', 'm'].forEach(k => { c[k] = lerp(this.tw.from[k], this.tw.to[k], e); });
      if (p >= 1) this.tw = null;
    } else if (this.spin) { c.yaw += dt * .16; T.yaw = c.yaw; }
    c.zoom = lerp(c.zoom, T.zoom, 1 - Math.exp(-dt * 5));
    const st = this.target; if (!st) return;
    const d = this.disp, f = 1 - Math.exp(-dt * 5.5), fa = 1 - Math.exp(-dt * 4);
    for (const id in d.stars) {
      const o = d.stars[id], s = st.stars[id]; if (now < o.t0) continue;
      if (s) { o.x = lerp(o.x, s.x, f); o.y = lerp(o.y, s.y, f); o.z = lerp(o.z, s.z, f * .8); o.eclat = lerp(o.eclat, s.eclat, f); o.alpha = lerp(o.alpha, 1, fa); o.la = lerp(o.la == null ? 1 : o.la, this.labelTarget(s), 1 - Math.exp(-dt * 2.5)); }
      else { o.alpha = lerp(o.alpha, 0, fa * 1.5); o.eclat = lerp(o.eclat, 0, f); if (o.alpha < .01) delete d.stars[id]; }
    }
    const live = new Set(st.links.map(Scen.linkKey));
    for (const k2 in d.links) {
      const o = d.links[k2]; if (now < o.t0) continue;
      if (live.has(k2)) { o.prog = Math.min(1, o.prog + dt * 1.6); o.alpha = lerp(o.alpha, 1, fa); }
      else { o.alpha = lerp(o.alpha, 0, fa * 1.5); if (o.alpha < .01) delete d.links[k2]; }
    }
    for (const id in d.comets) {
      const o = d.comets[id], s = st.comets[id]; if (now < o.t0) continue;
      if (s) { o.x = lerp(o.x, s.x, f); o.y = lerp(o.y, s.y, f); o.angle = lerp(o.angle, s.angle, f); o.alpha = lerp(o.alpha, 1, fa * .7); }
      else { o.alpha = lerp(o.alpha, 0, fa); if (o.alpha < .01) delete d.comets[id]; }
    }
    for (const id in d.texts) {
      const o = d.texts[id], s = st.texts[id]; if (now < o.t0) continue;
      if (s) { o.x = lerp(o.x, s.x, f); o.y = lerp(o.y, s.y, f); o.alpha = lerp(o.alpha, 1, fa * .6); }
      else { o.alpha = lerp(o.alpha, 0, fa); if (o.alpha < .01) delete d.texts[id]; }
    }
  };

  /* Projection : point du monde (X, Y, Z) → écran. */
  Sky.prototype.projector = function (W, H) {
    const c = this.cam, base = Math.min(W / W0, H / H0), sc = base * c.zoom, cx = W / 2, cy = H / 2 + (1 - Math.sin(c.elev)) * 30 * base;
    const cy_ = Math.cos(c.yaw), sy_ = Math.sin(c.yaw), ce = Math.cos(c.elev), se = Math.sin(c.elev), m = c.m;
    const P = (X, Y, Z) => {
      const x1 = X * cy_ - Z * sy_, z1 = X * sy_ + Z * cy_;
      const sy = z1 * se - Y * ce, depth = -(z1 * ce + Y * se) * (1 - m * 0) ;
      const kk = D / (D + depth), k = 1 + (kk - 1) * m;
      return { x: cx + x1 * k * sc, y: cy + sy * k * sc, k: k, depth: depth, ok: D + depth > 160 };
    };
    P.sc = sc; P.base = base; P.cx = cx; P.cy = cy;
    P.map = (x, y, z) => P(x / 100 * W0 - W0 / 2, (z || 0) * HZ, y / 100 * H0 - H0 / 2);
    return P;
  };

  /** Point de la carte (en %) sous un point de l'écran, en vue à plat. */
  Sky.prototype.screenToMap = function (px, py) {
    const P = this.projector(this.W, this.H), c = this.cam;
    const x1 = (px - P.cx) / P.sc, z1 = (py - P.cy) / P.sc / Math.max(.2, Math.sin(c.elev));
    const X = x1 * Math.cos(c.yaw) + z1 * Math.sin(c.yaw), Z = -x1 * Math.sin(c.yaw) + z1 * Math.cos(c.yaw);
    return { x: (X + W0 / 2) / W0 * 100, y: (Z + H0 / 2) / H0 * 100 };
  };

  Sky.prototype.draw = function (ctx, W, H, dpr, now, opts) {
    opts = opts || {};
    const P = this.projector(W, H), sc = P.sc, base = P.base, m = this.cam.m, st = this.target, d = this.disp;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    // Fond
    const bg = ctx.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, Math.max(W, H) * .75);
    bg.addColorStop(0, '#16295a'); bg.addColorStop(1, '#060b1a'); ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
    // Voie lactée (léger décalage quand la carte tourne)
    const mw = W0 * 1.5 * base, mh = H0 * 1.5 * base, par = (this.cam.yaw % TAU) * 60 * base * m;
    ctx.save(); ctx.globalAlpha = .5 - .15 * m; ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(this.milky, W / 2 - mw / 2 - par, H / 2 - mh / 2 + (Math.PI / 2 - this.cam.elev) * 40 * base, mw, mh); ctx.restore();
    // Étoiles du fond
    const tw = now / 1000;
    for (const s of this.bg) {
      const p = P(s.X, s.Y * m, s.Z); if (!p.ok) continue;
      if (p.x < -4 || p.y < -4 || p.x > W + 4 || p.y > H + 4) continue;
      let a = s.a; if (s.tw) a = .2 + .8 * (.5 + .5 * Math.sin(tw * TAU / s.tw + s.ph));
      ctx.globalAlpha = a; ctx.fillStyle = '#fff';
      const r = Math.max(.35, s.s * base * Math.min(2, p.k));
      ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, TAU); ctx.fill();
    }
    ctx.globalAlpha = 1;
    // Planisphère, posé sur le sol
    ctx.save(); ctx.strokeStyle = GOLD; ctx.globalAlpha = .55;
    const ring = (r, w, dash) => { ctx.lineWidth = w * base; ctx.setLineDash(dash ? dash.map(v => v * base) : []); ctx.beginPath(); for (let i = 0; i <= 120; i++) { const a = i / 120 * TAU, p = P(Math.cos(a) * r, 0, Math.sin(a) * r); i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y); } ctx.stroke(); };
    ring(270, 2); ring(256, .8); ring(180, .6, [2, 5]); ring(96, .6, [2, 5]);
    ctx.setLineDash([]); ctx.lineWidth = 1 * base; ctx.beginPath();
    for (let i = 0; i < 360; i += 5) { const a = i * Math.PI / 180, l = i % 30 ? 6 : 14, p1 = P(Math.cos(a) * 270, 0, Math.sin(a) * 270), p2 = P(Math.cos(a) * (270 - l), 0, Math.sin(a) * (270 - l)); ctx.moveTo(p1.x, p1.y); ctx.lineTo(p2.x, p2.y); }
    ctx.stroke(); ctx.globalAlpha = .27; ctx.lineWidth = .5 * base; ctx.beginPath();
    const o = P(0, 0, 0);
    for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6, p = P(Math.cos(a) * 256, 0, Math.sin(a) * 256); ctx.moveTo(o.x, o.y); ctx.lineTo(p.x, p.y); }
    ctx.stroke();
    // Axe de la hauteur (seulement en relief)
    if (m > .02 && st) {
      const a1 = P(0, -260, 0), a2 = P(0, 250, 0);
      ctx.globalAlpha = .5 * m; ctx.lineWidth = 1 * base; ctx.setLineDash([3 * base, 4 * base]); ctx.beginPath(); ctx.moveTo(a1.x, a1.y); ctx.lineTo(a2.x, a2.y); ctx.stroke(); ctx.setLineDash([]);
      ctx.beginPath(); ctx.moveTo(a2.x - 5 * base, a2.y + 9 * base); ctx.lineTo(a2.x, a2.y); ctx.lineTo(a2.x + 5 * base, a2.y + 9 * base); ctx.stroke();
      ctx.globalAlpha = .85 * m; ctx.fillStyle = GOLD; ctx.font = `italic ${13 * base}px Georgia, serif`; ctx.textAlign = 'center';
      ctx.textAlign = 'left';
      const parts = String(st.axis).split(/\s+(?:ou|or|o)\s+/).map(t => t.replace(/\s*\((?:en )?(?:haut|bas|top|bottom|above|below|arriba|abajo)\)\s*/gi, '').trim());
      if (parts.length === 2) { ctx.fillText('↑ ' + parts[0], a2.x + 9 * base, a2.y + 4 * base); ctx.fillText('↓ ' + parts[1], a1.x + 9 * base, a1.y + 4 * base); }
      else ctx.fillText(st.axis, a2.x + 9 * base, a2.y + 4 * base);
    }
    ctx.restore();
    if (!st) return;

    const focus = this.focus && this.focus.length ? new Set(this.focus) : null;
    const dim = id => focus && !focus.has(id) ? .32 : 1;
    // Positions projetées des étoiles
    const SP = {};
    for (const id in d.stars) { const o = d.stars[id], s = st.stars[id] || o.last; if (!s) continue; o.last = s; SP[id] = { p: P.map(o.x, o.y, o.z), f: P.map(o.x, o.y, 0), o, s }; }
    this.hit = { stars: [], links: [], comets: [], texts: [] };
    // Lignes de rappel vers le sol (en relief)
    if (m > .02) {
      ctx.save(); ctx.strokeStyle = GOLD;
      for (const id in SP) {
        const { p, f, o } = SP[id]; if (!p.ok) continue;
        ctx.globalAlpha = .7 * m * o.alpha * dim(id); ctx.lineWidth = 1.2 * base; ctx.lineCap = "round"; ctx.setLineDash([.5 * base, 4 * base]);
        ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(f.x, f.y); ctx.stroke(); ctx.setLineDash([]);
        ctx.beginPath(); for (let i = 0; i <= 20; i++) { const a = i / 20 * TAU, q = P.map(o.x + Math.cos(a) * .9, o.y + Math.sin(a) * 1.44, 0); i ? ctx.lineTo(q.x, q.y) : ctx.moveTo(q.x, q.y); } ctx.stroke();
      }
      ctx.restore();
    }
    // Liens
    const allLinks = {}; st.links.forEach(l => allLinks[Scen.linkKey(l)] = l);
    for (const key in d.links) {
      const o = d.links[key], l = allLinks[key] || o.l; if (!l) continue; o.l = l;
      const A = SP[l.a], B = SP[l.b]; if (!A || !B || !A.p.ok || !B.p.ok) continue;
      const pr = o.prog < 1 ? 1 - Math.pow(1 - o.prog, 3) : 1, a = A.p, b = { x: lerp(A.p.x, B.p.x, pr), y: lerp(A.p.y, B.p.y, pr) };
      const fa = o.alpha * Math.min(A.o.alpha, B.o.alpha) * Math.max(dim(l.a), dim(l.b)) * (focus && !(focus.has(l.a) || focus.has(l.b)) ? .9 : 1);
      ctx.save(); const sel = this.sel && this.sel.kind === 'link' && this.sel.id === key;
      const fw = l.force || 1, kk = (A.p.k + B.p.k) / 2;
      if (l.type === 'relation') { ctx.strokeStyle = GOLD; ctx.globalAlpha = .95 * fa; ctx.lineWidth = (1.2 + fw * .6) * base * kk; ctx.setLineDash([]); }
      else if (l.type === 'influence') { ctx.strokeStyle = GOLD; ctx.globalAlpha = .75 * fa; ctx.lineWidth = (.9 + fw * .5) * base * kk; ctx.setLineDash([5 * base, 6 * base]); }
      else { ctx.strokeStyle = CORAL; ctx.globalAlpha = .85 * fa; ctx.lineWidth = (.9 + fw * .6) * base * kk; ctx.setLineDash([2 * base, 4 * base]); }
      if (sel) { ctx.shadowColor = '#fff'; ctx.shadowBlur = 8; }
      ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); ctx.setLineDash([]);
      if (l.type === 'influence' && pr > .6) { // pointe de flèche au milieu
        const t = .58, mx = lerp(A.p.x, B.p.x, t), my = lerp(A.p.y, B.p.y, t), an = Math.atan2(B.p.y - A.p.y, B.p.x - A.p.x), L = 7 * base;
        ctx.globalAlpha = .9 * fa; ctx.beginPath(); ctx.moveTo(mx - Math.cos(an - .45) * L, my - Math.sin(an - .45) * L); ctx.lineTo(mx, my); ctx.lineTo(mx - Math.cos(an + .45) * L, my - Math.sin(an + .45) * L); ctx.stroke();
      }
      ctx.restore();
      this.hit.links.push({ id: key, x1: A.p.x, y1: A.p.y, x2: B.p.x, y2: B.p.y });
    }
    // Lien en cours de tracé (outil Relier)
    if (this.pending && SP[this.pending.from]) {
      const A = SP[this.pending.from].p; ctx.save(); ctx.strokeStyle = this.pending.type === 'tension' ? CORAL : GOLD; ctx.globalAlpha = .7; ctx.lineWidth = 1.4 * base;
      ctx.setLineDash(this.pending.type === 'relation' ? [] : [5 * base, 6 * base]); ctx.beginPath(); ctx.moveTo(A.x, A.y); ctx.lineTo(this.pending.x, this.pending.y); ctx.stroke(); ctx.restore();
    }
    // Étoiles, de la plus lointaine à la plus proche
    const order = Object.keys(SP).sort((a, b) => SP[b].p.depth - SP[a].p.depth);
    const labels = [];
    for (const id of order) {
      const { p, o, s } = SP[id]; if (!p.ok || o.eclat < .02) continue;
      const col = Scen.COLORS[s.color] || Scen.COLORS.or, al = o.alpha * dim(id);
      const r = (.6 + o.eclat * .85) * base * p.k;
      ctx.save(); ctx.globalAlpha = al;
      const halo = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r * 4.2);
      halo.addColorStop(0, rgba(col, .55)); halo.addColorStop(.35, rgba(col, .16)); halo.addColorStop(1, rgba(col, 0));
      ctx.fillStyle = halo; ctx.beginPath(); ctx.arc(p.x, p.y, r * 4.2, 0, TAU); ctx.fill();
      if (o.eclat > 4.6) { // aigrettes
        const L = r * 7 * Math.min(1, (o.eclat - 4.6) / 1.8), w = r * .6; ctx.fillStyle = col; ctx.globalAlpha = al * .85;
        ctx.beginPath(); ctx.moveTo(p.x, p.y - L); ctx.lineTo(p.x + w, p.y); ctx.lineTo(p.x, p.y + L); ctx.lineTo(p.x - w, p.y); ctx.closePath();
        ctx.moveTo(p.x - L, p.y); ctx.lineTo(p.x, p.y + w); ctx.lineTo(p.x + L, p.y); ctx.lineTo(p.x, p.y - w); ctx.closePath(); ctx.fill();
      }
      ctx.globalAlpha = al; ctx.fillStyle = col; ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, TAU); ctx.fill();
      if (focus && focus.has(id)) { const pu = .5 + .5 * Math.sin(now / 300); ctx.strokeStyle = GOLD; ctx.globalAlpha = .35 + .4 * pu; ctx.lineWidth = 1.2 * base; ctx.beginPath(); ctx.arc(p.x, p.y, r * 4.4 + pu * 4 * base, 0, TAU); ctx.stroke(); }
      if (this.sel && this.sel.kind === 'star' && this.sel.id === id) { ctx.strokeStyle = '#fff'; ctx.globalAlpha = .9; ctx.lineWidth = 1 * base; ctx.setLineDash([3 * base, 3 * base]); ctx.beginPath(); ctx.arc(p.x, p.y, Math.max(10 * base, r * 3), 0, TAU); ctx.stroke(); ctx.setLineDash([]); }
      if (this.pending && this.pending.from === id) { ctx.strokeStyle = GOLD; ctx.globalAlpha = .9; ctx.lineWidth = 1.5 * base; ctx.beginPath(); ctx.arc(p.x, p.y, Math.max(10 * base, r * 3), 0, TAU); ctx.stroke(); }
      ctx.restore();
      labels.push({ id, p, s, al: al * (o.la == null ? 1 : o.la), r });
      this.hit.stars.push({ id, x: p.x, y: p.y, r: Math.max(12 * base, r * 2.5), depth: p.depth });
    }
    // Étiquettes
    ctx.save(); ctx.fillStyle = GOLD; ctx.textBaseline = 'middle';
    const fs = 13 * base; ctx.font = `${fs}px Georgia, serif`; try { ctx.letterSpacing = `${1.5 * base}px`; } catch (e) { }
    for (const L of labels) {
      if (L.al < .01) continue;
      ctx.globalAlpha = L.al; ctx.textAlign = L.s.left ? 'right' : 'left';
      // Une étoile superposée (même point à l'écran) peut porter des aigrettes : le nom se décale comme pour elle.
      let r = L.r, flare = L.s.eclat > 4.6, row = 0;
      for (const M of labels) if (M !== L && Math.hypot(M.p.x - L.p.x, M.p.y - L.p.y) < 6 * base) {
        r = Math.max(r, M.r); flare = flare || M.s.eclat > 4.6;
        if (labels.indexOf(M) > labels.indexOf(L) && M.al > .01 && !!M.s.left === !!L.s.left) row++; // noms empilés
      }
      const off = Math.max(10 * base, r * 1.8 + 4 * base);
      ctx.fillText(String(L.s.name).toLocaleUpperCase(document.documentElement.lang || 'fr'), L.p.x + (L.s.left ? -off : off), L.p.y + (flare ? -fs * .9 : 0) - row * fs * 1.35);
    }
    ctx.restore();
    // Comètes
    for (const id in d.comets) {
      const o = d.comets[id], c = st.comets[id] || o.lastC; if (!c) continue; o.lastC = c;
      const p = P.map(o.x, o.y, 0); if (!p.ok) continue;
      const an = o.angle * Math.PI / 180, q = P.map(o.x + Math.cos(an) * 10, o.y + Math.sin(an) * 16, 0);
      const ang = Math.atan2(q.y - p.y, q.x - p.x), L = 140 * base * p.k * Math.min(1, Math.hypot(q.x - p.x, q.y - p.y) / (96 * base * p.k) + .25);
      ctx.save(); ctx.globalAlpha = o.alpha * dim(id); ctx.translate(p.x, p.y); ctx.rotate(ang);
      const g = ctx.createLinearGradient(0, 0, L, 0); g.addColorStop(0, rgba(ICE, .9)); g.addColorStop(1, rgba(ICE, 0));
      ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(L, -10 * base * p.k); ctx.lineTo(L, 10 * base * p.k); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#eaf4ff'; ctx.shadowColor = ICE; ctx.shadowBlur = 10 * base; ctx.beginPath(); ctx.arc(0, 0, 4 * base * p.k, 0, TAU); ctx.fill();
      ctx.restore();
      if (c.name) { ctx.save(); ctx.globalAlpha = o.alpha * dim(id); ctx.fillStyle = ICE; ctx.font = `italic ${13 * base}px Georgia, serif`; ctx.textAlign = 'center'; ctx.fillText(c.name, p.x, p.y - 12 * base); ctx.restore(); }
      if (this.sel && this.sel.kind === 'comet' && this.sel.id === id) { ctx.save(); ctx.strokeStyle = '#fff'; ctx.setLineDash([3, 3]); ctx.beginPath(); ctx.arc(p.x, p.y, 12 * base, 0, TAU); ctx.stroke(); ctx.restore(); }
      this.hit.comets.push({ id, x: p.x, y: p.y, r: 14 * base });
    }
    // Textes (noms de constellations)
    ctx.save(); ctx.font = `italic ${17 * base}px Georgia, serif`; ctx.fillStyle = GOLD; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
    for (const id in d.texts) {
      const o = d.texts[id], t = st.texts[id] || o.lastT; if (!t) continue; o.lastT = t;
      const p = P.map(o.x, o.y, 0); if (!p.ok) continue;
      ctx.globalAlpha = .85 * o.alpha * (focus ? .6 : 1); ctx.fillText(t.text, p.x, p.y);
      const w = ctx.measureText(t.text).width;
      if (this.sel && this.sel.kind === 'text' && this.sel.id === id) { ctx.save(); ctx.strokeStyle = '#fff'; ctx.globalAlpha = .8; ctx.setLineDash([3, 3]); ctx.strokeRect(p.x - 4, p.y - 18 * base, w + 8, 24 * base); ctx.restore(); }
      this.hit.texts.push({ id, x: p.x, y: p.y - 6 * base, w, h: 20 * base });
    }
    ctx.restore();
    // En-tête et pied, fixes à l'écran
    const left = W / 2 - W0 / 2 * base + 30 * base, top = H / 2 - H0 / 2 * base;
    ctx.save(); ctx.fillStyle = GOLD; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
    ctx.font = `${20 * base}px Georgia, serif`; try { ctx.letterSpacing = `${5 * base}px`; } catch (e) { }
    ctx.fillText(String(st.title).toLocaleUpperCase(document.documentElement.lang || 'fr'), Math.max(opts.padL != null ? opts.padL : (this.padL || 14), left), top + 40 * base);
    try { ctx.letterSpacing = '0px'; } catch (e) { }
    ctx.font = `italic ${12 * base}px Georgia, serif`; ctx.globalAlpha = .85; ctx.fillText(st.subtitle, Math.max(opts.padL != null ? opts.padL : (this.padL || 14), left), top + 62 * base);
    if (m > .02) { ctx.globalAlpha = .85 * m; ctx.fillText((window.Scen ? Scen.T("Hauteur de l'étoile : {axe}", { axe: st.axis }) : st.axis), Math.max(opts.padL != null ? opts.padL : (this.padL || 14), left), top + 80 * base); }
    ctx.globalAlpha = .6; ctx.textAlign = 'right'; ctx.font = `${11 * base}px Georgia, serif`; try { ctx.letterSpacing = `${3 * base}px`; } catch (e) { }
    if (!opts.noFooter) ctx.fillText('CONSTELLATION LAB', Math.min(W - 14, W / 2 + W0 / 2 * base - 30 * base), top + (H0 - 20) * base);
    ctx.restore();
  };

  /** Élément sous le pointeur : étoile, comète, texte, puis lien. */
  Sky.prototype.pick = function (x, y, cycle) {
    const near = this.hit.stars.map(h => ({ h, d: Math.hypot(h.x - x, h.y - y) })).filter(o => o.d < o.h.r).sort((a, b) => a.d - b.d || a.h.depth - b.h.depth);
    if (near.length) {
      const top = near.filter(o => o.d - near[0].d < 4), cur = cycle && this.sel && this.sel.kind === 'star' ? top.findIndex(o => o.h.id === this.sel.id) : -1;
      return { kind: 'star', id: top[(cur + 1) % top.length].h.id, stacked: top.length };
    }
    for (const h of this.hit.comets) if (Math.hypot(h.x - x, h.y - y) < h.r) return { kind: 'comet', id: h.id };
    for (const h of this.hit.texts) if (x >= h.x - 4 && x <= h.x + h.w + 4 && y >= h.y - h.h / 2 - 4 && y <= h.y + h.h / 2 + 2) return { kind: 'text', id: h.id };
    for (const h of this.hit.links) {
      const dx = h.x2 - h.x1, dy = h.y2 - h.y1, L = dx * dx + dy * dy || 1, t = Math.max(0, Math.min(1, ((x - h.x1) * dx + (y - h.y1) * dy) / L));
      if (Math.hypot(h.x1 + t * dx - x, h.y1 + t * dy - y) < 6) return { kind: 'link', id: h.id };
    }
    return null;
  };

  /** Image PNG de la vue actuelle, en grand. */
  Sky.prototype.png = function (w, h) {
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    const sel = this.sel, pend = this.pending; this.sel = null; this.pending = null;
    this.draw(c.getContext('2d'), w, h, 1, this.t, { padL: 14 }); this.sel = sel; this.pending = pend;
    return c;
  };

  G.Sky = Sky;
})(window);
