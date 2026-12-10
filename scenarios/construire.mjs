// Construit js/bibliotheque.js à partir des scénarios scenarios/<id>.<langue>.md.
// Lancer après chaque modification d'un scénario : node scenarios/construire.mjs
// Le fichier généré garde l'appli autonome (elle s'ouvre aussi en double-cliquant sur index.html, sans serveur).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const dir = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(dir, '..');
const Scen = createRequire(import.meta.url)(path.join(root, 'js', 'scenario.js'));

// Ordre dans la bibliothèque (après « Les sources cachées » et « Qui décide vraiment ? »).
const ORDRE = ['qui-freine', 'qui-subit', 'petites-etoiles', 'qui-tient-la-startup', 'antigone', 'macbeth', 'roi-lear', 'jules-cesar'];

const items = {};
let erreurs = 0;
for (const f of fs.readdirSync(dir).filter(f => /^[\w-]+\.(fr|en|es)\.md$/.test(f)).sort()) {
  const [, id, lang] = f.match(/^([\w-]+)\.(\w+)\.md$/);
  const md = fs.readFileSync(path.join(dir, f), 'utf8').replace(/\r/g, '');
  const sc = Scen.parse(md);
  if (!sc.title || !sc.steps.length) { console.error(`✗ ${f} : pas de titre ou pas d'étape`); erreurs++; }
  sc.errors.forEach(e => { console.error(`✗ ${f} ${e}`); erreurs++; });
  (items[id] = items[id] || { id, langs: {} }).langs[lang] = md;
  console.log(`${sc.errors.length ? '✗' : '✓'} ${f} : ${sc.title} (${sc.steps.length} étapes)`);
}
if (erreurs) { console.error(`${erreurs} erreur(s) : js/bibliotheque.js n'est pas écrit.`); process.exit(1); }
const ids = Object.keys(items).sort((a, b) => (ORDRE.indexOf(a) + 1 || 99) - (ORDRE.indexOf(b) + 1 || 99));
ids.forEach(id => { if (!items[id].langs.fr) { console.error(`✗ ${id} : pas de version française`); process.exit(1); } });

const out = `/* Généré par scenarios/construire.mjs à partir de scenarios/*.md : ne pas modifier à la main. */
(function (G) {
  const S = G.Scen; if (!S) return;
  const add = x => { const p = S.parse(x.langs.fr); S.EXAMPLES.push({ id: x.id, title: p.title, desc: p.desc, md: x.langs.fr, langs: x.langs }); };
${ids.map(id => `  add(${JSON.stringify(items[id])});`).join('\n')}
})(typeof window !== 'undefined' ? window : globalThis);
`;
fs.writeFileSync(path.join(root, 'js', 'bibliotheque.js'), out);
console.log(`js/bibliotheque.js : ${ids.length} scénario(s), ${ids.map(id => `${id} (${Object.keys(items[id].langs).join(', ')})`).join(' · ')}`);
