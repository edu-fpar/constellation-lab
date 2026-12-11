/* Constellation Lab : modèle de la carte, commandes, scénarios markdown (sans DOM). */
(function (G) {
  'use strict';
  const S = {};

  /* ---------- État de la carte ----------
     stars : { id: { id, name, x, y, z, eclat, color, left } }   x, y en % de la carte (0-100), z = hauteur (-100..100), éclat 1-7
     links : [ { a, b, type: relation|influence|tension, force: 1-3 } ]
     comets : { id: { id, name, x, y, angle } }
     texts : { id: { id, text, x, y } }
     view : 'carte' | '3d', spin : bool, axis : libellé de la hauteur, names : afficher les noms
     Une étoile peut avoir hidden: true (nom masqué, à faire deviner). */
  /** Traduction de l'interface (remplacée par I18N.T dans la page). */
  S.T = G.I18N ? G.I18N.T : (s, v) => String(s).replace(/\{(\w+)\}/g, (m, k) => v && v[k] != null ? v[k] : m);
  S.empty = () => ({ title: S.T('Carte des parties prenantes'), subtitle: S.T("Éclat de l'étoile : pouvoir de décision · trait plein : relation · pointillé : influence"),
    axis: S.T('intérêt à conclure'), stars: {}, links: [], comets: {}, texts: {}, view: 'carte', spin: false, names: true });
  S.clone = st => JSON.parse(JSON.stringify(st));
  S.linkKey = l => l.type === 'influence' ? `${l.a}>${l.b}:${l.type}` : `${[l.a, l.b].sort().join('~')}:${l.type}`;
  S.COLORS = { or: '#fff6d8', bleu: '#cfe6ff', rouge: '#ffc2ae' };
  S.COLOR_NAMES = { or: 'or', bleu: 'bleu (froid)', rouge: 'rouge (opposant)' };

  const norm = s => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const num = s => { const v = parseFloat(String(s).replace(',', '.').replace('%', '')); return isFinite(v) ? v : null; };
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  S.clamp = clamp;
  function tokens(line) { const out = []; line.replace(/"([^"]*)"|«\s*([^»]*?)\s*»|(\S+)/g, (m, q, g, w) => { out.push(q != null ? { q: q } : g != null ? { q: g } : w); return m; }); return out; }
  const str = t => typeof t === 'object' ? t.q : t;
  const isQ = t => typeof t === 'object';

  /** Lit les options « clé valeur » à la suite d'une commande. */
  function opts(rest) {
    const o = {};
    for (let i = 0; i < rest.length; i++) {
      const k = isQ(rest[i]) ? '' : norm(rest[i]);
      const v = rest[i + 1] != null ? str(rest[i + 1]) : null;
      if (['z', 'hauteur', 'profondeur', 'h'].includes(k) && num(v) != null) { o.z = num(v); i++; }
      else if (['eclat', 'e', 'pouvoir', 'magnitude'].includes(k) && num(v) != null) { o.eclat = num(v); i++; }
      else if (['couleur', 'teinte'].includes(k) && v) { o.color = norm(v); i++; }
      else if (['force', 'f'].includes(k) && num(v) != null) { o.force = num(v); i++; }
      else if (['angle', 'direction'].includes(k) && num(v) != null) { o.angle = num(v); i++; }
      else if (['masque', 'cache', 'mystere', 'secret'].includes(k)) o.hidden = true;
      else if (k === 'gauche') o.left = true;
      else if (k === 'droite') o.left = false;
      else if (['or', 'bleu', 'rouge'].includes(k)) o.color = k;
    }
    return o;
  }
  function pos(rest) { const n = []; let i = 0; for (; i < rest.length && n.length < 2; i++) { const v = isQ(rest[i]) ? null : num(rest[i]); if (v == null || /^[a-z]/i.test(str(rest[i]))) break; n.push(v); } return { xy: n.length === 2 ? n : null, rest: rest.slice(i) }; }

  /** Applique une ligne de commande à l'état. ctx reçoit les effets d'une étape (focus, note). Renvoie une erreur (texte) ou null. */
  S.exec = function (st, line, ctx) {
    const t = tokens(line.trim()); if (!t.length) return null;
    const cmd = norm(str(t[0])), args = t.slice(1);
    const id = a => str(a).trim();
    const linkTypes = { relation: 'relation', lien: 'relation', influence: 'influence', tension: 'tension', conflit: 'tension' };
    switch (cmd) {
      case 'titre': st.title = args.map(str).join(' '); return null;
      case 'sous-titre': case 'soustitre': case 'legende': st.subtitle = args.map(str).join(' '); return null;
      case 'axe': case 'hauteur-signifie': st.axis = args.map(str).join(' '); return null;
      case 'etoile': case 'star': case 'partie': {
        if (!args[0]) return 'étoile : identifiant manquant';
        const k = id(args[0]); let i = 1, name = null;
        if (args[1] && isQ(args[1])) { name = args[1].q; i = 2; }
        const p = pos(args.slice(i)), o = opts(p.rest), old = st.stars[k];
        if (!old && !p.xy) return `étoile ${k} : position manquante (x y en %)`;
        st.stars[k] = Object.assign({ id: k, name: name || k, x: 50, y: 50, z: 0, eclat: 3, color: 'or', left: false }, old || {},
          name ? { name } : {}, p.xy ? { x: clamp(p.xy[0], 0, 100), y: clamp(p.xy[1], 0, 100) } : {},
          o.z != null ? { z: clamp(o.z, -100, 100) } : {}, o.eclat != null ? { eclat: clamp(o.eclat, 1, 7) } : {},
          o.color && S.COLORS[o.color] ? { color: o.color } : {}, o.left != null ? { left: o.left } : {}, o.hidden ? { hidden: true } : {});
        return null;
      }
      case 'eclat': case 'pouvoir': { const s = st.stars[id(args[0] || '')], v = num(str(args[1] || '')); if (!s || v == null) return 'éclat : ID valeur'; s.eclat = clamp(v, 1, 7); return null; }
      case 'hauteur': case 'profondeur': { const s = st.stars[id(args[0] || '')], v = num(str(args[1] || '')); if (!s || v == null) return 'hauteur : ID valeur'; s.z = clamp(v, -100, 100); return null; }
      case 'deplace': case 'deplacer': {
        const k = id(args[0] || ''), o = st.stars[k] || st.comets[k] || st.texts[k]; if (!o) return `déplace : ${k} inconnu`;
        const p = pos(args.slice(1)); if (!p.xy) return 'déplace : ID x y'; o.x = clamp(p.xy[0], 0, 100); o.y = clamp(p.xy[1], 0, 100);
        const oo = opts(p.rest); if (oo.z != null && st.stars[k]) o.z = clamp(oo.z, -100, 100); if (oo.angle != null && st.comets[k]) o.angle = oo.angle; return null;
      }
      case 'relation': case 'lien': case 'influence': case 'tension': case 'conflit': {
        const a = args.filter(x => !['->', '→', '--', '—', 'vers'].includes(str(x)));
        const A = id(a[0] || ''), B = id(a[1] || '');
        if (!st.stars[A] || !st.stars[B]) return `${cmd} : étoiles ${A} ou ${B} inconnues`;
        const l = { a: A, b: B, type: linkTypes[cmd], force: clamp(opts(a.slice(2)).force || 1, 1, 3) };
        const key = S.linkKey(l); st.links = st.links.filter(x => S.linkKey(x) !== key); st.links.push(l); return null;
      }
      case 'coupe': case 'couper': {
        const a = args.filter(x => !['->', '→', '--'].includes(str(x))), A = id(a[0] || ''), B = id(a[1] || '');
        const n = st.links.length; st.links = st.links.filter(l => !((l.a === A && l.b === B) || (l.a === B && l.b === A)));
        return n === st.links.length ? `coupe : pas de lien entre ${A} et ${B}` : null;
      }
      case 'comete': case 'comet': {
        const k = id(args[0] || ''); if (!k) return 'comète : identifiant manquant'; let i = 1, name = null;
        if (args[1] && isQ(args[1])) { name = args[1].q; i = 2; }
        const p = pos(args.slice(i)), o = opts(p.rest), old = st.comets[k];
        if (!old && !p.xy) return `comète ${k} : position manquante`;
        st.comets[k] = Object.assign({ id: k, name: name || '', x: 50, y: 20, angle: -28 }, old || {}, name != null ? { name } : {},
          p.xy ? { x: clamp(p.xy[0], 0, 100), y: clamp(p.xy[1], 0, 100) } : {}, o.angle != null ? { angle: o.angle } : {});
        return null;
      }
      case 'texte': case 'constellation': case 'note-carte': {
        let k, text, i;
        if (isQ(args[0])) { text = args[0].q; k = 'T_' + norm(text).replace(/[^a-z0-9]+/g, '_').slice(0, 24); i = 1; }
        else { k = id(args[0] || ''); text = args[1] && isQ(args[1]) ? args[1].q : null; i = text != null ? 2 : 1; }
        const p = pos(args.slice(i)), old = st.texts[k];
        if (!old && (!p.xy || text == null)) return 'texte : "Texte" x y';
        st.texts[k] = Object.assign({ id: k, text: '', x: 50, y: 50 }, old || {}, text != null ? { text } : {}, p.xy ? { x: clamp(p.xy[0], 0, 100), y: clamp(p.xy[1], 0, 100) } : {});
        return null;
      }
      case 'retire': case 'retirer': case 'efface': case 'supprime': {
        const k = id(args[0] || '');
        if (st.stars[k]) { delete st.stars[k]; st.links = st.links.filter(l => l.a !== k && l.b !== k); return null; }
        if (st.comets[k]) { delete st.comets[k]; return null; }
        if (st.texts[k]) { delete st.texts[k]; return null; }
        return `retire : ${k} inconnu`;
      }
      case 'vue': {
        const v = norm(str(args[0] || '')); st.view = /3d|relief|espace/.test(v) ? '3d' : 'carte';
        const rest = args.slice(1).map(x => norm(str(x))).join(' '), nm = rest.match(/(\d+(?:[.,]\d+)?)/), sec = nm ? num(nm[1]) : null;
        if (ctx && (sec != null || /lent/.test(rest))) ctx.viewDur = sec != null ? clamp(sec, .3, 30) : 7;
        return null;
      }
      case 'masque': case 'masquer': case 'cache': case 'cacher': case 'montre': case 'montrer': case 'revele': case 'reveler': {
        const hide = /^(masq|cach)/.test(cmd), ids = args.map(id);
        if (!ids.length) return `${cmd} : ID (ou « tout »)`;
        const all = ids.length === 1 && /^(tout|tous|toutes)$/i.test(norm(ids[0]));
        const list = all ? Object.keys(st.stars) : ids, bad = list.filter(k => !st.stars[k]);
        list.forEach(k => { if (st.stars[k]) st.stars[k].hidden = hide; });
        return bad.length ? `${cmd} : ${bad.join(', ')} inconnu(s)` : null;
      }
      case 'noms': { const v = norm(str(args[0] || 'visibles')); st.names = !/masq|cach|non|off|invis/.test(v); return null; }
      case 'rotation': case 'tourne': { const v = norm(str(args[0] || 'oui')); st.spin = !/non|stop|off|arret/.test(v); return null; }
      case 'focus': case 'regard': if (ctx) ctx.focus = args.map(id); return null;
      case 'vide': case 'efface-tout': { const keep = { title: st.title, subtitle: st.subtitle, axis: st.axis }; Object.assign(st, S.empty(), keep); return null; }
      default: return `commande inconnue : ${str(t[0])}`;
    }
  };

  /* ---------- Scénario markdown ---------- */
  const FENCE = /^(```|~~~)\s*(ciel|carte|scene|sc[eè]ne|actions|script|canevas)\s*$/i;
  /* Bloc ```voix : le texte lu à voix haute et tapé en sous-titre (facultatif). */
  const FENCE_V = /^(```|~~~)\s*(voix|voice|voz|narration|lecture)\s*$/i;
  S.parse = function (md) {
    const lines = md.replace(/\r/g, '').split('\n');
    const sc = { title: '', desc: '', steps: [], errors: [] };
    let cur = null, inBlock = false, fence = '', kind = '';
    const newStep = title => { cur = { title, text: [], cmds: [], voice: [] }; sc.steps.push(cur); };
    lines.forEach((ln, i) => {
      if (inBlock) {
        if (ln.trim().startsWith(fence)) { inBlock = false; return; }
        if (kind === 'voix') { cur.voice.push(ln); return; }
        const c = ln.trim(); if (c && !c.startsWith('#') && !c.startsWith('//')) cur.cmds.push({ line: c, n: i + 1 });
        return;
      }
      const m = ln.match(FENCE) || ln.match(FENCE_V);
      if (m) { if (!cur) newStep(''); inBlock = true; fence = m[1]; kind = FENCE_V.test(ln) ? 'voix' : 'ciel'; return; }
      if (/^#\s+/.test(ln) && !sc.title && !cur) { sc.title = ln.replace(/^#\s+/, '').trim(); return; }
      if (/^##\s+/.test(ln)) { newStep(ln.replace(/^##\s+/, '').trim()); return; }
      if (!cur && /^>\s?/.test(ln) && !sc.desc) { sc.desc = ln.replace(/^>\s?/, '').trim(); return; }
      if (!cur) { if (ln.trim()) newStep(''); else return; }
      cur.text.push(ln);
    });
    sc.steps.forEach(s => { s.text = s.text.join('\n').trim(); s.voice = s.voice.join('\n').trim(); });
    sc.steps = sc.steps.filter(s => s.title || s.text || s.cmds.length);
    // Vérification : on joue tout le scénario une fois.
    const st = S.empty();
    sc.steps.forEach(s => s.cmds.forEach(c => { const e = S.exec(st, c.line, {}); if (e) sc.errors.push(`ligne ${c.n} : ${e}`); }));
    return sc;
  };

  /** Markdown → texte simple, pour la voix et les sous-titres. */
  S.plain = md => String(md || '').split('\n').map(l => l.trim()).filter(Boolean)
    .map(l => l.replace(/^#+\s*/, '').replace(/^[-*+]\s+/, '').replace(/^\d+[.)]\s+/, '').replace(/\*\*|__|\*|`/g, '').replace(/\[([^\]]*)\]\([^)]*\)/g, '$1'))
    .map(l => /[.!?…:;]$/.test(l) ? l : l + '.').join(' ');
  /** Texte lu pour une étape : le bloc voix, sinon le commentaire sans les lignes en italique (consignes à l'enseignant·e). */
  S.spoken = st => st.voice ? S.plain(st.voice) : S.plain(String(st.text || '').split('\n').filter(l => !/^\s*[*_][^*_].*[*_]\s*$/.test(l)).join('\n'));

  /** État après l'étape i (cumulatif) et effets propres à l'étape. */
  S.stateAt = function (sc, i) {
    const st = S.empty(), ctx = {};
    for (let k = 0; k <= i && k < sc.steps.length; k++) {
      const c = k === i ? ctx : {};
      sc.steps[k].cmds.forEach(x => S.exec(st, x.line, c));
    }
    return { state: st, focus: ctx.focus || null, viewDur: ctx.viewDur || null };
  };

  /* ---------- Écrire des commandes ---------- */
  const r1 = v => String(Math.round(v * 10) / 10).replace(/\.0$/, '');
  const q = s => `"${String(s).replace(/"/g, "'")}"`;
  S.starCmd = s => `etoile ${s.id} ${q(s.name)} ${r1(s.x)} ${r1(s.y)} eclat ${r1(s.eclat)}${s.z ? ' hauteur ' + r1(s.z) : ''}${s.color !== 'or' ? ' couleur ' + s.color : ''}${s.left ? ' gauche' : ''}${s.hidden ? ' masque' : ''}`;
  S.linkCmd = l => `${l.type} ${l.a}${l.type === 'influence' ? ' -> ' : ' '}${l.b}${l.force > 1 ? ' force ' + l.force : ''}`;
  S.cometCmd = c => `comete ${c.id} ${q(c.name)} ${r1(c.x)} ${r1(c.y)} angle ${r1(c.angle)}`;
  S.textCmd = t => `texte ${t.id} ${q(t.text)} ${r1(t.x)} ${r1(t.y)}`;

  /** Commandes qui font passer de l'état a à l'état b. */
  S.diff = function (a, b) {
    const out = [];
    if (a.title !== b.title) out.push(`titre ${b.title}`);
    if (a.subtitle !== b.subtitle) out.push(`sous-titre ${b.subtitle}`);
    if (a.axis !== b.axis) out.push(`axe ${b.axis}`);
    if ((a.names !== false) !== (b.names !== false)) out.push(`noms ${b.names === false ? 'masques' : 'visibles'}`);
    Object.keys(a.stars).filter(k => !b.stars[k]).forEach(k => out.push(`retire ${k}`));
    Object.keys(a.comets).filter(k => !b.comets[k]).forEach(k => out.push(`retire ${k}`));
    Object.keys(a.texts).filter(k => !b.texts[k]).forEach(k => out.push(`retire ${k}`));
    const ak = new Set(a.links.map(S.linkKey)), bk = new Set(b.links.map(S.linkKey));
    a.links.filter(l => !bk.has(S.linkKey(l)) && b.stars[l.a] && b.stars[l.b]).forEach(l => out.push(`coupe ${l.a} ${l.b}`));
    Object.values(b.stars).forEach(s => {
      const o = a.stars[s.id];
      if (!o || o.name !== s.name || o.color !== s.color || o.left !== s.left) { out.push(S.starCmd(s)); return; }
      if (o.x !== s.x || o.y !== s.y) out.push(`deplace ${s.id} ${r1(s.x)} ${r1(s.y)}`);
      if (o.eclat !== s.eclat) out.push(`eclat ${s.id} ${r1(s.eclat)}`);
      if (o.z !== s.z) out.push(`hauteur ${s.id} ${r1(s.z)}`);
      if (!!o.hidden !== !!s.hidden) out.push(`${s.hidden ? 'masque' : 'montre'} ${s.id}`);
    });
    b.links.forEach(l => { const old = a.links.find(x => S.linkKey(x) === S.linkKey(l)); if (!old || old.force !== l.force) out.push(S.linkCmd(l)); });
    Object.values(b.comets).forEach(c => { const o = a.comets[c.id]; if (!o || JSON.stringify(o) !== JSON.stringify(c)) out.push(S.cometCmd(c)); });
    Object.values(b.texts).forEach(t => { const o = a.texts[t.id]; if (!o || JSON.stringify(o) !== JSON.stringify(t)) out.push(S.textCmd(t)); });
    if (a.view !== b.view) out.push(`vue ${b.view === '3d' ? 'relief' : 'carte'}`);
    if (a.spin !== b.spin) out.push(`rotation ${b.spin ? 'oui' : 'non'}`);
    return out;
  };

  /** Écrit un scénario markdown à partir d'une liste d'étapes { title, text, cmds:[string] }. */
  S.write = function (title, desc, steps) {
    let md = `# ${title}\n` + (desc ? `> ${desc}\n` : '') + '\n';
    steps.forEach((s, i) => {
      md += `## ${s.title || 'Étape ' + (i + 1)}\n` + (s.text ? s.text.trim() + '\n' : '') + '\n';
      if (s.voice) md += '```voix\n' + s.voice.trim() + '\n```\n\n';
      if (s.cmds.length) md += '```ciel\n' + s.cmds.join('\n') + '\n```\n\n';
    });
    return md.trim() + '\n';
  };

  /** Scénario qui rejoue la construction d'une carte, élément par élément. */
  S.buildReplay = function (st) {
    const steps = [], have = new Set();
    const base = S.empty();
    const head = [];
    if (st.title !== base.title) head.push(`titre ${st.title}`);
    if (st.subtitle !== base.subtitle) head.push(`sous-titre ${st.subtitle}`);
    if (st.axis !== base.axis) head.push(`axe ${st.axis}`);
    head.push('vue carte', 'rotation non');
    steps.push({ title: S.T('Le ciel'), text: '', cmds: head });
    Object.values(st.stars).forEach(s => {
      have.add(s.id);
      const cmds = [S.starCmd(Object.assign({}, s, { z: s.z }))];
      st.links.filter(l => (l.a === s.id || l.b === s.id) && have.has(l.a) && have.has(l.b) && l.type === 'relation').forEach(l => cmds.push(S.linkCmd(l)));
      cmds.push(`focus ${s.id}`);
      steps.push({ title: s.name, text: '', cmds });
    });
    const infl = st.links.filter(l => l.type !== 'relation');
    if (infl.length) steps.push({ title: S.T("Les lignes d'influence"), text: '', cmds: infl.map(S.linkCmd) });
    Object.values(st.comets).forEach(c => steps.push({ title: c.name || S.T('Un nouvel entrant'), text: '', cmds: [S.cometCmd(c)] }));
    const tx = Object.values(st.texts);
    if (tx.length) steps.push({ title: S.T('Vue d\'ensemble'), text: '', cmds: tx.map(S.textCmd) });
    if (Object.values(st.stars).some(s => s.z)) steps.push({ title: S.T('En relief'), text: S.T('La hauteur de chaque étoile : *{axe}*. Faites pivoter la carte.', { axe: st.axis }), cmds: ['vue relief', 'rotation oui'] });
    return S.write(st.title, S.T('Rejouer la construction de la carte'), steps);
  };

  /* ---------- Exemple fourni ---------- */
  S.EXAMPLE = `# Qui décide vraiment ?
> Vente d'un logiciel à une entreprise : la carte des parties prenantes, des deux côtés de la table.

## 1. Côté vente
On ne vend jamais seul·e. **Sa direction** fixe les limites, **le ou la juriste** relit le contrat, **l'équipe commerciale** connaît le client.

\`\`\`voix
Côté vente, on ne négocie jamais seul. La direction fixe les limites, le ou la juriste relit le contrat, et l'équipe commerciale connaît le client.
\`\`\`

\`\`\`ciel
titre Carte des parties prenantes
etoile V "Vendeur·euse" 26 55 eclat 4 hauteur 55
etoile VD "Sa direction" 31.3 33.3 eclat 5 hauteur 15
etoile VJ "Juriste" 19.8 41.7 eclat 2 hauteur -35 gauche
etoile VC "Commercial·e" 22.9 70 eclat 2 hauteur 85
relation V VD
relation V VJ
relation V VC
relation VD VJ
texte CV "Constellation de la vente" 17 78
focus V
\`\`\`

## 2. En face, côté achat
L'acheteur·euse est la personne qu'on voit. Mais derrière, **le contrôle de gestion** surveille le budget, et **les utilisateur·rices** vivront avec le logiciel tous les jours.

\`\`\`voix
En face, côté achat, on voit la personne qui achète. Mais derrière elle, le contrôle de gestion surveille le budget. Et les utilisateurs et utilisatrices vivront avec le logiciel tous les jours.
\`\`\`

\`\`\`ciel
etoile A "Acheteur·euse" 71.9 60 eclat 3 hauteur 30
etoile CG "Contrôleur·euse" 83.3 43.3 eclat 3 hauteur -60
etoile UF "Utilisateur·rice" 64.6 78.3 eclat 2 hauteur 90
relation A CG
relation A UF
texte CA "Constellation de l'achat" 67 88
focus A
\`\`\`

## 3. L'étoile la plus brillante
**La personne qui décide** n'est pas à la table. C'est pourtant elle qui signera : son étoile est la plus brillante de la carte.

*Question pour la salle : qui, dans votre dernière négociation, décidait vraiment ?*

\`\`\`voix
La personne qui décide n'est pas à la table. C'est pourtant elle qui signera : son étoile est la plus brillante de la carte. Et vous, dans votre dernière négociation, qui décidait vraiment ?
\`\`\`

\`\`\`ciel
etoile DG "Décideur·euse" 72.9 28.3 eclat 7 hauteur -25
relation A DG
relation DG CG
focus DG
\`\`\`

## 4. Les lignes d'influence
Les pointillés ne sont pas des relations officielles : ce sont des **influences**. La direction côté vente connaît celle côté achat ; le ou la juriste parle au contrôle de gestion.

\`\`\`voix
Les pointillés ne sont pas des relations officielles : ce sont des influences. La direction côté vente connaît celle côté achat, et le ou la juriste parle au contrôle de gestion.
\`\`\`

\`\`\`ciel
influence VD -> DG
influence V -> A
influence VJ -> CG
\`\`\`

## 5. Un nouvel entrant
Une comète traverse la carte : **un concurrent** vient d'être invité à présenter son offre. Les éclats vont bouger.

\`\`\`voix
Une comète traverse la carte : un concurrent vient d'être invité à présenter son offre. Les éclats vont bouger.
\`\`\`

\`\`\`ciel
comete NV "Nouvel entrant" 49 20 angle -28
eclat A 4
focus NV
\`\`\`

## 6. En relief : qui veut vraiment l'accord ?
La carte n'était pas plate. La **hauteur** de chaque étoile, c'est son *intérêt à conclure*.

- La personne qui décide brille, mais elle est **bas** : elle n'a pas besoin de cet accord.
- Les utilisateur·rices brillent peu, mais sont **tout en haut** : ce sont elles et eux qui veulent cet accord.

**Stratégie** : faire porter le dossier par les utilisateur·rices auprès de la personne qui décide.

\`\`\`voix
La carte n'était pas plate. La hauteur de chaque étoile, c'est son intérêt à conclure. La personne qui décide brille, mais elle est en bas : elle n'a pas besoin de cet accord. Les utilisateurs brillent peu, mais ils sont tout en haut : ce sont eux qui le veulent. La stratégie : leur faire porter le dossier auprès de la personne qui décide.
\`\`\`

\`\`\`ciel
vue relief
rotation oui
\`\`\`
`;
  S.TWIST_EN = `# The hidden sources
> Seen from above, the seller and the buyer shine. In 3D, you discover where the light really comes from.

## 1. Face to face
The seller and the buyer face each other. Two stars shine on the map.

*Question for the room: in this negotiation, who has the power?*

\`\`\`voix
On the selling side and the buying side, two people face each other. Two stars shine on the map. In this negotiation, who has the power?
\`\`\`

\`\`\`ciel
titre The hidden sources
sous-titre Star brightness: radiance · solid line: relationship · dotted: influence
axe at the table (top) or behind the scenes (bottom)
etoile V "Seller" 32 52 eclat 2.5 hauteur 45 gauche
etoile VD "Their management" 32 52 eclat 7 hauteur -70 gauche masque
etoile A "Buyer" 68 52 eclat 2.5 hauteur 45
etoile DG "Decision-maker" 68 52 eclat 7 hauteur -70 masque
relation V A
focus V A
\`\`\`

## 2. The selling side and its circle
Around the seller, two people are under influence: the **lawyer** and the **sales rep**.

It really looks as if their light comes from the star at the table…

\`\`\`voix
On the selling side, two people orbit around the seller: the lawyer and the sales rep. It really looks as if their light comes from the seller.
\`\`\`

\`\`\`ciel
etoile VJ "Lawyer" 18 35 eclat 2 hauteur 10 gauche
etoile VC "Sales rep" 20 72 eclat 2 hauteur 20 gauche
influence VD -> VJ
influence VD -> VC
\`\`\`

## 3. The buying side and its circle
Opposite, the same thing: the **controller** and the **user** seem to revolve around the buyer.

*Let the room describe the map before moving on.*

\`\`\`voix
Opposite, the same thing: the controller and the user seem to revolve around the buyer. It really looks as if all the influence comes from the two people at the table.
\`\`\`

\`\`\`ciel
etoile CG "Controller" 82 35 eclat 2 hauteur 10
etoile UF "User" 80 72 eclat 2 hauteur 20
influence DG -> CG
influence DG -> UF
\`\`\`

## 4. What if the map wasn't flat?
The map slowly tilts. Look **beneath** each of the two stars at the table.

*What can you see? Who are these two points? Let them search.*

\`\`\`voix
What if the map wasn't flat? Look beneath each of the two stars at the table. What can you see? Who are these two points?
\`\`\`

\`\`\`ciel
vue relief lente 8
\`\`\`

## 5. The selling side: their management
The light did not come from the seller. It came from **their management**, behind the scenes: they set the margins and influence the whole circle.

\`\`\`voix
The light did not come from the seller. It came from their management, behind the scenes. They set the margins, and they influence the whole circle.
\`\`\`

\`\`\`ciel
montre VD
relation V VD
focus VD V
\`\`\`

## 6. The buying side: who decides
The same thing opposite: the buyer does the talking, but **the decision-maker** never comes to the table. They are the ones shining on the controller and the user.

\`\`\`voix
The same thing opposite. The buyer does the talking, but the person who decides never comes to the table. They are the ones shining on the controller and the user.
\`\`\`

\`\`\`ciel
montre DG
relation A DG
focus DG A
\`\`\`

## 7. Key takeaways
- **The one who speaks is not always the one who shines.** Seen from the table, the map is flat: you mistake the voice for the source.
- Before negotiating, look for the source: **who decides?** Who sets the margins? Who can say no after the meeting?
- In Nego Manga, this is the **“Who decides?”** token.

\`\`\`voix
The one who speaks is not always the one who shines. Seen from the table, the map is flat: you mistake the voice for the source. Before negotiating, look for the source. Who decides? Who sets the margins? Who can say no after the meeting?
\`\`\`

\`\`\`ciel
rotation oui
\`\`\`
`;
  S.TWIST_ES = `# Las fuentes ocultas
> Vistas desde arriba, la parte vendedora y la parte compradora brillan. En relieve, se descubre de dónde viene realmente la luz.

## 1. Cara a cara
La parte vendedora y la parte compradora se miran de frente. Dos estrellas brillan en el mapa.

*Pregunta para la sala: en esta negociación, ¿quién tiene el poder?*

\`\`\`voix
Del lado de la venta y del lado de la compra, dos personas se miran de frente. Dos estrellas brillan en el mapa. En esta negociación, ¿quién tiene el poder?
\`\`\`

\`\`\`ciel
titre Las fuentes ocultas
sous-titre Brillo de la estrella: irradiación · línea continua: relación · punteado: influencia
axe en la mesa (arriba) o entre bastidores (abajo)
etoile V "Parte vendedora" 32 52 eclat 2.5 hauteur 45 gauche
etoile VD "Su dirección" 32 52 eclat 7 hauteur -70 gauche masque
etoile A "Parte compradora" 68 52 eclat 2.5 hauteur 45
etoile DG "Quien decide" 68 52 eclat 7 hauteur -70 masque
relation V A
focus V A
\`\`\`

## 2. El lado de la venta y su entorno
Alrededor de quien vende, dos personas están bajo influencia: **jurista** y **comercial**.

Parece que su luz viene de la estrella sentada a la mesa…

\`\`\`voix
Del lado de la venta, dos personas giran alrededor de quien vende: el jurista y la comercial. Parece que su luz viene de quien vende.
\`\`\`

\`\`\`ciel
etoile VJ "Jurista" 18 35 eclat 2 hauteur 10 gauche
etoile VC "Comercial" 20 72 eclat 2 hauteur 20 gauche
influence VD -> VJ
influence VD -> VC
\`\`\`

## 3. El lado de la compra y su entorno
Enfrente, lo mismo: **control de gestión** y **usuario/a** parecen girar alrededor de quien compra.

*Deje que la sala describa el mapa antes de seguir.*

\`\`\`voix
Enfrente, lo mismo: el controlador y la usuaria parecen girar alrededor de quien compra. Parece que toda la influencia sale de las dos personas sentadas a la mesa.
\`\`\`

\`\`\`ciel
etoile CG "Control de gestión" 82 35 eclat 2 hauteur 10
etoile UF "Usuario/a" 80 72 eclat 2 hauteur 20
influence DG -> CG
influence DG -> UF
\`\`\`

## 4. ¿Y si el mapa no fuera plano?
El mapa se inclina lentamente. Mire **debajo** de cada una de las dos estrellas de la mesa.

*¿Qué se ve? ¿Quiénes son esos dos puntos? Deje buscar.*

\`\`\`voix
¿Y si el mapa no fuera plano? Mire debajo de cada una de las dos estrellas de la mesa. ¿Qué se ve? ¿Quiénes son esos dos puntos?
\`\`\`

\`\`\`ciel
vue relief lente 8
\`\`\`

## 5. El lado de la venta: su dirección
La luz no venía de quien vende. Venía de **su dirección**, entre bastidores: es ella quien fija los márgenes e influye en todo su entorno.

\`\`\`voix
La luz no venía de quien vende. Venía de su dirección, entre bastidores. Es ella quien fija los márgenes, e influye en todo su entorno.
\`\`\`

\`\`\`ciel
montre VD
relation V VD
focus VD V
\`\`\`

## 6. El lado de la compra: quien decide
Lo mismo enfrente: la parte compradora lleva la palabra, pero **quien decide** no viene a la mesa. Es quien irradia sobre control de gestión y sobre el usuario o la usuaria.

\`\`\`voix
Lo mismo enfrente. Quien compra lleva la palabra, pero quien decide no viene a la mesa. Es quien irradia sobre el controlador y sobre la usuaria.
\`\`\`

\`\`\`ciel
montre DG
relation A DG
focus DG A
\`\`\`

## 7. Lo que hay que recordar
- **Quien habla no siempre es quien brilla.** Visto desde la mesa, el mapa es plano: se confunde la voz con la fuente.
- Antes de negociar, busque la fuente: **¿quién decide?** ¿Quién fija los márgenes? ¿Quién puede decir que no después de la reunión?
- En Nego Manga, es la ficha **«¿Quién decide?»**.

\`\`\`voix
Quien habla no siempre es quien brilla. Visto desde la mesa, el mapa es plano: se confunde la voz con la fuente. Antes de negociar, busque la fuente. ¿Quién decide? ¿Quién fija los márgenes? ¿Quién puede decir que no después de la reunión?
\`\`\`

\`\`\`ciel
rotation oui
\`\`\`
`;

  S.TWIST = `# Les sources cachées
> Vu du dessus, vendeur·euse et acheteur·euse rayonnent. En relief, on découvre d'où vient vraiment la lumière.

## 1. Face à face
Vendeur·euse et acheteur·euse se font face. Deux étoiles brillent sur la carte.

*Question pour la salle : dans cette négociation, qui a le pouvoir ?*

\`\`\`voix
Côté vente et côté achat, deux personnes se font face. Deux étoiles brillent sur la carte. Dans cette négociation, qui a le pouvoir ?
\`\`\`

\`\`\`ciel
titre Les sources cachées
sous-titre Éclat de l'étoile : rayonnement · trait plein : relation · pointillé : influence
axe à la table (en haut) ou en coulisses (en bas)
etoile V "Vendeur·euse" 32 52 eclat 2.5 hauteur 45 gauche
etoile VD "Sa direction" 32 52 eclat 7 hauteur -70 gauche masque
etoile A "Acheteur·euse" 68 52 eclat 2.5 hauteur 45
etoile DG "Décideur·euse" 68 52 eclat 7 hauteur -70 masque
relation V A
focus V A
\`\`\`

## 2. Côté vente, son entourage
Autour de la personne qui vend, deux proches sont sous influence : **juriste** et **commercial·e**.

On dirait bien que leur lumière vient de l'étoile à la table…

\`\`\`voix
Côté vente, deux proches gravitent autour de la personne qui vend : le juriste et la commerciale. On dirait bien que leur lumière vient d'elle.
\`\`\`

\`\`\`ciel
etoile VJ "Juriste" 18 35 eclat 2 hauteur 10 gauche
etoile VC "Commercial·e" 20 72 eclat 2 hauteur 20 gauche
influence VD -> VJ
influence VD -> VC
\`\`\`

## 3. Côté achat, son entourage
En face, même chose : **contrôleur·euse** et **utilisateur·rice** semblent tourner autour de la personne qui achète.

*Laissez la salle décrire la carte avant de passer à la suite.*

\`\`\`voix
En face, même chose : le contrôleur et l'utilisatrice semblent tourner autour de la personne qui achète. On dirait bien que toute l'influence part des deux personnes à la table.
\`\`\`

\`\`\`ciel
etoile CG "Contrôleur·euse" 82 35 eclat 2 hauteur 10
etoile UF "Utilisateur·rice" 80 72 eclat 2 hauteur 20
influence DG -> CG
influence DG -> UF
\`\`\`

## 4. Et si la carte n'était pas plate ?
La carte bascule lentement. Regardez **sous** chacune des deux étoiles de la table.

*Que voit-on ? Qui sont ces deux points ? Laissez chercher.*

\`\`\`voix
Et si la carte n'était pas plate ? Regardez sous chacune des deux étoiles de la table. Que voit-on ? Qui sont ces deux points ?
\`\`\`

\`\`\`ciel
vue relief lente 8
\`\`\`

## 5. Côté vente : sa direction
La lumière ne venait pas de la personne qui vend. Elle venait de **sa direction**, en coulisses : c'est elle qui fixe ses marges et qui influence son entourage.

\`\`\`voix
La lumière ne venait pas de la personne qui vend. Elle venait de sa direction, en coulisses. C'est elle qui fixe les marges, et qui influence tout son entourage.
\`\`\`

\`\`\`ciel
montre VD
relation V VD
focus VD V
\`\`\`

## 6. Côté achat : qui décide
Même chose en face : l'acheteur·euse porte la parole, mais **la personne qui décide** ne vient pas à la table. C'est elle qui rayonne sur le contrôleur·euse et sur l'utilisateur·rice.

\`\`\`voix
Même chose en face. La personne qui achète porte la parole, mais celle qui décide ne vient pas à la table. C'est elle qui rayonne sur le contrôleur et sur l'utilisatrice.
\`\`\`

\`\`\`ciel
montre DG
relation A DG
focus DG A
\`\`\`

## 7. Ce qu'on retient
- **Qui parle n'est pas toujours qui rayonne.** Vu de la table, la carte est plate : on confond la voix et la source.
- Avant de négocier, cherchez la source : **qui décide ?** qui fixe les marges ? qui peut dire non après la réunion ?
- Dans Nego Manga, c'est le jeton **« Qui décide ? »**.

\`\`\`voix
Qui parle n'est pas toujours qui rayonne. Vue de la table, la carte est plate : on confond la voix et la source. Avant de négocier, cherchez la source. Qui décide ? Qui fixe les marges ? Qui peut dire non après la réunion ?
\`\`\`

\`\`\`ciel
rotation oui
\`\`\`
`;

  /* Scénarios fournis. Chaque id est le même dans toutes les langues (il sert dans les liens :
     ?scenario=<id>&lang=fr|en|es&etape=N). Une langue absente retombe sur le français.
     Les autres scénarios de la bibliothèque sont écrits dans scenarios/<id>.<langue>.md et ajoutés
     par js/bibliotheque.js (généré : node scenarios/construire.mjs). */
  S.LANGS = ['fr', 'en', 'es'];
  S.EXAMPLES = [
    { id: 'sources-cachees', title: 'Les sources cachées', desc: 'vu du dessus, vendeur·euse et acheteur·euse rayonnent ; en relief, on découvre les vraies sources', md: S.TWIST, langs: { fr: S.TWIST, en: S.TWIST_EN, es: S.TWIST_ES } },
    { id: 'qui-decide', title: 'Qui décide vraiment ?', desc: "la vente d'un logiciel : 6 étapes, avec le relief à la fin", md: S.EXAMPLE, langs: { fr: S.EXAMPLE } }
  ];
  S.example = (id, lang) => { const x = S.EXAMPLES.find(e => e.id === id); return x ? (x.langs[lang] || x.langs.fr) : null; };
  S.DEFAULT = S.example('sources-cachees', G.I18N ? G.I18N.lang : 'fr'); // scénario ouvert par défaut, dans la langue de l'interface
  S.exampleId = md => { const x = S.EXAMPLES.find(e => Object.values(e.langs).includes(md)); return x ? x.id : null; };

  S.EMPTY_MD = `# Nouvelle carte\n\n## 1. Première étape\nCommentaire de l'étape.\n\n\`\`\`ciel\netoile A "Partie A" 30 50 eclat 4\netoile B "Partie B" 70 50 eclat 4\nrelation A B\n\`\`\`\n`;

  /* ---------- Écrire un scénario avec une IA ---------- */
  /* La demande à copier dans une IA (Claude, ChatGPT, Le Chat…), en FR, EN et ES. Même texte que docs/instructions-ia.*.md
     (généré par docs/construire-docs.mjs) : à modifier ici seulement.
     o : { lang, cas (thème et contenus), etapes, voix, deviner, valider (proposer d'abord les choix d'interprétation) } */
  const AI = {
    fr: {
      intro: "Tu vas écrire un scénario pour Constellation Lab, un outil pédagogique : une carte du ciel où chaque acteur d'une situation (partie prenante, personne, groupe, institution, personnage…) est une étoile. Il sert en négociation, management, stratégie, finance, géographie, relations internationales, histoire, littérature, théâtre… Le scénario se joue étape par étape devant une classe (mode cinéma), ou par un·e élève seul·e.",
      theme: 'Le thème et les contenus', none: "(Mon contenu est joint à ce message ou suit : cours, notes, réflexions, texte étudié, cas. S'il manque, demande-le-moi, avec le public et ce que je veux faire comprendre.)",
      gram: 'La grammaire de la carte (à choisir pour ce thème)',
      gramItems: [
        "**Éclat** de l'étoile (1 à 7) : ce qui se voit d'abord, vu du dessus (pouvoir apparent, part du capital, notoriété, statut, place sur scène…).",
        "**Hauteur** (-100 à 100), visible quand la carte bascule en relief : une seconde dimension, que la vue du dessus ne montre pas (contrôle réel, légitimité, loyauté, adhésion, exposition, vulnérabilité, intérêt à conclure…). C'est le choix d'interprétation central du scénario : il doit faire découvrir quelque chose. La commande `axe` l'écrit sur la carte.",
        "**Liens** : relation (trait plein), influence (pointillé fléché, de qui vers qui), tension (pointillé rouge).",
        "**Étoiles cachées** : autant que la situation le demande, aucune, une ou plusieurs. Un nom masqué que la classe doit deviner, ou une étoile placée au même point qu'une autre mais à une autre hauteur : invisible du dessus, elle apparaît quand la carte bascule. On les révèle au fil des étapes.",
        "**Comète** : un nouvel entrant, un événement extérieur ; **texte** : un nom de constellation, une remarque sur la carte."
      ],
      before: 'Avant d\'écrire le scénario',
      propose: [
        "la liste des étoiles : nom court, éclat, et en une phrase pourquoi ;",
        "deux ou trois façons de définir la hauteur, ce que chacune ferait découvrir, et celle que tu recommandes ;",
        "les étoiles cachées (aucune, une ou plusieurs) : lesquelles, sous quelle étoile éventuellement, et à quelle étape les révéler ;",
        "le plan des étapes, une ligne par étape, avec la question pour la salle qui amène la suivante."
      ],
      proposeHead: "Ne rédige pas encore le scénario. Propose-moi d'abord, brièvement :",
      wait: "Puis attends ma validation ou mes corrections. Ensuite seulement, écris le scénario au format ci-dessous.",
      direct: "Choisis toi-même l'éclat, la hauteur et les étoiles cachées les plus éclairants pour ce thème, et écris directement le scénario.",
      want: 'Ce que je veux',
      steps: () => `Découpe toi-même le contenu en étapes (souvent 5 à 9), qui font progresser la compréhension : d'abord ce qu'on voit (la carte vue du dessus), puis ce qu'on découvre (le relief, les étoiles cachées, ce qui change).`,
      each: 'Chaque étape : un titre, un commentaire court (2 à 4 phrases, en markdown), puis les commandes de la carte.',
      question: "À la fin de chaque étape (sauf la dernière), une question pour la salle, sur une ligne entièrement en italique, qui prépare l'étape suivante ; elle n'est jamais lue par la voix. La dernière étape dit ce qu'on retient.",
      voix: F => `Ajoute à chaque étape un bloc ${F}voix : le texte lu à voix haute et tapé en sous-titre. Écris-le pour l'oreille : phrases courtes, pas de markdown, pas d'écriture inclusive avec point médian (préfère « la personne qui décide », « côté vente »).`,
      novoix: F => `N'ajoute aucun bloc ${F}voix (même si l'exemple en contient) : le commentaire suffit.`,
      guess: "Fais deviner : prévois des étoiles cachées (une ou plusieurs, selon ce que le thème permet), révélées plus tard par « montre ID » ; pour une source cachée, superpose deux étoiles au même point à des hauteurs différentes, puis bascule la carte en relief (« vue relief lente 8 »).",
      noguess: "Pas d'étoile cachée ni de nom masqué : tout est visible dès son apparition.",
      names: "Noms d'étoiles courts (2 ou 3 mots), sans article ; en français, écriture inclusive avec point médian (Vendeur·euse, Acheteur·euse) quand il s'agit de rôles.",
      faithful: "Reste fidèle aux contenus fournis : n'invente ni faits, ni chiffres, ni citations, ni références. Si une information manque, demande-la, ou présente-la comme une hypothèse dans le commentaire.",
      fmt: 'Le format (respecte-le exactement)',
      only: F => `Le scénario va dans un bloc de code délimité par QUATRE accents graves (\`\`\`\`markdown … \`\`\`\`), pour que les blocs ${F}ciel à l'intérieur restent intacts. Rien d'autre dans ce bloc.`,
      kw: '',
      head: '`# Titre` puis `> une phrase de description`.',
      step: "Une étape par titre `## 1. Titre de l'étape`, suivie du commentaire. Il s'affiche dans le panneau, pour l'enseignant·e (markdown permis) ; les lignes entièrement en italique (`*…*`) y portent les questions pour la salle et les consignes (« Laissez chercher. »).",
      stepv: F => `Puis un bloc ${F}voix : le texte lu à voix haute et tapé en sous-titre sur la carte, pour l'élève qui suit seul·e. Sans ce bloc, c'est le commentaire qui serait lu, sans ses lignes en italique.`,
      cmds: F => `Les commandes de la carte dans un bloc ${F}ciel (une commande par ligne). Les étapes s'additionnent : chaque étape repart de la carte de la précédente ; \`focus\` ne vaut que pour son étape.`,
      list: `Commandes :
- \`titre …\`, \`sous-titre …\` (la légende : ce que disent l'éclat et les traits), \`axe …\` (ce que signifie la hauteur, ex. « contrôle réel des décisions (en haut : fort) » ou « à la table (en haut) ou en coulisses (en bas) »).
- \`etoile ID "Nom" x y eclat n hauteur h couleur c gauche masque\` : ID court sans espace (V, A, DG…) ; x et y en % de la carte (x de 0 à 100 de gauche à droite, y de 0 à 100 de haut en bas ; reste entre 12 et 88) ; éclat de 1 à 7 ; hauteur de -100 à 100 (visible en relief) ; couleur or, bleu ou rouge ; « gauche » met le nom à gauche de l'étoile (utile au bord gauche) ; « masque » cache le nom. Seuls ID, nom, x et y sont obligatoires.
- \`eclat ID n\`, \`hauteur ID h\`, \`deplace ID x y\`, \`retire ID\`.
- Liens : \`relation A B\` (trait plein), \`influence A -> B\` (pointillé fléché), \`tension A B\` (pointillé rouge), option \`force 1 à 3\` ; \`coupe A B\` retire un lien.
- \`comete ID "Nom" x y angle a\` : un nouvel entrant ; \`texte ID "Texte" x y\` : un nom de constellation.
- \`masque ID\` / \`montre ID\` (ou \`tout\`) : cacher ou révéler un nom ; \`noms masques\` / \`noms visibles\`.
- \`vue relief\`, \`vue relief lente 8\` (bascule en 8 secondes), \`vue carte\`, \`rotation oui\` / \`non\`.
- \`focus A B\` : met ces étoiles en lumière pendant l'étape.`,
      ex: 'Un exemple complet', exnote: "Il porte sur une négociation commerciale ; adapte l'éclat, la hauteur, les étoiles cachées et le ton à ton thème."
    },
    en: {
      intro: 'You are going to write a scenario for Constellation Lab, a teaching tool: a star map where each actor in a situation (stakeholder, person, group, institution, character…) is a star. It is used in negotiation, management, strategy, finance, geography, international relations, history, literature, drama… The scenario is played step by step in front of a class (cinema mode), or by a student working alone. Write all the texts in English.',
      theme: 'The theme and the content', none: '(My content is attached to this message or follows: course, notes, reflections, text studied, case. If it is missing, ask me for it, with the audience and what I want them to understand.)',
      gram: 'The grammar of the map (to be chosen for this theme)',
      gramItems: [
        "Star **brightness** (eclat, 1 to 7): what is seen first, from above (apparent power, share of capital, fame, status, presence on stage…).",
        "**Height** (hauteur, -100 to 100), visible when the map tilts into 3D: a second dimension that the view from above does not show (real control, legitimacy, loyalty, support, exposure, vulnerability, interest in closing the deal…). This is the central interpretive choice of the scenario: it must reveal something. The `axe` command writes it on the map.",
        "**Links**: relationship (solid line), influence (dotted arrow, from whom to whom), tension (red dotted line).",
        "**Hidden stars**: as many as the situation calls for, none, one or several. A masked name the class has to guess, or a star placed at the same point as another one but at a different height: invisible from above, it appears when the map tilts. They are revealed as the steps go by.",
        "**Comet**: a newcomer, an outside event; **text**: a constellation name, a note on the map."
      ],
      before: 'Before writing the scenario',
      propose: [
        "the list of stars: short name, brightness, and in one sentence why;",
        "two or three ways of defining height, what each would reveal, and the one you recommend;",
        "the hidden stars (none, one or several): which ones, beneath which star if any, and at which step to reveal them;",
        "the outline of the steps, one line per step, with the question for the room that leads to the next one."
      ],
      proposeHead: 'Do not write the scenario yet. First, briefly propose:',
      wait: 'Then wait for my approval or my corrections. Only then write the scenario in the format below.',
      direct: 'Choose yourself the brightness, height and hidden stars that shed the most light on this theme, and write the scenario directly.',
      want: 'What I want',
      steps: () => `Split the content into steps yourself (usually 5 to 9), building understanding: first what can be seen (the map from above), then what is discovered (the 3D view, the hidden stars, what changes).`,
      each: 'Each step: a title, a short commentary (2 to 4 sentences, in markdown), then the map commands.',
      question: 'At the end of each step (except the last), a question for the room, on a line entirely in italics, that prepares the next step; it is never read aloud. The last step sums up the key takeaways.',
      voix: F => `Add a ${F}voix block to each step: the text read aloud and typed as a subtitle. Write it for the ear: short sentences, no markdown.`,
      novoix: F => `Do not add any ${F}voix block (even if the example has some): the commentary is enough.`,
      guess: 'Make them guess: plan hidden stars (one or several, as the theme allows), revealed later with “montre ID”; for a hidden source, stack two stars at the same point at different heights, then tilt the map into 3D (“vue relief lente 8”).',
      noguess: 'No hidden star and no masked name: everything is visible as soon as it appears.',
      names: 'Short star names (2 or 3 words), gender-neutral when possible (Seller, Buyer, Decision-maker).',
      faithful: 'Stay faithful to the content provided: do not invent facts, figures, quotations or references. If information is missing, ask for it, or present it as an assumption in the commentary.',
      fmt: 'The format (follow it exactly)',
      only: F => `The scenario goes in a code block fenced with FOUR backticks (\`\`\`\`markdown … \`\`\`\`), so that the ${F}ciel blocks inside stay intact. Nothing else in that block.`,
      kw: 'The block names (ciel, voix) and the command keywords stay in French, exactly as below; everything between quotes, the titles and the texts are in English.',
      head: '`# Title` then `> a one-line description`.',
      step: 'One step per heading `## 1. Step title`, followed by the commentary. It is shown in the panel, for the teacher (markdown allowed); lines entirely in italics (`*…*`) carry the questions for the room and the instructions (“Let them search.”).',
      stepv: F => `Then a ${F}voix block: the text read aloud and typed as a subtitle on the map, for a student working alone. Without this block, the commentary would be read, without its italic lines.`,
      cmds: F => `The map commands in a ${F}ciel block (one command per line). Steps add up: each step starts from the map of the previous one; \`focus\` only applies to its own step.`,
      list: `Commands:
- \`titre …\` (title), \`sous-titre …\` (the legend: what brightness and lines mean), \`axe …\` (what height means, e.g. “real control over decisions (top: strong)” or “at the table (top) or behind the scenes (bottom)”).
- \`etoile ID "Name" x y eclat n hauteur h couleur c gauche masque\`: short ID without spaces (V, A, DG…); x and y in % of the map (x from 0 to 100, left to right; y from 0 to 100, top to bottom; stay between 12 and 88); eclat (brightness) from 1 to 7; hauteur (height) from -100 to 100 (visible in 3D); couleur: or (gold), bleu (blue) or rouge (red); “gauche” puts the name to the left of the star (useful near the left edge); “masque” hides the name. Only ID, name, x and y are required.
- \`eclat ID n\`, \`hauteur ID h\`, \`deplace ID x y\` (move), \`retire ID\` (remove).
- Links: \`relation A B\` (solid line), \`influence A -> B\` (dotted arrow), \`tension A B\` (red dotted), option \`force 1 to 3\`; \`coupe A B\` removes a link.
- \`comete ID "Name" x y angle a\`: a newcomer; \`texte ID "Text" x y\`: a constellation name.
- \`masque ID\` / \`montre ID\` (or \`tout\`): hide or reveal a name; \`noms masques\` / \`noms visibles\`.
- \`vue relief\`, \`vue relief lente 8\` (tilts in 8 seconds), \`vue carte\`, \`rotation oui\` / \`non\`.
- \`focus A B\`: highlights these stars during the step.`,
      ex: 'A complete example', exnote: 'It is about a sales negotiation; adapt brightness, height, hidden stars and tone to your theme.'
    },
    es: {
      intro: 'Vas a escribir un escenario para Constellation Lab, una herramienta pedagógica: un mapa estelar en el que cada actor de una situación (parte interesada, persona, grupo, institución, personaje…) es una estrella. Se usa en negociación, gestión, estrategia, finanzas, geografía, relaciones internacionales, historia, literatura, teatro… El escenario se reproduce paso a paso ante una clase (modo cine), o lo sigue un estudiante solo. Escribe todos los textos en español.',
      theme: 'El tema y los contenidos', none: '(Mi contenido va adjunto a este mensaje o viene después: curso, apuntes, reflexiones, texto estudiado, caso. Si falta, pídemelo, con el público y lo que quiero que comprendan.)',
      gram: 'La gramática del mapa (a elegir para este tema)',
      gramItems: [
        "**Brillo** de la estrella (eclat, 1 a 7): lo que se ve primero, desde arriba (poder aparente, parte del capital, notoriedad, estatus, presencia en escena…).",
        "**Altura** (hauteur, -100 a 100), visible cuando el mapa se inclina en relieve: una segunda dimensión que la vista desde arriba no muestra (control real, legitimidad, lealtad, adhesión, exposición, vulnerabilidad, interés en cerrar el acuerdo…). Es la elección de interpretación central del escenario: debe hacer descubrir algo. El comando `axe` la escribe en el mapa.",
        "**Enlaces**: relación (línea continua), influencia (punteado con flecha, de quién a quién), tensión (punteado rojo).",
        "**Estrellas ocultas**: tantas como pida la situación, ninguna, una o varias. Un nombre oculto que la clase debe adivinar, o una estrella situada en el mismo punto que otra pero a otra altura: invisible desde arriba, aparece cuando el mapa se inclina. Se revelan a lo largo de los pasos.",
        "**Cometa**: un nuevo actor, un acontecimiento exterior; **texto**: un nombre de constelación, una nota en el mapa."
      ],
      before: 'Antes de escribir el escenario',
      propose: [
        "la lista de estrellas: nombre corto, brillo y, en una frase, por qué;",
        "dos o tres maneras de definir la altura, lo que cada una haría descubrir y la que recomiendas;",
        "las estrellas ocultas (ninguna, una o varias): cuáles, bajo qué estrella si procede, y en qué paso revelarlas;",
        "el plan de los pasos, una línea por paso, con la pregunta para la sala que lleva al siguiente."
      ],
      proposeHead: 'No escribas todavía el escenario. Propónme primero, brevemente:',
      wait: 'Luego espera mi validación o mis correcciones. Solo entonces escribe el escenario en el formato de abajo.',
      direct: 'Elige tú mismo el brillo, la altura y las estrellas ocultas que mejor iluminen este tema, y escribe directamente el escenario.',
      want: 'Lo que quiero',
      steps: () => `Divide tú mismo el contenido en pasos (a menudo de 5 a 9), que hagan avanzar la comprensión: primero lo que se ve (el mapa desde arriba), luego lo que se descubre (el relieve, las estrellas ocultas, lo que cambia).`,
      each: 'Cada paso: un título, un comentario breve (2 a 4 frases, en markdown) y luego los comandos del mapa.',
      question: 'Al final de cada paso (salvo el último), una pregunta para la sala, en una línea enteramente en cursiva, que prepara el paso siguiente; nunca se lee en voz alta. El último paso resume lo que hay que retener.',
      voix: F => `Añade a cada paso un bloque ${F}voix: el texto leído en voz alta y escrito como subtítulo. Escríbelo para el oído: frases cortas, sin markdown.`,
      novoix: F => `No añadas ningún bloque ${F}voix (aunque el ejemplo los tenga): el comentario basta.`,
      guess: 'Haz adivinar: prevé estrellas ocultas (una o varias, según lo que permita el tema), reveladas más tarde con «montre ID»; para una fuente oculta, superpón dos estrellas en el mismo punto a alturas distintas y luego inclina el mapa en relieve («vue relief lente 8»).',
      noguess: 'Ninguna estrella oculta ni nombre oculto: todo es visible desde que aparece.',
      names: 'Nombres de estrellas cortos (2 o 3 palabras), sin artículo y neutros cuando sea posible (Parte vendedora, Parte compradora, Quien decide).',
      faithful: 'Sé fiel a los contenidos aportados: no inventes hechos, cifras, citas ni referencias. Si falta información, pídela o preséntala como una hipótesis en el comentario.',
      fmt: 'El formato (respétalo exactamente)',
      only: F => `El escenario va en un bloque de código delimitado por CUATRO acentos graves (\`\`\`\`markdown … \`\`\`\`), para que los bloques ${F}ciel del interior queden intactos. Nada más en ese bloque.`,
      kw: 'Los nombres de los bloques (ciel, voix) y las palabras clave de los comandos se quedan en francés, exactamente como abajo; todo lo que va entre comillas, los títulos y los textos van en español.',
      head: '`# Título` y luego `> una frase de descripción`.',
      step: 'Un paso por título `## 1. Título del paso`, seguido del comentario. Se muestra en el panel, para el profesorado (markdown permitido); las líneas enteramente en cursiva (`*…*`) llevan las preguntas para la sala y las consignas («Deje buscar.»).',
      stepv: F => `Luego un bloque ${F}voix: el texto leído en voz alta y escrito como subtítulo en el mapa, para quien sigue solo o sola. Sin este bloque, se leería el comentario, sin sus líneas en cursiva.`,
      cmds: F => `Los comandos del mapa en un bloque ${F}ciel (un comando por línea). Los pasos se suman: cada paso parte del mapa del anterior; \`focus\` solo vale para su paso.`,
      list: `Comandos:
- \`titre …\` (título), \`sous-titre …\` (la leyenda: lo que dicen el brillo y las líneas), \`axe …\` (lo que significa la altura, p. ej. «control real de las decisiones (arriba: fuerte)» o «en la mesa (arriba) o entre bastidores (abajo)»).
- \`etoile ID "Nombre" x y eclat n hauteur h couleur c gauche masque\`: ID corto sin espacios (V, A, DG…); x e y en % del mapa (x de 0 a 100 de izquierda a derecha, y de 0 a 100 de arriba abajo; quédate entre 12 y 88); eclat (brillo) de 1 a 7; hauteur (altura) de -100 a 100 (visible en relieve); couleur: or (oro), bleu (azul) o rouge (rojo); «gauche» pone el nombre a la izquierda de la estrella (útil en el borde izquierdo); «masque» oculta el nombre. Solo ID, nombre, x e y son obligatorios.
- \`eclat ID n\`, \`hauteur ID h\`, \`deplace ID x y\` (mover), \`retire ID\` (quitar).
- Enlaces: \`relation A B\` (línea continua), \`influence A -> B\` (punteado con flecha), \`tension A B\` (punteado rojo), opción \`force 1 a 3\`; \`coupe A B\` quita un enlace.
- \`comete ID "Nombre" x y angle a\`: un nuevo actor; \`texte ID "Texto" x y\`: un nombre de constelación.
- \`masque ID\` / \`montre ID\` (o \`tout\`): ocultar o revelar un nombre; \`noms masques\` / \`noms visibles\`.
- \`vue relief\`, \`vue relief lente 8\` (se inclina en 8 segundos), \`vue carte\`, \`rotation oui\` / \`non\`.
- \`focus A B\`: ilumina estas estrellas durante el paso.`,
      ex: 'Un ejemplo completo', exnote: 'Trata de una negociación comercial; adapta el brillo, la altura, las estrellas ocultas y el tono a tu tema.'
    }
  };
  S.AI_LANGS = Object.keys(AI);
  S.AI = AI;   // textes de la demande, repris par docs/construire-docs.mjs (format-scenario.*.md)
  S.aiPrompt = function (o) {
    o = Object.assign({ voix: true, deviner: true, valider: true }, o || {});
    const L = AI[o.lang] ? o.lang : 'fr', t = AI[L], F = '```';
    const ex = L === 'fr' ? S.TWIST : S.example('sources-cachees', L);
    const li = a => a.map(x => '- ' + x).join('\n');
    return `${t.intro}

## ${t.theme}
${(o.cas || '').trim() || t.none}

## ${t.gram}
${li(t.gramItems)}

## ${t.before}
${o.valider ? `${t.proposeHead}
${t.propose.map((x, i) => `${i + 1}. ${x}`).join('\n')}

${t.wait}` : t.direct}

## ${t.want}
${li([t.steps(o.etapes), t.each, t.question, o.voix ? t.voix(F) : t.novoix(F), o.deviner ? t.guess : t.noguess, t.names, t.faithful])}

## ${t.fmt}
${t.only(F)}
${t.kw ? `\n${t.kw}\n` : ''}
${li([t.head, t.step].concat(o.voix ? [t.stepv(F)] : [], [t.cmds(F)]))}

${t.list}

## ${t.ex}
${t.exnote}

${F}\`markdown
${ex.trim()}
${F}\``;
  };
  /** Extrait le scénario d'une réponse d'IA (bloc ````markdown, texte autour…). */
  S.extract = function (txt) {
    let L = String(txt || '').replace(/\r/g, '').split('\n');
    const outer = L.findIndex(l => /^\s*`{4,}\s*(markdown|md)?\s*$/i.test(l));
    if (outer >= 0) { const end = L.findIndex((l, i) => i > outer && /^\s*`{4,}\s*$/.test(l)); L = L.slice(outer + 1, end > 0 ? end : undefined); }
    const h = L.findIndex(l => /^#\s+\S/.test(l)); if (h > 0) L = L.slice(h);
    // Bloc ```markdown à trois accents : la dernière clôture est en trop.
    const fences = L.filter(l => /^\s*(```|~~~)/.test(l)).length;
    if (fences % 2) { const k = L.map(l => /^\s*(```|~~~)\s*$/.test(l)).lastIndexOf(true); if (k >= 0) L = L.slice(0, k); }
    return L.join('\n').trim() + '\n';
  };

  G.Scen = S;
  if (typeof module !== 'undefined') module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
