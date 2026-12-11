/* Constellation Lab : interface (mode libre, mode cinéma, relief). */
(function () {
  'use strict';
  const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const T = (s, v) => Scen.T(s, v);
  I18N.translatePage();
  document.querySelectorAll('[data-act="lang"]').forEach(b => b.classList.toggle('on', b.dataset.l === I18N.lang));
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const KEY = 'constellation-lab-v1', LIB = 'constellation-lab-bibliotheque';
  const myLib = () => { try { return JSON.parse(localStorage.getItem(LIB) || '[]'); } catch (e) { return []; } };
  const saveLib = l => { try { localStorage.setItem(LIB, JSON.stringify(l)); } catch (e) { toast(T('⚠ Bibliothèque pleine : exportez des scénarios en .md.')); } };

  const sky = new Sky($('#sky'));
  const SITE = 'https://labs.fxparlant.net/constellation-lab/', QRKEY = 'constellation-lab-qr';
  const VKEY = 'constellation-lab-voix';
  const VS = Object.assign({ voice: false, subs: false, uri: '', rate: 1 }, (() => { try { return JSON.parse(localStorage.getItem(VKEY) || '{}'); } catch (e) { return {}; } })());
  const saveVS = () => { try { localStorage.setItem(VKEY, JSON.stringify(VS)); } catch (e) {} };
  const App = { urlVoice: false, shareVoice: false, narr: null, lang: 'fr', scId: null, packed: null, mode: 'libre', state: null, undo: [], redo: [], tool: 'select', sel: null, rec: [], md: Scen.DEFAULT, sc: null, step: 0, playing: false, timer: null };
  window.CL = { sky, App };

  /* ---------- Mémoire ---------- */
  function save() {
    clearTimeout(save.t);
    save.t = setTimeout(() => { try { localStorage.setItem(KEY, JSON.stringify({ state: App.state, rec: App.rec, md: App.md, mode: App.mode, step: App.step })); } catch (e) { } }, 250);
  }
  function load() {
    let d = null; try { d = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { }
    if (d && d.state) { App.state = Object.assign(Scen.empty(), d.state); App.rec = d.rec || []; App.md = d.md || Scen.DEFAULT; return d; }
    App.state = Scen.stateAt(Scen.parse(Scen.DEFAULT), 99).state; App.state.view = 'carte'; App.state.spin = false;
    return null;
  }

  /* ---------- Modifications (avec annulation) ---------- */
  function edit(fn, opts) {
    if (!opts || !opts.noUndo) { App.undo.push(Scen.clone(App.state)); if (App.undo.length > 120) App.undo.shift(); App.redo = []; }
    fn(App.state); sky.setState(App.state, { view: false }); renderSide(); save();
  }
  function undo() { if (!App.undo.length) return; App.redo.push(Scen.clone(App.state)); App.state = App.undo.pop(); sky.setState(App.state, { view: false }); fixSel(); renderSide(); save(); }
  function redo() { if (!App.redo.length) return; App.undo.push(Scen.clone(App.state)); App.state = App.redo.pop(); sky.setState(App.state, { view: false }); fixSel(); renderSide(); save(); }
  function fixSel() {
    const s = App.sel, st = App.state; if (!s) return;
    const ok = s.kind === 'star' ? st.stars[s.id] : s.kind === 'comet' ? st.comets[s.id] : s.kind === 'text' ? st.texts[s.id] : st.links.find(l => Scen.linkKey(l) === s.id);
    if (!ok) select(null);
  }
  const newId = (prefix, obj) => { let n = 1; while (obj[prefix + n]) n++; return prefix + n; };

  /* ---------- Sélection et outils ---------- */
  function select(s) { App.sel = s; sky.sel = s; renderSide(); }
  function setTool(t) {
    App.tool = t; sky.pending = null;
    $$('#tools [data-tool]').forEach(b => b.classList.toggle('on', b.dataset.tool === t));
    document.body.className = document.body.className.replace(/\btool-\S+/g, '').trim() + ' tool-' + t;
    const hints = { star: 'Cliquez sur la carte pour placer une étoile', relation: 'Cliquez une étoile, puis une autre : relation', influence: "Cliquez l'étoile qui influence, puis celle qui est influencée", tension: 'Cliquez deux étoiles : tension', comet: 'Cliquez pour placer une comète (un nouvel entrant)', text: 'Cliquez pour poser un texte' };
    hint(hints[t] ? T(hints[t]) : '');
  }
  let hintT; function hint(t, ms) { const h = $('#hint'); h.textContent = t; h.classList.toggle('show', !!t); clearTimeout(hintT); if (t && ms) hintT = setTimeout(() => h.classList.remove('show'), ms); }
  function toast(t) { const el = $('#toast'); el.innerHTML = t; el.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(() => el.hidden = true, 3200); }

  /* ---------- Vue carte / relief ---------- */
  function setView(v, spin) {
    if (spin == null) spin = v === '3d' ? (App.mode === 'libre' ? App.state.spin : sky.spin) : false;
    if (App.mode === 'libre') { App.state.view = v; App.state.spin = spin; save(); }
    sky.setView(v, spin); syncViewButtons();
    if (v === '3d' && App.mode === 'libre') hint(T('Glissez pour faire pivoter · glissez une étoile pour la monter ou la descendre'), 4000);
  }
  function syncViewButtons() {
    $$('[data-view]').forEach(b => b.classList.toggle('on', b.dataset.view === sky.view));
    $('#spin').classList.toggle('on', sky.spin); $('#spin').disabled = sky.view !== '3d';
    document.body.classList.toggle('v3d', sky.view === '3d');
  }

  /* ---------- Pointeur sur la carte ---------- */
  const cv = $('#sky'); let drag = null;
  const local = e => { const r = cv.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
  cv.addEventListener('pointerdown', e => {
    if (e.button !== 0) return; const libre = App.mode === 'libre', p = local(e), hit = sky.pick(p.x, p.y, libre && App.tool === 'select');
    if (hit && hit.stacked > 1 && libre && sky.view !== '3d') hint(T('Étoiles superposées : cliquez encore pour passer à l\'autre'), 3000);
    cv.setPointerCapture(e.pointerId);
    if (sky.view === '3d') {
      if (libre && hit && hit.kind === 'star' && App.tool === 'select') { select(hit); drag = { kind: 'height', id: hit.id, y0: p.y, z0: App.state.stars[hit.id].z, moved: false }; App.undo.push(Scen.clone(App.state)); App.redo = []; return; }
      drag = { kind: 'orbit', x0: p.x, y0: p.y, yaw0: sky.camT.yaw, elev0: sky.camT.elev, hit, moved: false }; sky.dragging = true; document.body.classList.add('dragging'); return;
    }
    if (!libre) return;
    const m = sky.screenToMap(p.x, p.y);
    switch (App.tool) {
      case 'select':
        if (hit && hit.kind !== 'link') {
          select(hit); const o = hit.kind === 'star' ? App.state.stars[hit.id] : hit.kind === 'comet' ? App.state.comets[hit.id] : App.state.texts[hit.id];
          drag = { kind: 'move', sel: hit, dx: o.x - m.x, dy: o.y - m.y, moved: false };
        } else select(hit);
        break;
      case 'star': { const id = newId('E', App.state.stars); edit(st => { st.stars[id] = { id, name: T('Nouvelle étoile'), x: Scen.clamp(m.x, 0, 100), y: Scen.clamp(m.y, 0, 100), z: 0, eclat: 3, color: 'or', left: false }; }); select({ kind: 'star', id }); setTool('select'); focusName(); break; }
      case 'comet': { const id = newId('C', App.state.comets); edit(st => { st.comets[id] = { id, name: T('le nouvel entrant'), x: m.x, y: m.y, angle: -28 }; }); select({ kind: 'comet', id }); setTool('select'); focusName(); break; }
      case 'text': { const id = newId('T', App.state.texts); edit(st => { st.texts[id] = { id, text: T('Constellation…'), x: m.x, y: m.y }; }); select({ kind: 'text', id }); setTool('select'); focusName(); break; }
      default: // relier
        if (!hit || hit.kind !== 'star') { sky.pending = null; hint(T('Cliquez une étoile pour commencer le lien'), 2500); break; }
        if (!sky.pending) { sky.pending = { from: hit.id, type: App.tool, x: p.x, y: p.y }; hint(T('… puis cliquez la seconde étoile')); break; }
        if (sky.pending.from !== hit.id) {
          const l = { a: sky.pending.from, b: hit.id, type: App.tool, force: 1 }, k = Scen.linkKey(l);
          edit(st => { st.links = st.links.filter(x => Scen.linkKey(x) !== k); st.links.push(l); });
          select({ kind: 'link', id: k });
        }
        sky.pending = null; setTool(App.tool);
    }
  });
  cv.addEventListener('pointermove', e => {
    const p = local(e);
    if (sky.pending) { sky.pending.x = p.x; sky.pending.y = p.y; }
    if (!drag) { if (App.mode === 'libre' && App.tool === 'select' && sky.view !== '3d') cv.style.cursor = sky.pick(p.x, p.y) ? 'pointer' : ''; else cv.style.cursor = ''; return; }
    if (drag.kind === 'orbit') {
      const dx = p.x - drag.x0, dy = p.y - drag.y0; if (Math.hypot(dx, dy) > 3) drag.moved = true;
      sky.camT.yaw = drag.yaw0 + dx * .006; sky.camT.elev = Scen.clamp(drag.elev0 + dy * .004, .06, Math.PI / 2 - .02);
    } else if (drag.kind === 'height') {
      const s = App.state.stars[drag.id]; if (!s) return; drag.moved = true;
      s.z = Math.round(Scen.clamp(drag.z0 - (p.y - drag.y0) * .55 / sky.projector(sky.W, sky.H).base, -100, 100));
      sky.setState(App.state, { view: false }); hint(T('Hauteur : {n}', { n: s.z })); syncForm();
    } else if (drag.kind === 'move') {
      const m = sky.screenToMap(p.x, p.y), st = App.state, s = drag.sel;
      const o = s.kind === 'star' ? st.stars[s.id] : s.kind === 'comet' ? st.comets[s.id] : st.texts[s.id]; if (!o) return;
      if (!drag.moved) { App.undo.push(Scen.clone(st)); App.redo = []; drag.moved = true; }
      o.x = Math.round(Scen.clamp(m.x + drag.dx, 0, 100) * 10) / 10; o.y = Math.round(Scen.clamp(m.y + drag.dy, 0, 100) * 10) / 10;
      const d = s.kind === 'star' ? sky.disp.stars[s.id] : s.kind === 'comet' ? sky.disp.comets[s.id] : sky.disp.texts[s.id]; if (d) { d.x = o.x; d.y = o.y; }
      sky.setState(st, { view: false });
    }
  });
  const end = e => {
    if (!drag) return;
    if (drag.kind === 'orbit') { sky.dragging = false; document.body.classList.remove('dragging'); if (!drag.moved && App.mode === 'libre') select(drag.hit); }
    if ((drag.kind === 'move' || drag.kind === 'height') && drag.moved) { renderSide(); save(); hint(''); }
    if (drag.kind === 'height' && !drag.moved) App.undo.pop();
    drag = null;
  };
  cv.addEventListener('pointerup', end); cv.addEventListener('pointercancel', end);
  cv.addEventListener('wheel', e => { e.preventDefault(); sky.camT.zoom = Scen.clamp(sky.camT.zoom * Math.exp(-e.deltaY * .0012), .45, 2.6); }, { passive: false });
  cv.addEventListener('dblclick', e => { if (App.mode === 'libre' && sky.view !== '3d' && !sky.pick(local(e).x, local(e).y)) { setTool('star'); cv.dispatchEvent(new PointerEvent('pointerdown', { clientX: e.clientX, clientY: e.clientY, button: 0, pointerId: 1 })); } });
  new ResizeObserver(() => sky.resize()).observe(cv);

  /* ---------- Panneau de droite ---------- */
  const side = $('#side');
  function focusName() { setTimeout(() => { const i = $('#side [data-f="name"], #side [data-f="text"]'); if (i) { i.focus(); i.select(); } }, 30); }
  function rng(f, label, val, min, max, step, out) { return `<label class="f">${label} <output>${out != null ? out : val}</output></label><input type="range" data-f="${f}" min="${min}" max="${max}" step="${step || 1}" value="${val}">`; }
  function renderSide() {
    if (App.mode === 'cinema') return renderCinema();
    const st = App.state, s = App.sel; let h = '';
    if (s && s.kind === 'star' && st.stars[s.id]) {
      const o = st.stars[s.id];
      h += `<h2>${T("Étoile")} · ${esc(o.id)}</h2>
        <label class="f">${T("Nom")}</label><input type="text" data-f="name" value="${esc(o.name)}">
        ${rng('eclat', T('Éclat (pouvoir de décision)'), o.eclat, 1, 7, .5)}
        ${rng('z', `${T('Hauteur')} (${esc(st.axis)})`, o.z, -100, 100, 1)}
        <label class="f">${T("Couleur")}</label><select data-f="color">${Object.keys(Scen.COLORS).map(c => `<option value="${c}"${o.color === c ? ' selected' : ''}>${T(Scen.COLOR_NAMES[c])}</option>`).join('')}</select>
        <label class="chk"><input type="checkbox" data-f="left"${o.left ? ' checked' : ''}> ${T("Nom à gauche de l'étoile")}</label>
        <label class="chk"><input type="checkbox" data-f="hidden"${o.hidden ? ' checked' : ''}> ${T("Nom masqué, à faire deviner")} <small class="mute">${T("(révélé par « montre » ou la touche N)")}</small></label>
        <div class="row"><button data-act="link-from">${T("🔗 Relier à…")}</button><button class="danger" data-act="del">${T("🗑 Supprimer")}</button></div>
        <p class="mute">${T("Liens :")} ${st.links.filter(l => l.a === o.id || l.b === o.id).map(l => esc((st.stars[l.a === o.id ? l.b : l.a] || {}).name) + ` <small>(${T(l.type)})</small>`).join(', ') || T('aucun')}</p>`;
    } else if (s && s.kind === 'link') {
      const l = st.links.find(x => Scen.linkKey(x) === s.id);
      if (l) h += `<h2>${T("Lien")}</h2><h3>${esc(st.stars[l.a].name)} ${l.type === 'influence' ? '→' : '—'} ${esc(st.stars[l.b].name)}</h3>
        <label class="f">${T("Type")}</label><select data-f="type"><option value="relation"${l.type === 'relation' ? ' selected' : ''}>${T("Relation (trait plein)")}</option><option value="influence"${l.type === 'influence' ? ' selected' : ''}>${T("Influence (pointillé, avec un sens)")}</option><option value="tension"${l.type === 'tension' ? ' selected' : ''}>${T("Tension (pointillé rouge)")}</option></select>
        ${rng('force', T('Force'), l.force || 1, 1, 3, 1)}
        <div class="row">${l.type === 'influence' ? `<button data-act="flip">${T('⇄ Inverser le sens')}</button>` : ''}<button class="danger" data-act="del">${T("🗑 Supprimer")}</button></div>`;
    } else if (s && s.kind === 'comet' && st.comets[s.id]) {
      const c = st.comets[s.id];
      h += `<h2>${T("Comète · nouvel entrant")}</h2><label class="f">${T("Nom")}</label><input type="text" data-f="name" value="${esc(c.name)}">
        ${rng('angle', T('Direction de la queue'), c.angle, -180, 180, 1, c.angle + '°')}
        <div class="row"><button class="danger" data-act="del">${T("🗑 Supprimer")}</button></div>`;
    } else if (s && s.kind === 'text' && st.texts[s.id]) {
      h += `<h2>${T("Texte")}</h2><label class="f">${T("Texte")}</label><input type="text" data-f="text" value="${esc(st.texts[s.id].text)}">
        <div class="row"><button class="danger" data-act="del">${T("🗑 Supprimer")}</button></div>`;
    } else {
      h += `<h2>${T("La carte")}</h2>
        <label class="f">${T("Titre")}</label><input type="text" data-f="title" value="${esc(st.title)}">
        <label class="f">${T("Légende")}</label><input type="text" data-f="subtitle" value="${esc(st.subtitle)}">
        <label class="f">${T("La hauteur signifie…")} <small>${T("(visible en relief)")}</small></label><input type="text" data-f="axis" value="${esc(st.axis)}">
        <label class="chk"><input type="checkbox" data-f="names"${st.names !== false ? ' checked' : ''}> ${T("Afficher les noms des étoiles")}</label>
        <div class="sec"><h2>${T("Étoiles")}</h2><ul class="list">${Object.values(st.stars).map(o => `<li data-sel="star:${esc(o.id)}"><span class="dot" style="background:${Scen.COLORS[o.color]};box-shadow:0 0 ${2 + o.eclat * 1.5}px ${Scen.COLORS[o.color]}"></span>${esc(o.name)}${o.hidden ? ` <small class="mute">· ${T('masqué')}</small>` : ''}<span class="mute" style="margin-left:auto">${T('éclat')} ${o.eclat} · h ${o.z}</span></li>`).join('') || `<li class="mute">${T('Aucune : outil ✦, ou double-clic sur la carte.')}</li>`}</ul></div>`;
    }
    h += `<div class="sec"><h2>${T("🎬 Rejouer")}</h2>
      <p class="mute">${T("Composez la carte, puis photographiez chaque moment : le mode cinéma rejouera ces étapes, avec un commentaire pour chacune.")}</p>
      <div class="row"><button class="primary" data-act="snap">${T("📸 Ajouter l'état actuel comme étape")}</button></div>
      ${App.rec.length ? `<ul class="list" style="margin-top:8px">${App.rec.map((r, i) => `<li data-rec="${i}"><span class="n">${i + 1}</span>${esc(r.title)}<button class="x" data-act="rec-del" data-i="${i}" title="${T("Retirer cette étape")}">✕</button></li>`).join('')}</ul>
      <div class="row"><button data-act="play-rec">${T('🎬 Rejouer ces {n} étapes', { n: App.rec.length })}</button></div>` : ''}
      <div class="row"><button data-act="play-build" title="${T("Une étape par étoile, dans l'ordre où elles ont été placées")}">${T("🎬 Rejouer la construction")}</button></div>
    </div>
    <div class="sec"><div class="row"><button data-act="example">${T("✨ Carte d'exemple")}</button><button data-act="blank">${T("✦ Nouvelle carte vide")}</button></div>
      <div class="row"><button data-act="ai">${T("🤖 Écrire un scénario avec une IA")}</button></div></div>`;
    side.innerHTML = h;
  }
  function syncForm() { const s = App.sel; if (!s || s.kind !== 'star') return; const o = App.state.stars[s.id], i = $('#side [data-f="z"]'); if (i && o) { i.value = o.z; i.previousElementSibling.querySelector('output').textContent = o.z; } }

  side.addEventListener('input', e => {
    const f = e.target.dataset.f; if (!f || App.mode !== 'libre') return;
    const v = e.target.type === 'checkbox' ? e.target.checked : e.target.type === 'range' ? +e.target.value : e.target.value;
    if (e.target.type === 'range') { const o = e.target.previousElementSibling.querySelector('output'); if (o) o.textContent = f === 'angle' ? v + '°' : v; }
    const s = App.sel, st = App.state;
    const first = !side._editing; side._editing = true; clearTimeout(side._t); side._t = setTimeout(() => side._editing = false, 600);
    if (first) { App.undo.push(Scen.clone(st)); App.redo = []; }
    if (!s) { st[f] = v; }
    else if (s.kind === 'star') st.stars[s.id][f] = v;
    else if (s.kind === 'comet') st.comets[s.id][f] = v;
    else if (s.kind === 'text') st.texts[s.id][f] = v;
    else if (s.kind === 'link') {
      const l = st.links.find(x => Scen.linkKey(x) === s.id); if (!l) return; l[f] = v;
      const k = Scen.linkKey(l); if (k !== s.id) { st.links = st.links.filter(x => x === l || Scen.linkKey(x) !== k); App.sel = sky.sel = { kind: 'link', id: k }; sky.setState(st, { view: false }); renderSide(); save(); return; }
    }
    sky.setState(st, { view: false }); save();
    if (e.target.type === 'select-one' || e.target.type === 'checkbox') renderSide();
  });
  side.addEventListener('change', e => { if (e.target.dataset.f && App.mode === 'libre' && e.target.type === 'text') renderSide(); });
  side.addEventListener('click', e => {
    const li = e.target.closest('[data-sel]'); if (li && !e.target.closest('button')) { const [kind, id] = li.dataset.sel.split(':'); select({ kind, id }); return; }
    const rl = e.target.closest('[data-rec]'); if (rl && !e.target.closest('button')) { const r = App.rec[+rl.dataset.rec]; App.state = Scen.clone(r.state); sky.setState(App.state, { view: true }); syncViewButtons(); select(null); return; }
    const st = e.target.closest('[data-step]'); if (st) { goStep(+st.dataset.step); return; }
  });

  /* ---------- Cinéma ---------- */
  function mdHtml(t) {
    const inline = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\*(.+?)\*/g, '<em>$1</em>').replace(/`(.+?)`/g, '<code>$1</code>');
    let h = '', list = false;
    t.split(/\n/).forEach(l => {
      if (/^\s*[-*]\s+/.test(l)) { if (!list) { h += '<ul>'; list = true; } h += `<li>${inline(l.replace(/^\s*[-*]\s+/, ''))}</li>`; return; }
      if (list) { h += '</ul>'; list = false; }
      if (/^###\s+/.test(l)) h += `<h3>${inline(l.replace(/^###\s+/, ''))}</h3>`; else if (l.trim()) h += `<p>${inline(l)}</p>`;
    });
    if (list) h += '</ul>'; return h.replace(/<\/p><p>/g, '<br>');
  }
  function renderCinema() {
    const sc = App.sc; if (!sc) return; const s = sc.steps[App.step] || {};
    side.innerHTML = `<h2>${esc(sc.title || T('Scénario'))}</h2>${sc.desc ? `<p class="scen-desc">${esc(sc.desc)}</p>` : ''}
      <h3>${esc(s.title || '')}</h3><div class="commentary">${mdHtml(s.text || '')}</div>
      ${sc.errors.length ? `<p class="mute" style="color:var(--coral)">⚠ ${T('{n} ligne(s) non comprise(s)', { n: sc.errors.length })} : ${esc(sc.errors.slice(0, 3).join(' · '))}</p>` : ''}
      <div class="sec"><h2>${T("Étapes")}</h2><ul class="list">${sc.steps.map((x, i) => `<li data-step="${i}" class="${i === App.step ? 'on' : ''}"><span class="n">${i + 1}</span>${esc(x.title || T('Étape {n}', { n: i + 1 }))}</li>`).join('')}</ul></div>
      <div class="sec"><div class="row"><button data-act="edit-md">${T("📝 Modifier le scénario")}</button><button data-act="to-libre" title="${T("Reprendre la carte de cette étape en mode libre")}">${T("✏️ Reprendre en libre")}</button></div>
      <div class="row"><button data-act="lib">${T("📚 Bibliothèque")}</button><button data-act="lib-keep">${T("💾 Garder dans ma bibliothèque")}</button></div>
      <div class="row"><button data-act="copy-link" title="${T('Lien vers cette étape, sur {url}', { url: esc(SITE) })}">${T("🔗 Copier le lien de cette étape")}</button><button data-act="share">${T("↗ Partager…")}</button></div></div>
      <div class="sec"><h2>${T("Créer le vôtre")}</h2>
      <div class="row"><button data-act="go-libre" title="${T("Placer et relier vous-même les étoiles")}">${T("✏️ Dessiner ma carte")}</button><button class="primary" data-act="ai">${T("🤖 Écrire un scénario avec une IA")}</button></div>
      <div class="row"><button data-act="ai-paste">${T("📋 Coller un scénario")}</button><button data-act="open">${T("📂 Ouvrir un fichier .md")}</button></div></div>`;
    $('#stepno').textContent = `${App.step + 1} / ${sc.steps.length}`;
  }
  function loadScenario(md, step) {
    const sc = Scen.parse(md); if (!sc.steps.length) { toast(T('Ce texte ne contient aucune étape (titres « ## »).')); return false; }
    App.md = md; App.sc = sc; App.step = Math.min(step || 0, sc.steps.length - 1);
    App.scId = Scen.exampleId(md); App.packed = null;
    if (!App.scId) pack(md).then(p => { if (App.md === md) { App.packed = p; syncUrl(); } }).catch(() => {});
    if (sc.errors.length) toast(T('⚠ {n} ligne(s) non comprise(s), voir le panneau.', { n: sc.errors.length }));
    return true;
  }
  function goStep(i, instant) {
    const sc = App.sc; if (!sc) return; i = Math.max(0, Math.min(sc.steps.length - 1, i));
    const fwd = i === App.step + 1; App.step = i;
    const r = Scen.stateAt(sc, i);
    sky.setState(r.state, { stagger: fwd, focus: r.focus, instant: !!instant, viewDur: fwd ? r.viewDur : null });
    syncViewButtons(); renderCinema(); save(); syncUrl(); narrate();
  }
  /* ---------- Voix et sous-titres ---------- */
  let narrator = null;
  function narrate() {
    if (!narrator) { narrator = new Narrator($('#subs')); narrator.onError = () => toast(T('🔇 Le navigateur a refusé la voix : les sous-titres continuent seuls.')); }
    const s = App.mode === 'cinema' && App.sc && App.sc.steps[App.step];
    if (!s || (!VS.voice && !VS.subs)) { narrator.stop(); narrator.hide(); App.narr = null; return; }
    App.narr = narrator.start(Scen.spoken(s), { voice: VS.voice, subs: VS.subs, uri: VS.uri, rate: VS.rate, lang: App.lang });
  }
  function stopNarration() { if (narrator) { narrator.stop(); narrator.hide(); } App.narr = null; }
  function syncVoiceBtn() { const b = $('#voicebtn'); if (b) { b.textContent = VS.voice ? '🔊' : VS.subs ? '💬' : '🔇'; b.classList.toggle('on', VS.voice || VS.subs); } }
  const num = x => App.lang === 'en' ? x.toFixed(2) : x.toFixed(2).replace('.', ',');
  function openVoice() {
    const vs = Voice.list(App.lang), cur = Voice.pick(VS.uri, App.lang);
    modal(`<h2>${T("🔊 Voix et sous-titres")}</h2>
      <p class="mute">${T("Pour les élèves qui suivent seul·es un scénario. En classe, c'est vous qui commentez : laissez plutôt coupé.")}</p>
      <label class="tgl"><input type="checkbox" id="vs-voice"${VS.voice ? ' checked' : ''}${Voice.ok ? '' : ' disabled'}><span class="sw"></span><span class="tx"><b>🔊 ${T("Lire les commentaires à voix haute")}</b>${Voice.ok ? '' : `<small>${T("ce navigateur n'a pas de voix")}</small>`}</span></label>
      <label class="tgl"><input type="checkbox" id="vs-subs"${VS.subs ? ' checked' : ''}><span class="sw"></span><span class="tx"><b>💬 ${T("Sous-titres tapés en direct, sur la carte")}</b></span></label>
      <label class="f">${T("Voix")}</label>
      ${vs.length ? `<select id="vs-uri">${vs.map(v => `<option value="${esc(v.voiceURI)}"${cur && v.voiceURI === cur.voiceURI ? ' selected' : ''}>${esc(v.name)} · ${esc(v.lang)}${v.localService ? '' : ' · ' + T('en ligne')}</option>`).join('')}</select>` : `<p class="mute">${T('Aucune voix dans cette langue sur cet appareil (ou pas encore chargée) : la voix par défaut sera utilisée.')}</p>`}
      <label class="f">${T('Vitesse :')} <span id="vs-rv">${num(VS.rate)}</span></label><input type="range" id="vs-rate" min="0.7" max="1.4" step="0.05" value="${VS.rate}">
      <div class="row"><button data-act="vs-try"${Voice.ok ? '' : ' disabled'}>${T("▶ Essayer la voix")}</button><button class="primary" data-act="vs-on" id="vs-on"></button></div>
      <p class="mute" style="margin-top:12px">${T("Les voix viennent du navigateur et du système : sur Edge, les voix « Natural » sont les plus naturelles (elles demandent une connexion). Pour un lien qui démarre avec la voix, cochez l'option dans ↗ Partager.")}</p>`);
    const btn = () => { const on = VS.voice || VS.subs; $('#vs-on').textContent = on ? T('🔇 Couper la lecture') : T('🔊 Activer la lecture des commentaires'); };
    const upd = () => { VS.voice = $('#vs-voice').checked; VS.subs = $('#vs-subs').checked; const u = $('#vs-uri'); if (u) VS.uri = u.value; VS.rate = +$('#vs-rate').value; $('#vs-rv').textContent = num(VS.rate); saveVS(); syncVoiceBtn(); btn(); };
    ['#vs-voice', '#vs-subs', '#vs-uri', '#vs-rate'].forEach(s => { const e = $(s); if (e) e.addEventListener('input', upd); });
    btn();
  }
  Voice.onChange(() => { if ($('#vs-uri') === null && $('#vs-voice') && Voice.list(App.lang).length) openVoice(); });
  function startOverlay() {
    const o = $('#start'); o.hidden = false;
    o.querySelector('button').onclick = () => { o.hidden = true; narrate(); if (!App.playing) play(true); };
  }
  function setMode(m) {
    stopPlay(); stopNarration(); App.mode = m; document.body.classList.toggle('cinema', m === 'cinema'); document.body.classList.toggle('libre', m === 'libre');
    $$('[data-mode]').forEach(b => b.classList.toggle('on', b.dataset.mode === m));
    sky.pending = null; sky.sel = null; sky.focus = null; sky.padL = m === 'libre' ? 70 : 14; sky.editing = m === 'libre'; hint('');
    if (m === 'cinema') {
      if (!App.sc) loadScenario(App.md, App.step);
      sky.disp = { stars: {}, links: {}, comets: {}, texts: {} };
      goStep(App.step, false); hint(T('→ ou Espace : étape suivante · ← : précédente'), 3500);
    } else {
      sky.sel = App.sel; sky.setState(App.state, { instant: true }); syncViewButtons(); renderSide();
    }
    save(); syncUrl();
  }
  function play(keep) {
    if (App.playing) { stopPlay(); stopNarration(); return; }
    App.playing = true; $('#playbtn').innerHTML = `⏸<span class="lbl"> ${T('Pause')}</span>`; const tok = App.playTok = (App.playTok || 0) + 1;
    if (App.step >= App.sc.steps.length - 1) goStep(0); else if (!keep) narrate();
    const sleep = ms => new Promise(res => { App.timer = setTimeout(res, ms); });
    const dur = () => 4500 + Math.min(9000, (App.sc.steps[App.step].text || '').length * 35);
    // Une étape dure le temps de sa voix (ou de ses sous-titres) et de sa bascule ; sans voix ni sous-titres, une durée calculée.
    const wait = () => { const v = Scen.stateAt(App.sc, App.step).viewDur; return Promise.all([App.narr || sleep(dur()), new Promise(res => setTimeout(res, (v || 0) * 1000))]); };
    const loop = async () => {
      await wait(); if (!App.playing || tok !== App.playTok) return;
      await sleep(App.narr ? 1400 : 0); if (!App.playing || tok !== App.playTok) return;
      if (App.step >= App.sc.steps.length - 1) return stopPlay();
      goStep(App.step + 1); loop();
    };
    loop();
  }
  function stopPlay() { App.playing = false; App.playTok = (App.playTok || 0) + 1; clearTimeout(App.timer); const b = $('#playbtn'); if (b) b.innerHTML = `⏵<span class="lbl"> ${T('Lecture')}</span>`; }
  /** Passe en mode libre avec la carte de l'étape affichée (la carte libre d'avant reste accessible par ↶). */
  function toLibre() { const r = Scen.stateAt(App.sc, App.step).state; App.undo.push(Scen.clone(App.state)); App.state = r; App.sel = null; setMode('libre'); toast(T('La carte de cette étape est reprise en mode libre (↶ pour revenir).')); }
  function startReplay(md) { if (!loadScenario(md, 0)) return; App.step = 0; setMode('cinema'); }

  /* ---------- Liens et QR code ----------
     ?scenario=<id>&lang=fr&etape=4 pour un scénario fourni ;
     ?lang=fr&etape=4#scenario=<texte compressé> pour un scénario personnel. */
  const b64u = u8 => { let b = ''; u8.forEach(c => b += String.fromCharCode(c)); return btoa(b).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
  async function pack(md) {
    if (!window.CompressionStream) return null;
    const st = new Blob([md]).stream().pipeThrough(new CompressionStream('deflate-raw'));
    return b64u(new Uint8Array(await new Response(st).arrayBuffer()));
  }
  async function unpack(t) {
    const bin = atob(t.replace(/-/g, '+').replace(/_/g, '/')), u8 = Uint8Array.from(bin, c => c.charCodeAt(0));
    return new Response(new Blob([u8]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text();
  }
  /** Lien relatif ; step (0, 1…) ajoute l'étape ; null = le scénario depuis le début. */
  /** Lien du scénario en cours (step : étape 0, 1… ou null) ; null s'il n'y a pas de scénario partageable. */
  function scQuery(step, voice = App.urlVoice) {
    if (App.mode !== 'cinema' || !App.sc || !(App.scId || App.packed)) return null;
    const p = new URLSearchParams(); if (App.scId) p.set('scenario', App.scId); p.set('lang', App.lang);
    if (step != null) p.set('etape', step + 1);
    if (voice) p.set('voix', '1');
    return '?' + p.toString() + (App.scId ? '' : '#scenario=' + App.packed);
  }
  const appQuery = () => '?lang=' + App.lang;
  function linkQuery(step) { return scQuery(step) || appQuery(); }
  function qrSvg(url) {
    if (!window.qrcode) return '';
    try { qrcode.stringToBytes = qrcode.stringToBytesFuncs['UTF-8']; const q = qrcode(0, url.length > 600 ? 'L' : 'M'); q.addData(url); q.make(); return q.createSvgTag({ cellSize: 4, margin: 8, scalable: true }); } catch (e) { return ''; }
  }
  function syncUrl() {
    try { history.replaceState(null, '', location.pathname + linkQuery(App.mode === 'cinema' ? App.step : null)); } catch (e) {}
    renderQr();
  }
  function qrTarget() {
    const sq = localStorage.getItem(QRKEY + '-quoi') !== 'appli' && scQuery(null, App.shareVoice);
    if (sq && (SITE + sq).length <= 1800) return { url: SITE + sq, cap: T('Scanner pour ouvrir ce scénario') };
    return { url: SITE + appQuery(), cap: T("Scanner pour ouvrir l'appli"), note: sq ? T('scénario trop long pour un QR code') : '' };
  }
  function renderQr() {
    const box = $('#qr'), on = localStorage.getItem(QRKEY) === '1';
    $$('[data-act="qr"]').forEach(b => b.classList.toggle('on', on));
    box.hidden = !on; if (!on || !window.qrcode) return;
    const t = qrTarget(); if (box.dataset.url === t.url) return; box.dataset.url = t.url;
    const svg = qrSvg(t.url);
    box.innerHTML = `${svg}<div class="cap">${t.cap}</div><div class="url">${esc(SITE.replace(/^https:\/\//, '').replace(/\/$/, ''))}</div>${t.note ? `<div class="url">${t.note}</div>` : ''}`;
  }
  function toggleQr() { localStorage.setItem(QRKEY, localStorage.getItem(QRKEY) === '1' ? '0' : '1'); $('#qr').dataset.url = ''; renderQr(); }
  const COPIED = { appli: "🔗 Lien de l'appli copié", scenario: '🔗 Lien du scénario copié', etape: '🔗 Lien de cette étape copié' };
  function copyText(url, kind) {
    (navigator.clipboard ? navigator.clipboard.writeText(url) : Promise.reject()).then(() => toast(T(COPIED[kind])), () => prompt(T('Lien :'), url));
  }
  function copyLink() { copyText(SITE + linkQuery(App.step), 'etape'); }

  /* Menu Partager : les liens (appli, scénario, étape) et les QR codes (appli, scénario). */
  function shareLinks() {
    const title = App.sc ? App.sc.title : 'Constellation Lab', L = [{ k: 'appli', label: T("🌌 L'appli"), sub: T('Constellation Lab, en mode libre'), url: SITE + appQuery() }];
    const sq = scQuery(null, App.shareVoice);
    if (sq) {
      L.push({ k: 'scenario', label: T('🎬 Ce scénario'), sub: T('« {t} », depuis le début', { t: title }), url: SITE + sq });
      L.push({ k: 'etape', label: T('📍 Cette étape ({n})', { n: App.step + 1 }), sub: (App.sc.steps[App.step] || {}).title || '', url: SITE + scQuery(App.step, App.shareVoice) });
    }
    return L;
  }
  function openShare(tab) {
    const L = shareLinks(), qrs = L.filter(x => x.k !== 'etape'), cur = qrs.find(x => x.k === tab) || qrs[qrs.length - 1];
    const tooLong = cur.url.length > 1800, onMap = localStorage.getItem(QRKEY) === '1' && qrTarget().url === cur.url;
    modal(`<h2>${T("↗ Partager")}</h2>
      <ul class="share">${L.map((x, i) => `<li><div class="t"><b>${x.label}</b><span class="mute">${esc(x.sub)}</span><code>${esc(x.url.length > 160 ? x.url.slice(0, 160) + '…' : x.url)}</code></div>
        <div class="b"><button data-act="sh-copy" data-i="${i}">${T("📋 Copier")}</button>${navigator.share ? `<button data-act="sh-native" data-i="${i}">${T("↗ Envoyer…")}</button>` : ''}</div></li>`).join('')}</ul>
      ${App.mode !== 'cinema' ? `<p class="mute">${T('Pour partager un scénario ou une étape, passez en mode 🎬 Cinéma.')}</p>` : `<label class="chk"><input type="checkbox" data-act="sh-voice"${App.shareVoice ? ' checked' : ''}> ${T("🔊 Liens et QR code avec la voix et les sous-titres")} <small class="mute">${T("(l'élève touche « ▶ Lancer » et le scénario se lit seul)")}</small></label>`}
      <h3>${T("QR code")}</h3>
      ${qrs.length > 1 ? `<nav class="seg">${qrs.map(x => `<button data-act="sh-qr" data-k="${x.k}" class="${x === cur ? 'on' : ''}">${x.label}</button>`).join('')}</nav>` : ''}
      <div class="share-qr">${tooLong ? `<p class="mute">${T('Ce scénario est trop long pour un QR code : partagez son lien, ou gardez-le dans la bibliothèque et exportez-le.')}</p>` : qrSvg(cur.url)}</div>
      ${tooLong ? '' : `<div class="row" style="justify-content:center"><button data-act="sh-pin" data-k="${cur.k}" class="${onMap ? 'on' : ''}">${onMap ? T("✓ Affiché dans le coin de la carte (cliquer pour l'enlever)") : T('📌 Afficher dans le coin de la carte')}</button></div>`}`);
    App.shareL = L;
  }

  /* ---------- Fenêtres ---------- */
  function modal(html) { $('#modal .content').innerHTML = html; $('#modal').hidden = false; }
  function closeModal() { $('#modal').hidden = true; }
  function download(name, data, type) { const a = document.createElement('a'); a.href = typeof data === 'string' ? URL.createObjectURL(new Blob([data], { type })) : data; a.download = name; document.body.appendChild(a); a.click(); a.remove(); }
  const slug = s => String(s || 'carte').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'carte';
  function recMd() {
    let prev = Scen.empty();
    const steps = App.rec.map(r => { const cmds = Scen.diff(prev, r.state); prev = r.state; return { title: r.title, text: r.text || '', cmds }; });
    return Scen.write(App.state.title, '', steps);
  }
  function openExport() {
    modal(`<h2>${T("💾 Exporter")}</h2><div class="cards">
      <button data-act="x-png"><b>${T("🖼️ Image PNG")}</b><span>${T("la vue actuelle en 1920 × 1200 (carte ou relief)")}</span></button>
      <button data-act="x-md-build"><b>${T("📝 Scénario de construction")}</b><span>${T("la carte du mode libre, rejouée étoile par étoile (.md)")}</span></button>
      ${App.rec.length ? `<button data-act="x-md-rec"><b>${T('📝 Mes {n} étapes', { n: App.rec.length })}</b><span>${T("les étapes photographiées, en scénario (.md)")}</span></button>` : ''}
      <button data-act="x-md-cinema"><b>${T("🎬 Scénario du cinéma")}</b><span>« ${esc(App.sc ? App.sc.title : Scen.parse(App.md).title)} » (.md)</span></button>
    </div><p class="mute" style="margin-top:14px">${T("Un scénario se rouvre avec 📂 Ouvrir ou en le déposant sur la page. C'est un fichier texte : il se lit et se modifie à la main, ou avec une IA (voir ❓).")}</p>`);
  }
  function openEditor() {
    modal(`<h2>📝 ${T('Scénario')}</h2><p class="mute">${T('Une étape par titre <code>## …</code>, un commentaire en markdown, des commandes dans un bloc <code>ciel</code>. Voir ❓ pour la liste des commandes.')}</p>
      <textarea id="mdedit" spellcheck="false">${esc(App.md)}</textarea>
      <div class="row"><button class="primary" data-act="md-apply">${T("▶ Appliquer et rejouer")}</button><button data-act="md-copy">${T("📋 Copier")}</button></div>`);
  }
  function openLibrary() {
    const mine = myLib(), lg = openLibrary.lg || App.lang;
    const tabs = Scen.LANGS.map(l => `<button data-act="lib-lang" data-l="${l}" class="${l === lg ? 'on' : ''}">${LANG_NAMES[l]} <small>${Scen.EXAMPLES.filter(x => x.langs[l]).length}</small></button>`).join('');
    const list = Scen.EXAMPLES.filter(x => x.langs[lg]).map(x => { const p = Scen.parse(x.langs[lg]); return `<button data-act="lib-open" data-id="${x.id}" data-l="${lg}" lang="${lg}"><b>${esc(p.title || x.title)}</b><span>${esc(p.desc || x.desc)}</span></button>`; }).join('');
    modal(`<h2>${T('📚 Bibliothèque')}</h2>
      <h3 style="margin-top:4px">${T("🤖 Avec une IA")}</h3><p class="mute">${T("Votre cours, vos notes ou un texte étudié deviennent un scénario : l'IA propose ses choix, vous validez, elle écrit ; vous collez sa réponse ici.")}</p>
      <div class="row"><button class="primary" data-act="ai">${T("🤖 Écrire un scénario avec une IA")}</button><button data-act="ai-paste">${T("📋 Coller un scénario")}</button></div>
      <h3>${T('Scénarios fournis')}</h3><nav class="seg" role="tablist">${tabs}</nav><div class="cards">${list || `<p class="mute">${T('Pas encore de scénario dans cette langue.')}</p>`}</div>
      <h3>${T("Mes scénarios")}</h3>${mine.length ? `<ul class="list">${mine.map((m, i) => `<li data-act="lib-mine" data-i="${i}"><span class="n">${i + 1}</span>${esc(m.title)}<span class="mute" style="margin-left:auto">${esc(m.date)}</span><button class="x" data-act="lib-del" data-i="${i}" title="${T("Retirer de ma bibliothèque")}">✕</button></li>`).join('')}</ul>` : `<p class="mute">${T("Aucun pour l'instant. En mode cinéma, « 💾 Garder dans ma bibliothèque » y range le scénario affiché (gardé dans ce navigateur).")}</p>`}
      <h3>${T("Fichiers")}</h3><div class="row"><button data-act="lib-keep">${T("💾 Garder le scénario actuel")}</button><button data-act="open">${T("📂 Ouvrir un fichier")}</button><button data-act="lib-blank">${T("✦ Scénario vide")}</button></div>`);
  }
  const LANG_NAMES = { fr: 'Français', en: 'English', es: 'Español' };
  function keepInLibrary() {
    const title = (App.sc ? App.sc.title : Scen.parse(App.md).title) || T('Sans titre'), l = myLib(), i = l.findIndex(x => x.title === title);
    if (i >= 0 && !confirm(T('« {t} » est déjà dans votre bibliothèque. Le remplacer ?', { t: title }))) return;
    const e = { title, md: App.md, date: new Date().toLocaleDateString(App.lang) };
    if (i >= 0) l[i] = e; else l.push(e);
    saveLib(l); toast(T('💾 « {t} » est dans votre bibliothèque', { t: esc(title) })); if (!$('#modal').hidden) openLibrary();
  }
  function toggleNames() {
    sky.revealAll = !sky.revealAll; const b = $('#namesbtn'); if (b) b.classList.toggle('on', sky.revealAll);
    hint(T(sky.revealAll ? 'Noms cachés révélés (N pour les masquer)' : 'Noms cachés de nouveau masqués'), 2500);
  }
  const AIKEY = 'constellation-lab-ia';
  function openAI(pasteOnly) {
    const o = Object.assign({ cas: '', etapes: 6, voix: true, deviner: true, valider: true }, (() => { try { return JSON.parse(localStorage.getItem(AIKEY) || '{}'); } catch (e) { return {}; } })());
    modal(`<h2>🤖 ${T(pasteOnly ? 'Coller un scénario' : 'Écrire un scénario avec une IA')}</h2>
      ${pasteOnly ? '' : `<p class="mute">${T("Collez votre thème et vos contenus (cours, notes, réflexions, texte étudié, cas), copiez la demande et collez-la dans l'IA de votre choix (Claude, ChatGPT, Le Chat…). L'IA propose d'abord ses choix d'interprétation (éclat, hauteur, étoiles cachées) ; une fois validés, elle écrit le scénario. Collez ensuite sa réponse en bas : elle se joue aussitôt.")}</p>
      <h3>${T("1. Votre thème et vos contenus")}</h3>
      <textarea id="ai-cas" style="min-height:110px;font:15px/1.5 Georgia,serif" placeholder="${T("Ex. : Antigone de Sophocle, pour une classe de première ; je veux faire sentir le conflit entre deux lois. Ou : le passage à un nouveau logiciel dans une PME, cours de conduite du changement. Collez aussi vos notes, votre cours, un extrait…")}">${esc(o.cas)}</textarea>
      <div class="row" style="align-items:center"><label>${T('Étapes :')} <select id="ai-etapes" style="width:auto">${[4, 5, 6, 7, 8, 9, 10].map(n => `<option${n === +o.etapes ? ' selected' : ''}>${n}</option>`).join('')}</select></label>
        <label class="chk"><input type="checkbox" id="ai-deviner"${o.deviner ? ' checked' : ''}> ${T("Faire deviner (étoiles cachées)")}</label>
        <label class="chk"><input type="checkbox" id="ai-voix"${o.voix ? ' checked' : ''}> ${T("Texte pour la voix")}</label>
        <label class="chk"><input type="checkbox" id="ai-valider"${o.valider ? ' checked' : ''}> ${T("Proposer d'abord les choix d'interprétation")}</label></div>
      <div class="row"><button class="primary" data-act="ai-copy">${T("📋 Copier la demande pour l'IA")}</button></div>
      <p class="mute">${T("Ou, si votre IA ouvre les liens, donnez-lui cette phrase avec votre contenu :")}</p>${phraseBlock()}
      <h3>${T("2. La réponse de l'IA")}</h3>`}
      <textarea id="ai-md" style="min-height:${pasteOnly ? 320 : 160}px" placeholder="${T("Collez ici le scénario (ou toute la réponse de l'IA : le scénario est retrouvé dedans).")}"></textarea>
      <div class="row"><button class="primary" data-act="ai-play">${T("▶ Jouer le scénario")}</button><button data-act="open">${T("📂 Ouvrir un fichier .md")}</button></div>
      <p class="mute" style="margin-top:10px">${T("Ensuite : 📝 Modifier le scénario pour retoucher, 💾 Garder dans ma bibliothèque, ↗ Partager pour l'envoyer aux élèves. Si l'IA s'est trompée sur une ligne, le panneau l'indique : demandez-lui de corriger.")}</p>`);
    if (!pasteOnly) ['#ai-cas', '#ai-etapes', '#ai-deviner', '#ai-voix', '#ai-valider'].forEach(s => $(s).addEventListener('input', () => {
      try { localStorage.setItem(AIKEY, JSON.stringify({ cas: $('#ai-cas').value, etapes: +$('#ai-etapes').value, deviner: $('#ai-deviner').checked, voix: $('#ai-voix').checked, valider: $('#ai-valider').checked })); } catch (e) {}
    }));
  }
  /* La phrase courte à donner à une IA qui ouvre les liens, et la section IA de l'aide. */
  const GH_DOCS = 'https://github.com/edu-fpar/constellation-lab/blob/main/';
  const aiPhrase = () => T("Lis {u} et, à partir du contenu ci-joint, propose-moi d'abord tes choix d'interprétation (éclat, hauteur, étoiles cachées), puis écris un scénario Constellation Lab.", { u: `${SITE}docs/instructions-ia.${App.lang}.md` });
  const phraseBlock = () => `<blockquote class="phrase">${esc(aiPhrase())}</blockquote><div class="row"><button data-act="phrase-copy">${T("📋 Copier la phrase")}</button></div>`;
  function aiHelp() {
    const L = App.lang, a = (f, t) => `<a href="${GH_DOCS}${f}" target="_blank" rel="noopener">${t}</a>`;
    return `<h3>${T("🤖 Créer un scénario avec une IA")}</h3>
      <p>${T("Donnez cette phrase à votre IA (Claude, ChatGPT, Le Chat…), avec votre contenu : cours, notes, réflexions, texte étudié, cas. Elle propose d'abord ses choix, vous validez, puis elle écrit le scénario. Collez sa réponse dans 📚 Bibliothèque › 🤖 : il se joue aussitôt.")}</p>
      ${phraseBlock()}
      <p class="mute">${T("Si votre IA n'ouvre pas les liens, {b} copie la demande complète.", { b: `<button class="lnk" data-act="ai">${T("🤖 Écrire un scénario avec une IA")}</button>` })}</p>
      <p class="mute">${T("Doc technique :")} ${a(`docs/format-scenario.${L}.md`, T("format des scénarios"))} · ${a(`docs/instructions-ia.${L}.md`, T("demande complète pour une IA"))} · ${a('skill/constellation-lab-scenario/SKILL.md', T("skill Claude"))} · ${a('outils/verifier.mjs', T("vérificateur"))}</p>`;
  }
  function openHelp() {
    const foot = `<p class="others"><a href="https://labs.fxparlant.net/" target="_blank" rel="noopener">${T('🧰 Les autres outils')}</a> · labs.fxparlant.net</p>`;
    if (App.lang !== 'fr' && window.I18N && I18N.HELP[App.lang]) return modal(I18N.HELP[App.lang].replace('{{IA}}', aiHelp()) + foot);
    modal(`<h2>❓ Constellation Lab</h2>
      <p>Une carte du ciel pour montrer <strong>qui compte</strong> dans une situation (négociation, organisation, marché, pièce de théâtre…) : chaque acteur est une étoile, son <strong>éclat</strong> dit son pouvoir, les traits disent les <strong>relations</strong> (plein), les <strong>influences</strong> (pointillé fléché) et les <strong>tensions</strong> (pointillé rouge). En <strong>relief</strong>, la carte se révèle en 3D : la hauteur de chaque étoile porte une troisième information (par défaut, l'intérêt à conclure).</p>
      <h3>✏️ Mode libre</h3>
      <ul><li><strong>✦</strong> ou double-clic : placer une étoile ; <strong>↖</strong> : sélectionner et déplacer ; réglages dans le panneau de droite.</li>
      <li><strong>Relier</strong> : choisir le type de lien, cliquer une étoile puis une autre.</li>
      <li><strong>☄</strong> : une comète (nouvel entrant) ; <strong>𝑇</strong> : un texte (nom de constellation).</li>
      <li><strong>🧊 Relief</strong> : glisser pour faire pivoter, molette pour zoomer, glisser une étoile pour la monter ou la descendre ; <strong>⟳</strong> : rotation continue.</li>
      <li><strong>${T("📸 Ajouter l'état actuel comme étape")}</strong> : chaque photo devient une étape du mode cinéma.</li></ul>
      <h3>🎬 Mode cinéma</h3>
      <p>La carte se construit étape par étape : les étoiles apparaissent, s'allument, les liens se tracent. <kbd>→</kbd> ou <kbd>Espace</kbd> : suivante · <kbd>←</kbd> : précédente · <kbd>F</kbd> : plein écran · <kbd>V</kbd> : carte ou relief · <kbd>R</kbd> : rotation · <kbd>N</kbd> ou 👁 : révéler les noms cachés · <kbd>H</kbd> ou ☰ (coin de la carte) : masquer ou réafficher toute l'interface · 🔊 : voix et sous-titres tapés (bloc <code>voix</code> dans un scénario) · ↗ Partager : liens de l'appli, du scénario et de l'étape, QR codes · <kbd>Q</kbd> : QR code dans le coin de la carte.</p><p>Chaque étape a son lien (barre d'adresse, ou 🔗 dans le panneau) : <code>?scenario=sources-cachees&amp;lang=fr&amp;etape=4</code>.</p>
      <h3>Faire deviner</h3>
      <p>Un nom peut être <strong>masqué</strong> (case « Nom masqué » en mode libre, ou <code>masque</code> dans un scénario) : l'étoile brille, mais la classe doit trouver qui c'est. Une étape suivante le révèle avec <code>montre ID</code>. Deux étoiles peuvent occuper le même point de la carte à des hauteurs différentes : vues du dessus, elles se confondent ; en relief, elles se séparent. Exemple : « Les sources cachées », dans ${T("📚 Bibliothèque")}.</p>
      ${aiHelp()}
      <p class="mute">Tout reste dans ce navigateur : rien n'est envoyé nulle part.</p>` + foot);
  }

  /* ---------- Boutons ---------- */
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-act],[data-mode],[data-view],[data-tool],#spin'); if (!b) return;
    if (b.id === 'spin') { setView('3d', !sky.spin); return; }
    if (b.dataset.mode === 'libre' && App.mode === 'cinema' && App.sc) return toLibre(); // rester dans le scénario en cours
    if (b.dataset.mode) return setMode(b.dataset.mode);
    if (b.dataset.view) return setView(b.dataset.view);
    if (b.dataset.tool) return setTool(b.dataset.tool);
    const st = App.state;
    switch (b.dataset.act) {
      case 'undo': return undo();
      case 'redo': return redo();
      case 'help': return openHelp();
      case 'export': return openExport();
      case 'open': closeModal(); return $('#file').click();
      case 'close': return closeModal();
      case 'lib': openLibrary.lg = null; return openLibrary();
      case 'lang': return I18N.setLang(b.dataset.l);
      case 'edit-md': return openEditor();
      case 'del': {
        const s = App.sel; if (!s) return;
        edit(x => { if (s.kind === 'star') { delete x.stars[s.id]; x.links = x.links.filter(l => l.a !== s.id && l.b !== s.id); } else if (s.kind === 'comet') delete x.comets[s.id]; else if (s.kind === 'text') delete x.texts[s.id]; else x.links = x.links.filter(l => Scen.linkKey(l) !== s.id); });
        return select(null);
      }
      case 'flip': { const s = App.sel; edit(x => { const l = x.links.find(y => Scen.linkKey(y) === s.id); if (l) { [l.a, l.b] = [l.b, l.a]; App.sel = sky.sel = { kind: 'link', id: Scen.linkKey(l) }; } }); return; }
      case 'link-from': { setTool('relation'); sky.pending = { from: App.sel.id, type: 'relation', x: 0, y: 0 }; hint(T('Cliquez la seconde étoile')); return; }
      case 'snap': {
        const title = prompt(T('Titre de cette étape :'), T('Étape {n}', { n: App.rec.length + 1 })); if (title == null) return;
        App.rec.push({ title: title || T('Étape {n}', { n: App.rec.length + 1 }), text: '', state: Scen.clone(st) }); renderSide(); save(); toast(T('📸 Étape {n} enregistrée', { n: App.rec.length })); return;
      }
      case 'rec-del': App.rec.splice(+b.dataset.i, 1); renderSide(); save(); return;
      case 'play-rec': return startReplay(recMd());
      case 'play-build': return startReplay(Scen.buildReplay(st));
      case 'example': if (!confirm(T("Remplacer la carte actuelle par la carte d'exemple ?"))) return; edit(x => { const n = Scen.stateAt(Scen.parse(Scen.DEFAULT), 99).state; Object.assign(x, n, { view: x.view, spin: x.spin }); }); return select(null);
      case 'blank': if (!confirm(T('Commencer une carte vide ? (↶ annule)'))) return; edit(x => { const keep = { view: x.view, spin: x.spin }; Object.keys(x).forEach(k => delete x[k]); Object.assign(x, Scen.empty(), keep); }); App.rec = []; return select(null);
      case 'first': return goStep(0);
      case 'prev': stopPlay(); return goStep(App.step - 1);
      case 'next': stopPlay(); return goStep(App.step + 1);
      case 'play': return play();
      case 'go-libre': return setMode('libre');
      case 'ai': return openAI(false);
      case 'ai-paste': return openAI(true);
      case 'phrase-copy': { const p = aiPhrase(); (navigator.clipboard ? navigator.clipboard.writeText(p) : Promise.reject()).then(() => toast(T('📋 Phrase copiée : collez-la dans votre IA, avec votre contenu')), () => prompt('', p)); return; }
      case 'ai-copy': {
        const p = Scen.aiPrompt({ lang: App.lang, cas: $('#ai-cas').value, etapes: +$('#ai-etapes').value, voix: $('#ai-voix').checked, deviner: $('#ai-deviner').checked, valider: $('#ai-valider').checked });
        (navigator.clipboard ? navigator.clipboard.writeText(p) : Promise.reject()).then(() => toast(T('📋 Demande copiée : collez-la dans votre IA')), () => { $('#ai-md').value = p; $('#ai-md').select(); toast(T('Copiez le texte sélectionné (Ctrl+C), puis effacez-le avant de coller la réponse.')); });
        return;
      }
      case 'ai-play': {
        const md = Scen.extract($('#ai-md').value); if (!md.trim()) return toast(T("Collez d'abord la réponse de l'IA."));
        if (!loadScenario(md, 0)) return; closeModal(); App.step = 0; sky.disp = { stars: {}, links: {}, comets: {}, texts: {} };
        if (App.mode !== 'cinema') setMode('cinema'); else goStep(0);
        return toast(T('🎬 « {t} » : {n} étapes', { t: esc(App.sc.title || T('Scénario')), n: App.sc.steps.length }) + (App.sc.errors.length ? ' · ⚠ ' + T('{n} ligne(s) non comprise(s)', { n: App.sc.errors.length }) : ''));
      }
      case 'voice': return openVoice();
      case 'vs-try': stopNarration(); return setTimeout(() => Voice.say(T('Voici la voix de Constellation Lab.'), { uri: VS.uri, rate: VS.rate, lang: App.lang }, {}), 60);
      case 'vs-on': {
        const on = !(VS.voice || VS.subs); VS.voice = on && Voice.ok; VS.subs = on; saveVS(); syncVoiceBtn(); closeModal();
        if (!on) return stopNarration();
        if (App.mode !== 'cinema' && App.sc) setMode('cinema');
        toast(App.sc ? T('🔊 Lecture activée : chaque étape est lue et sous-titrée.') : T('🔊 Lecture activée : elle démarrera avec un scénario (📚 Bibliothèque).'));
        return App.playing ? null : narrate();
      }
      case 'sh-voice': App.shareVoice = b.checked; $('#qr').dataset.url = ''; renderQr(); return openShare(($('nav.seg button.on') || {}).dataset ? $('nav.seg button.on').dataset.k : 'scenario');
      case 'full': return toggleFull();
      case 'to-libre': return toLibre();
      case 'md-apply': { const md = $('#mdedit').value; if (loadScenario(md, App.step)) { closeModal(); if (App.mode !== 'cinema') setMode('cinema'); else { sky.disp = { stars: {}, links: {}, comets: {}, texts: {} }; goStep(App.step); } } return; }
      case 'md-copy': navigator.clipboard.writeText($('#mdedit').value).then(() => toast(T('📋 Copié'))); return;
      case 'lib-example': closeModal(); return startReplay(Scen.DEFAULT);
      case 'lib-open': { const md = Scen.example(b.dataset.id, b.dataset.l || App.lang); closeModal(); return md && startReplay(md); }
      case 'lib-lang': openLibrary.lg = b.dataset.l; return openLibrary();
      case 'lib-mine': { const x = myLib()[+b.dataset.i]; closeModal(); return x && startReplay(x.md); }
      case 'lib-del': { const l = myLib(), x = l[+b.dataset.i]; if (x && confirm(T('Retirer « {t} » de votre bibliothèque ?', { t: x.title }))) { l.splice(+b.dataset.i, 1); saveLib(l); } return openLibrary(); }
      case 'lib-keep': return keepInLibrary();
      case 'qr': return toggleQr();
      case 'bare': return toggleBare();
      case 'copy-link': return copyLink();
      case 'share': return openShare('scenario');
      case 'sh-copy': { const x = App.shareL[+b.dataset.i]; return copyText(x.url, x.k); }
      case 'sh-native': { const x = App.shareL[+b.dataset.i]; navigator.share({ title: (App.sc && x.k !== 'appli' ? App.sc.title + ' · ' : '') + 'Constellation Lab', url: x.url }).catch(() => {}); return; }
      case 'sh-qr': return openShare(b.dataset.k);
      case 'sh-pin': {
        const k = b.dataset.k, same = localStorage.getItem(QRKEY) === '1' && b.classList.contains('on');
        localStorage.setItem(QRKEY, same ? '0' : '1'); localStorage.setItem(QRKEY + '-quoi', k === 'appli' ? 'appli' : 'scenario');
        $('#qr').dataset.url = ''; renderQr(); return openShare(k);
      }
      case 'names': return toggleNames();
      case 'lib-blank': closeModal(); App.md = Scen.EMPTY_MD; App.sc = null; if (loadScenario(Scen.EMPTY_MD, 0)) { setMode('cinema'); openEditor(); } return;
      case 'x-png': { const c = sky.png(1920, 1200); c.toBlob(bl => download(slug(sky.target && sky.target.title) + (sky.view === '3d' ? '-relief' : '') + '.png', URL.createObjectURL(bl))); return closeModal(); }
      case 'x-md-build': download(slug(st.title) + '.md', Scen.buildReplay(st), 'text/markdown'); return closeModal();
      case 'x-md-rec': download(slug(st.title) + '-etapes.md', recMd(), 'text/markdown'); return closeModal();
      case 'x-md-cinema': download(slug(App.sc ? App.sc.title : 'scenario') + '.md', App.md, 'text/markdown'); return closeModal();
    }
  });
  $('#modal').addEventListener('click', e => { if (e.target.id === 'modal') closeModal(); });

  function toggleBare(force) {
    const on = force != null ? force : !document.body.classList.contains('bare');
    document.body.classList.toggle('bare', on);
    sky.padL = on ? 14 : (App.mode === 'libre' ? 70 : 14);
  }
  function toggleFull() {
    const on = !document.body.classList.contains('full'); document.body.classList.toggle('full', on);
    if (on && document.documentElement.requestFullscreen) document.documentElement.requestFullscreen().catch(() => { });
    if (!on && document.fullscreenElement) document.exitFullscreen();
  }
  document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement) document.body.classList.remove('full'); });

  /* ---------- Clavier ---------- */
  document.addEventListener('keydown', e => {
    if (e.target.matches('input, textarea, select')) { if (e.key === 'Escape') e.target.blur(); return; }
    if (e.key === 'Escape') { if (!$('#modal').hidden) return closeModal(); if (document.body.classList.contains('bare')) return toggleBare(false); if (document.body.classList.contains('full')) return toggleFull(); sky.pending = null; select(null); setTool('select'); return; }
    if (!$('#modal').hidden) return;
    const k = e.key.toLowerCase();
    if ((e.ctrlKey || e.metaKey) && k === 'z') { e.preventDefault(); return e.shiftKey ? redo() : undo(); }
    if ((e.ctrlKey || e.metaKey) && k === 'y') { e.preventDefault(); return redo(); }
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (k === 'v') return setView(sky.view === '3d' ? 'carte' : '3d');
    if (k === 'r') return setView('3d', !sky.spin);
    if (k === 'f') return toggleFull();
    if (k === 'n') return toggleNames();
    if (k === 'q') return toggleQr();
    if (k === 'h') return toggleBare();
    if (App.mode === 'cinema') {
      if (k === 'arrowright' || k === ' ' || k === 'pagedown') { e.preventDefault(); stopPlay(); goStep(App.step + 1); }
      else if (k === 'arrowleft' || k === 'pageup') { e.preventDefault(); stopPlay(); goStep(App.step - 1); }
      else if (k === 'home') goStep(0);
      return;
    }
    const tools = { s: 'select', e: 'star', l: 'relation', i: 'influence', t: 'tension', c: 'comet', x: 'text' };
    if (tools[k]) return setTool(tools[k]);
    if ((k === 'delete' || k === 'backspace') && App.sel) { e.preventDefault(); document.querySelector('[data-act="del"]') && $('[data-act="del"]').click(); }
  });

  /* ---------- Ouvrir un fichier ---------- */
  function openText(txt) { if (loadScenario(txt, 0)) { App.step = 0; setMode('cinema'); toast(T('🎬 « {t} » : {n} étapes', { t: esc(App.sc.title || T('Scénario')), n: App.sc.steps.length })); } }
  $('#file').addEventListener('change', e => { const f = e.target.files[0]; if (f) f.text().then(openText); e.target.value = ''; });
  document.addEventListener('dragover', e => { e.preventDefault(); document.body.classList.add('dropping'); });
  document.addEventListener('dragleave', e => { if (!e.relatedTarget) document.body.classList.remove('dropping'); });
  document.addEventListener('drop', e => { e.preventDefault(); document.body.classList.remove('dropping'); const f = e.dataTransfer.files[0]; if (f) f.text().then(openText); });

  syncVoiceBtn();
  $('#qr').addEventListener('click', e => { e.stopPropagation(); e.currentTarget.classList.toggle('big'); });

  /* ---------- Démarrage ---------- */
  const saved = load();
  const qs = new URLSearchParams(location.search);
  setTool('select'); hint(''); sky.padL = 70; sky.editing = true;
  App.lang = I18N.lang;
  App.urlVoice = qs.get('voix') === '1' || qs.get('voice') === '1' || qs.get('voz') === '1';
  if (App.urlVoice) { VS.voice = Voice.ok; VS.subs = true; }
  const etape = Math.max(0, (parseInt(qs.get('etape') || qs.get('step') || qs.get('paso'), 10) || 1) - 1);
  const ex = Scen.example(qs.get('scenario'), App.lang), packed = (location.hash.match(/scenario=([\w-]+)/) || [])[1];
  if (ex) { loadScenario(ex, etape); setMode('cinema'); }
  else if (packed) {
    sky.setState(App.state, { instant: true }); renderSide();
    unpack(packed).then(md => { if (loadScenario(md, etape)) { setMode('cinema'); if (App.urlVoice) { stopNarration(); startOverlay(); } } }).catch(() => toast(T('⚠ Ce lien ne contient pas un scénario lisible.')));
  }
  else if (qs.has('cinema') || qs.get('mode') === 'cinema') { loadScenario(qs.get('exemple') != null ? Scen.DEFAULT : App.md, 0); setMode('cinema'); }
  else if (!saved || saved.mode === 'cinema') { loadScenario(App.md, saved ? saved.step || 0 : 0); setMode('cinema'); } // première visite : la démo, en mode cinéma
  else { sky.setState(App.state, { instant: true }); sky.setView(App.state.view, App.state.spin); syncViewButtons(); renderSide(); syncUrl(); }
  // Le navigateur ne parle qu'après un geste : la voix démarre par « ▶ Lancer ».
  if (App.mode === 'cinema' && VS.voice) { stopNarration(); startOverlay(); }
})();
