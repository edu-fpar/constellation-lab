// Constellation Lab · génère, depuis la demande de l'appli (js/scenario.js, S.aiPrompt), les instructions pour toute IA :
//   docs/instructions-ia.fr.md, .en.md, .es.md · llms.txt · skill/constellation-lab-scenario/SKILL.md (+ .skill)
// node docs/construire-docs.mjs   (à relancer après toute modification de la demande dans js/scenario.js)
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const RACINE = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITE = 'https://labs.fxparlant.net/constellation-lab/';
const ctx = { window: {}, console };
vm.createContext(ctx);
for (const f of ['js/scenario.js', 'js/bibliotheque.js']) vm.runInContext(fs.readFileSync(path.join(RACINE, f), 'utf8'), ctx);
const S = ctx.window.Scen;

const TXT = {
  fr: {
    titre: 'Constellation Lab : instructions pour une IA',
    pour: `Ces instructions s'adressent à une IA (Claude, ChatGPT, Le Chat, Gemini, Copilot…) à qui un·e enseignant·e demande de mettre en forme un thème, un cours, des notes ou des réflexions en **scénario Constellation Lab** : un fichier texte qui se joue dans l'appli <${SITE}>.`,
    usage: "Pour l'enseignant·e : dites à votre IA « Lis ce fichier et aide-moi à faire un scénario Constellation Lab à partir de mon cours », puis collez vos contenus. Si votre IA ne peut pas ouvrir les liens, copiez ce fichier entier dans la conversation.",
    ia: "Pour l'IA : tout ce qui suit t'est adressé. Les contenus de l'enseignant·e arrivent dans la conversation.",
    apres: 'Ensuite',
    fin: [`Dans l'appli, 📚 Bibliothèque › « 🤖 Écrire un scénario avec une IA » › collez la réponse de l'IA et cliquez sur ▶ Jouer le scénario. Ou enregistrez-la dans un fichier \`.md\` et déposez-le sur la page.`,
      "Les lignes non comprises s'affichent dans le panneau, avec leur numéro : demandez à l'IA de les corriger.",
      `Avec le code source, \`node outils/verifier.mjs mon-scenario.md\` vérifie le fichier avec le vrai moteur : lignes non comprises, étoiles inconnues ou hors de la carte, noms masqués jamais révélés, hauteurs sans axe.`,
      "Relisez chaque étape avant la classe : les faits, les noms, le sens donné à la hauteur et les questions pour la salle restent votre responsabilité."]
  },
  en: {
    titre: 'Constellation Lab: instructions for an AI',
    pour: `These instructions are for an AI (Claude, ChatGPT, Le Chat, Gemini, Copilot…) asked by a teacher to turn a theme, a course, notes or reflections into a **Constellation Lab scenario**: a text file that plays in the app <${SITE}?lang=en>.`,
    usage: 'For the teacher: tell your AI “Read this file and help me build a Constellation Lab scenario from my course”, then paste your content. If your AI cannot open links, copy this whole file into the conversation.',
    ia: "For the AI: everything below is addressed to you. The teacher's content comes in the conversation.",
    apres: 'Afterwards',
    fin: ['In the app, 📚 Library › “🤖 Write a scenario with an AI” › paste the AI’s answer and click ▶ Play the scenario. Or save it as a `.md` file and drop it on the page.',
      'Lines that are not understood are listed in the panel, with their number: ask the AI to fix them.',
      'With the source code, `node outils/verifier.mjs my-scenario.md` checks the file with the real engine: lines not understood, unknown stars or stars off the map, masked names never revealed, heights without an axis.',
      'Read every step before class: the facts, the names, the meaning given to height and the questions for the room remain your responsibility.']
  },
  es: {
    titre: 'Constellation Lab: instrucciones para una IA',
    pour: `Estas instrucciones son para una IA (Claude, ChatGPT, Le Chat, Gemini, Copilot…) a la que un docente pide convertir un tema, un curso, unos apuntes o unas reflexiones en un **escenario de Constellation Lab**: un archivo de texto que se reproduce en la aplicación <${SITE}?lang=es>.`,
    usage: 'Para el docente: diga a su IA «Lee este archivo y ayúdame a hacer un escenario de Constellation Lab a partir de mi curso», y pegue sus contenidos. Si su IA no puede abrir enlaces, copie este archivo entero en la conversación.',
    ia: 'Para la IA: todo lo que sigue va dirigido a ti. Los contenidos del docente llegan en la conversación.',
    apres: 'Después',
    fin: ['En la aplicación, 📚 Biblioteca › «🤖 Escribir un escenario con una IA» › pegue la respuesta de la IA y haga clic en ▶ Reproducir el escenario. O guárdela en un archivo `.md` y suéltelo en la página.',
      'Las líneas no comprendidas aparecen en el panel, con su número: pida a la IA que las corrija.',
      'Con el código fuente, `node outils/verifier.mjs mi-escenario.md` comprueba el archivo con el motor real: líneas no comprendidas, estrellas desconocidas o fuera del mapa, nombres ocultos nunca revelados, alturas sin eje.',
      'Relea cada paso antes de la clase: los hechos, los nombres, el sentido dado a la altura y las preguntas para la sala son responsabilidad suya.']
  }
};

