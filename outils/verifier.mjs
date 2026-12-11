// Constellation Lab · vérifie un scénario avec le vrai moteur (js/scenario.js), sans navigateur.
// node outils/verifier.mjs mon-scenario.md [autres.md…]
// Signale : lignes non comprises, étoiles inconnues, étoiles hors de la carte, noms masqués jamais révélés,
// hauteurs sans axe, blocs voix avec du markdown. Puis résume chaque étape. Code de sortie 1 s'il y a des erreurs.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const ICI = path.dirname(fileURLToPath(import.meta.url));
const ctx = { window: {}, console };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(ICI, '..', 'js', 'scenario.js'), 'utf8'), ctx);
const S = ctx.window.Scen;

const fichiers = process.argv.slice(2);
if (!fichiers.length) { console.log('Usage : node outils/verifier.mjs scenario.md [autres.md…]'); process.exit(2); }
let total = 0;
for (const f of fichiers) {
  const md = S.extract(fs.readFileSync(f, 'utf8'));
  const sc = S.parse(md), err = [...sc.errors], warn = [];
  console.log(`\n=== ${path.basename(f)} : « ${sc.title || '(sans titre)'} », ${sc.steps.length} étape(s)`);
  if (!sc.steps.length) err.push('aucune étape (titres « ## … »)');
  const seen = new Set(), hiddenEver = new Set(), revealed = new Set();
  let usesHeight = false, axisSet = false, tilts = false;
  sc.steps.forEach((s, i) => {
    const st = S.stateAt(sc, i).state, ids = Object.keys(st.stars);
    s.cmds.forEach(c => {
      const w = c.line.trim().split(/\s+/), k = (w[0] || '').toLowerCase();
      if (k === 'axe') axisSet = true;
      if (k === 'vue' && /relief|3d/i.test(c.line)) tilts = true;
      if (/^(montre|montrer|revele|reveler)$/.test(k)) w.slice(1).forEach(x => revealed.add(x.toUpperCase()));
    });
    ids.forEach(id => {
      const x = st.stars[id];
      if (x.z) usesHeight = true;
      if (x.hidden) hiddenEver.add(id);
      if (!seen.has(id) && (x.x < 5 || x.x > 95 || x.y < 5 || x.y > 95)) warn.push(`étape ${i + 1} : « ${x.name} » est au bord de la carte (${x.x} ${x.y}) ; rester entre 12 et 88`);
      seen.add(id);
    });
    if (s.voice && /[*_#`]|·/.test(s.voice)) warn.push(`étape ${i + 1} : le bloc voix contient du markdown ou un point médian (mal lus par la synthèse vocale)`);
    const masked = ids.filter(id => st.stars[id].hidden).map(id => st.stars[id].name);
    console.log(`  ${i + 1}. ${s.title.replace(/^\d+\.\s*/, "")}  ·  ${ids.length} étoile(s)${masked.length ? `, masquée(s) : ${masked.join(', ')}` : ''}${st.view === '3d' ? '  ·  relief' : ''}`);
  });
  const last = sc.steps.length ? S.stateAt(sc, sc.steps.length - 1).state : null;
  if (last) hiddenEver.forEach(id => { if (last.stars[id] && last.stars[id].hidden && !revealed.has(id.toUpperCase()) && !revealed.has('TOUT')) warn.push(`« ${last.stars[id].name} » (${id}) reste masquée jusqu'à la fin : voulu ?`); });
  if (usesHeight && !axisSet) warn.push('des hauteurs sont données, mais pas de commande « axe » : la carte ne dit pas ce que signifie la hauteur');
  if (usesHeight && !tilts) warn.push('des hauteurs sont données, mais la carte ne bascule jamais en relief (« vue relief lente 8 »)');
  err.forEach(e => console.log('  ✗ ' + e));
  warn.forEach(w => console.log('  ⚠ ' + w));
  if (!err.length && !warn.length) console.log('  ✓ rien à signaler');
  total += err.length;
}
process.exit(total ? 1 : 0);