const prompt = L => S.aiPrompt({ lang: L, cas: '', etapes: 6, voix: true, deviner: true, valider: true })
  .split('\n````markdown\n').map((x, i) => i ? x : x.replace(/^(## .*)$/gm, '#$1')).join('\n````markdown\n');   // ## de la demande → ### (pas dans l'exemple)
fs.mkdirSync(path.join(RACINE, 'docs'), { recursive: true });
for (const L of ['fr', 'en', 'es']) {
  const t = TXT[L];
  const md = `# ${t.titre}\n\n${t.pour}\n\n> ${t.usage}\n\n${t.ia}\n\n## ${L === 'fr' ? 'La demande' : L === 'en' ? 'The request' : 'La petición'}\n\n${prompt(L)}\n\n## ${t.apres}\n\n${t.fin.map(x => '- ' + x).join('\n')}\n`;
  fs.writeFileSync(path.join(RACINE, 'docs', `instructions-ia.${L}.md`), md);
}

// Doc technique du format (lien « format des scénarios » de l'aide), à partir des mêmes textes que la demande.
const FMTX = {
  fr: { t: "Constellation Lab : format d'un scénario", i: "Un scénario est un fichier texte en markdown (`.md`) : on l'ouvre ou on le colle dans l'appli (📚 Bibliothèque), qui le joue étape par étape. Pour le faire écrire par une IA, voir [instructions-ia.fr.md](instructions-ia.fr.md).", kw: "Les mots-clés des commandes et les noms de blocs (`ciel`, `voix`) restent en français ; tout ce qui est entre guillemets, les titres et les textes sont dans la langue du scénario.", s: 'Structure', c: 'Commandes', v: "Vérifier un fichier : `node outils/verifier.mjs mon-scenario.md`." },
  en: { t: 'Constellation Lab: scenario format', i: 'A scenario is a Markdown text file (`.md`): open it or paste it in the app (📚 Library), which plays it step by step. To have an AI write it, see [instructions-ia.en.md](instructions-ia.en.md).', kw: null, s: 'Structure', c: 'Commands', v: 'Check a file: `node outils/verifier.mjs my-scenario.md`.' },
  es: { t: 'Constellation Lab: formato de un escenario', i: 'Un escenario es un archivo de texto markdown (`.md`): se abre o se pega en la aplicación (📚 Biblioteca), que lo reproduce paso a paso. Para que lo escriba una IA, véase [instructions-ia.es.md](instructions-ia.es.md).', kw: null, s: 'Estructura', c: 'Comandos', v: 'Comprobar un archivo: `node outils/verifier.mjs mi-escenario.md`.' }
};
for (const L of ['fr', 'en', 'es']) {
  const a = S.AI[L], x = FMTX[L], F = '```';
  const ex = L === 'fr' ? S.TWIST : S.example('sources-cachees', L);
  const md = `# ${x.t}\n\n${x.i}\n\n${x.kw || a.kw}\n\n## ${x.s}\n\n${[a.head, a.step, a.stepv(F), a.cmds(F)].map(y => '- ' + y).join('\n')}\n\n## ${x.c}\n\n${a.list.replace(/^[^\n]*\n/, '')}\n\n## ${a.ex}\n\n${F}\`markdown\n${ex.trim()}\n${F}\`\n\n${x.v}\n`;
  fs.writeFileSync(path.join(RACINE, 'docs', `format-scenario.${L}.md`), md);
}

fs.writeFileSync(path.join(RACINE, 'llms.txt'), `# Constellation Lab

> A browser-based teaching tool that turns the actors of a situation into a star map: brightness shows apparent power, lines show relationships, influences and tensions, and the map tilts into 3D to reveal a second dimension (height). Scenarios are plain Markdown files played step by step in front of a class. Interface in French, English and Spanish.

## Writing a scenario with an AI

- [Instructions for an AI (English)](${SITE}docs/instructions-ia.en.md): how to turn a theme, a course or notes into a scenario, with the full format and a worked example
- [Instructions pour une IA (français)](${SITE}docs/instructions-ia.fr.md)
- [Scenario format (technical reference)](${SITE}docs/format-scenario.en.md)
- [Instrucciones para una IA (español)](${SITE}docs/instrucciones-ia.es.md)

## Examples

- [The supplied scenarios](https://github.com/edu-fpar/constellation-lab/tree/main/scenarios): negotiation, change management, start-up funding, climate summit, Antigone, Macbeth, King Lear, Julius Caesar (FR, EN, ES)

## Optional

- [Source code](https://github.com/edu-fpar/constellation-lab)
- [Verifier](https://github.com/edu-fpar/constellation-lab/blob/main/outils/verifier.mjs): \`node outils/verifier.mjs scenario.md\` checks a scenario with the real engine
`.replace('instrucciones-ia.es.md', 'instructions-ia.es.md'));

const SK = path.join(RACINE, 'skill', 'constellation-lab-scenario');
fs.mkdirSync(SK, { recursive: true });
fs.writeFileSync(path.join(SK, 'SKILL.md'), `---
name: constellation-lab-scenario
description: Turn a theme, a course, notes or reflections into a Constellation Lab scenario (a star map of the actors of a situation, played step by step, with a 3D view revealing a second dimension and hidden stars). Use when a teacher asks for a Constellation Lab scenario, a stakeholder star map, or a "carte du ciel des parties prenantes", in management, negotiation, strategy, geography, history, literature or drama.
---

# Constellation Lab scenario

Constellation Lab: <${SITE}>. A scenario is a Markdown file; the app plays it step by step.

## How to work

1. Read the teacher's theme and content. If there is none, ask for the theme, the audience, what they want students to understand, and their material.
2. Before writing, propose the interpretive choices (stars and brightness, two or three meanings for height, the hidden stars — none, one or several —, the outline of the steps) and wait for the teacher's approval, unless they ask you to write directly.
3. Write the scenario in the teacher's language, following the format below exactly (command keywords stay in French).
4. If the repository is available, run \`node outils/verifier.mjs <file>.md\` and fix every ✗ line; consider each ⚠ warning. Otherwise tell the teacher to paste the scenario into the app (📚 Library › 🤖 Write a scenario with an AI), where lines not understood are listed.
5. Remind the teacher to read every step before class.

The full instructions, in French and Spanish too: <${SITE}docs/instructions-ia.en.md>, <${SITE}docs/instructions-ia.fr.md>, <${SITE}docs/instructions-ia.es.md>.

## The request (English version)

${prompt('en')}
`);
try {   // paquet .skill (zip) à côté du dossier
  fs.rmSync(SK + '.skill', { force: true });
  execFileSync('powershell', ['-NoProfile', '-Command', `Compress-Archive -Path '${SK}' -DestinationPath '${SK}.zip' -Force; Move-Item -Force '${SK}.zip' '${SK}.skill'`]);
} catch (e) { console.warn('paquet .skill non créé :', e.message); }
console.log('ok : docs/instructions-ia.{fr,en,es}.md, docs/format-scenario.{fr,en,es}.md, llms.txt, skill/constellation-lab-scenario');
