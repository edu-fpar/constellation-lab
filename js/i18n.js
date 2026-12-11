/* Constellation Lab · traduction de l'interface (FR, EN, ES).
   Les textes sont écrits en français dans le code ; T(texte) renvoie la traduction.
   Langue : ?lang= dans l'adresse, sinon le choix gardé, sinon la langue du navigateur, sinon le français. */
(function (G) {
  'use strict';
  const LANGS = ['fr', 'en', 'es'], KEY = 'constellation-lab-langue';
  const q = (new URLSearchParams(location.search).get('lang') || '').toLowerCase().slice(0, 2);
  let saved = ''; try { saved = localStorage.getItem(KEY) || ''; } catch (e) { }
  const nav = (navigator.language || '').toLowerCase().slice(0, 2);
  const lang = LANGS.includes(q) ? q : LANGS.includes(saved) ? saved : LANGS.includes(nav) ? nav : 'fr';

  const D = {
    en: {
      // Page
      'Constellation Lab · la carte du ciel des parties prenantes': 'Constellation Lab · the star map of stakeholders',
      '✏️ Libre': '✏️ Free', 'Placer et relier les étoiles': 'Place and connect the stars',
      '🎬 Cinéma': '🎬 Cinema', 'Rejouer la carte étape par étape': 'Replay the map step by step',
      'Mode': 'Mode', 'Vue': 'View', '🗺️ Carte': '🗺️ Map', 'Vue de la carte, à plat (touche V)': 'Flat map view (V key)',
      '🧊 Relief': '🧊 3D', 'Basculer la carte en relief (touche V)': 'Tilt the map into 3D (V key)',
      'Faire tourner la carte en relief (touche R)': 'Spin the 3D map (R key)',
      'Les scénarios fournis et les vôtres ; ouvrir un fichier .md (ou le déposer sur la page)': 'Included scenarios and yours; open a .md file (or drop it on the page)',
      'Exporter le scénario ou une image': 'Export the scenario or an image',
      "Partager : liens de l'appli, du scénario, de l'étape ; QR codes (Q : QR code dans le coin de la carte)": 'Share: links to the app, the scenario, the step; QR codes (Q: QR code in the corner of the map)',
      'Aide': 'Help', 'Langue': 'Language',
      "Masquer l'interface : ne garder que la carte (H). Recliquer pour tout réafficher": 'Hide the interface and keep only the map (H). Click again to show everything',
      "Masquer ou réafficher l'interface": 'Hide or show the interface',
      'Carte du ciel des parties prenantes': 'Star map of stakeholders', 'Outils': 'Tools',
      'Sélectionner et déplacer (S). En relief : glisser une étoile la monte ou la descend': 'Select and move (S). In 3D: drag a star to raise or lower it',
      'Placer une étoile (E)': 'Place a star (E)', 'Relier deux étoiles : relation, trait plein (L)': 'Connect two stars: relationship, solid line (L)',
      "Ligne d'influence, en pointillé (I) : de la première étoile vers la seconde": 'Influence line, dotted (I): from the first star to the second',
      'Tension, en pointillé rouge (T)': 'Tension, red dotted line (T)', 'Comète : un nouvel entrant (C)': 'Comet: a new entrant (C)',
      'Texte : nom de constellation, remarque (X)': 'Text: constellation name, note (X)',
      'Annuler (Ctrl+Z)': 'Undo (Ctrl+Z)', 'Rétablir (Ctrl+Y)': 'Redo (Ctrl+Y)', 'Cliquer pour agrandir': 'Click to enlarge',
      '▶ Lancer': '▶ Start', 'avec la voix et les sous-titres': 'with voice and subtitles',
      'Première étape': 'First step', 'Étape précédente (←)': 'Previous step (←)', 'Étape suivante (→ ou Espace)': 'Next step (→ or Space)',
      'Lecture continue': 'Continuous playback', 'Lecture': 'Play', 'Pause': 'Pause', 'Voix et sous-titres': 'Voice and subtitles',
      'Révéler ou masquer les noms cachés (N)': 'Reveal or hide the hidden names (N)', 'Noms': 'Names',
      'Plein écran (F)': 'Full screen (F)', 'Fermer (Échap)': 'Close (Esc)',
      // Carte (modèle)
      'Carte des parties prenantes': 'Stakeholder map',
      "Éclat de l'étoile : pouvoir de décision · trait plein : relation · pointillé : influence": 'Star brightness: decision power · solid line: relationship · dotted: influence',
      'intérêt à conclure': 'interest in closing the deal', "Hauteur de l'étoile : {axe}": 'Star height: {axe}',
      'or': 'gold', 'bleu (froid)': 'blue (cold)', 'rouge (opposant)': 'red (opponent)',
      'relation': 'relationship', 'influence': 'influence', 'tension': 'tension',
      'Le ciel': 'The sky', "Les lignes d'influence": 'The lines of influence', 'Un nouvel entrant': 'A new entrant',
      "Vue d'ensemble": 'Overview', 'En relief': 'In 3D', 'La hauteur de chaque étoile : *{axe}*. Faites pivoter la carte.': 'The height of each star: *{axe}*. Rotate the map.',
      'Rejouer la construction de la carte': 'Replay how the map was built',
      'Les sources cachées': 'The hidden sources', 'Qui décide vraiment ?': 'Who really decides?',
      'vu du dessus, vendeur·euse et acheteur·euse rayonnent ; en relief, on découvre les vraies sources': 'from above, the seller and the buyer shine; in 3D, the real sources appear',
      "la vente d'un logiciel : 6 étapes, avec le relief à la fin": 'selling software: 6 steps, with the 3D view at the end',
      // Mode libre
      'Cliquez sur la carte pour placer une étoile': 'Click on the map to place a star', 'Cliquez une étoile, puis une autre : relation': 'Click a star, then another: relationship',
      "Cliquez l'étoile qui influence, puis celle qui est influencée": 'Click the star that influences, then the one being influenced',
      'Cliquez deux étoiles : tension': 'Click two stars: tension', 'Cliquez pour placer une comète (un nouvel entrant)': 'Click to place a comet (a new entrant)',
      'Cliquez pour poser un texte': 'Click to place a text',
      '⚠ Bibliothèque pleine : exportez des scénarios en .md.': '⚠ Library full: export some scenarios as .md.',
      'Glissez pour faire pivoter · glissez une étoile pour la monter ou la descendre': 'Drag to rotate · drag a star to raise or lower it',
      "Étoiles superposées : cliquez encore pour passer à l'autre": 'Stacked stars: click again to select the other one',
      'Nouvelle étoile': 'New star', 'le nouvel entrant': 'the new entrant', 'Constellation…': 'Constellation…',
      'Cliquez une étoile pour commencer le lien': 'Click a star to start the link', '… puis cliquez la seconde étoile': '… then click the second star',
      'Cliquez la seconde étoile': 'Click the second star',
      'Hauteur : {n}': 'Height: {n}', 'Étoile': 'Star', 'Nom': 'Name', 'Éclat (pouvoir de décision)': 'Brightness (decision power)',
      'Hauteur': 'Height', 'Couleur': 'Color', "Nom à gauche de l'étoile": 'Name to the left of the star',
      'Nom masqué, à faire deviner': 'Hidden name, for the class to guess', '(révélé par « montre » ou la touche N)': '(revealed by “montre” or the N key)',
      '🔗 Relier à…': '🔗 Connect to…', '🗑 Supprimer': '🗑 Delete', 'Liens :': 'Links:', 'aucun': 'none',
      'Lien': 'Link', 'Type': 'Type', 'Relation (trait plein)': 'Relationship (solid line)', 'Influence (pointillé, avec un sens)': 'Influence (dotted, with a direction)',
      'Tension (pointillé rouge)': 'Tension (red dotted line)', 'Force': 'Strength', '⇄ Inverser le sens': '⇄ Reverse direction',
      'Comète · nouvel entrant': 'Comet · new entrant', 'Direction de la queue': 'Tail direction', 'Texte': 'Text',
      'La carte': 'The map', 'Titre': 'Title', 'Légende': 'Caption', 'La hauteur signifie…': 'Height means…', '(visible en relief)': '(visible in 3D)',
      'Afficher les noms des étoiles': 'Show star names', 'Étoiles': 'Stars', 'masqué': 'hidden', 'éclat': 'brightness',
      'Aucune : outil ✦, ou double-clic sur la carte.': 'None yet: ✦ tool, or double-click on the map.',
      '🎬 Rejouer': '🎬 Replay',
      'Composez la carte, puis photographiez chaque moment : le mode cinéma rejouera ces étapes, avec un commentaire pour chacune.': 'Build the map, then take a snapshot of each moment: cinema mode will replay these steps, each with its own commentary.',
      "📸 Ajouter l'état actuel comme étape": '📸 Add the current map as a step', 'Retirer cette étape': 'Remove this step',
      '🎬 Rejouer ces {n} étapes': '🎬 Replay these {n} steps', "Une étape par étoile, dans l'ordre où elles ont été placées": 'One step per star, in the order they were placed',
      '🎬 Rejouer la construction': '🎬 Replay the construction', "✨ Carte d'exemple": '✨ Example map', '✦ Nouvelle carte vide': '✦ New blank map',
      'Titre de cette étape :': 'Title of this step:', '📸 Étape {n} enregistrée': '📸 Step {n} saved',
      "Remplacer la carte actuelle par la carte d'exemple ?": 'Replace the current map with the example map?',
      'Commencer une carte vide ? (↶ annule)': 'Start a blank map? (↶ undoes it)',
      // Cinéma
      '🤖 Écrire un scénario avec une IA': '🤖 Write a scenario with an AI', 'Écrire un scénario avec une IA': 'Write a scenario with an AI',
      'Scénario': 'Scenario', '{n} ligne(s) non comprise(s)': '{n} line(s) not understood', 'Étapes': 'Steps', 'Étape {n}': 'Step {n}',
      '📝 Modifier le scénario': '📝 Edit the scenario', 'Reprendre la carte de cette étape en mode libre': "Take this step's map into free mode",
      '✏️ Reprendre en libre': '✏️ Edit in free mode', '📚 Bibliothèque': '📚 Library', '💾 Garder dans ma bibliothèque': '💾 Keep in my library',
      'Lien vers cette étape, sur {url}': 'Link to this step, on {url}', '🔗 Copier le lien de cette étape': '🔗 Copy the link to this step',
      '↗ Partager…': '↗ Share…', '↗ Partager': '↗ Share', 'Créer le vôtre': 'Create your own', 'Placer et relier vous-même les étoiles': 'Place and connect the stars yourself',
      '✏️ Dessiner ma carte': '✏️ Draw my map', '📋 Coller un scénario': '📋 Paste a scenario', 'Coller un scénario': 'Paste a scenario',
      '📂 Ouvrir un fichier .md': '📂 Open a .md file', '📂 Ouvrir un fichier': '📂 Open a file',
      'Ce texte ne contient aucune étape (titres « ## »).': 'This text contains no steps (“##” headings).',
      '⚠ {n} ligne(s) non comprise(s), voir le panneau.': '⚠ {n} line(s) not understood, see the panel.',
      '→ ou Espace : étape suivante · ← : précédente': '→ or Space: next step · ←: previous',
      'Noms cachés révélés (N pour les masquer)': 'Hidden names revealed (N to hide them)', 'Noms cachés de nouveau masqués': 'Hidden names hidden again',
      'La carte de cette étape est reprise en mode libre (↶ pour revenir).': "This step's map is now in free mode (↶ to go back).",
      '🎬 « {t} » : {n} étapes': '🎬 “{t}”: {n} steps', '📋 Copié': '📋 Copied',
      // Voix
      '🔇 Le navigateur a refusé la voix : les sous-titres continuent seuls.': '🔇 The browser refused the voice: subtitles carry on alone.',
      '🔊 Voix et sous-titres': '🔊 Voice and subtitles',
      "Pour les élèves qui suivent seul·es un scénario. En classe, c'est vous qui commentez : laissez plutôt coupé.": 'For students following a scenario on their own. In class, you do the talking: better leave it off.',
      'Lire les commentaires à voix haute': 'Read the commentary aloud', '▶ Essayer la voix': '▶ Try the voice',
      '🔇 Couper la lecture': '🔇 Turn reading off', '🔊 Activer la lecture des commentaires': '🔊 Turn on reading of the commentary',
      '🔊 Lecture activée : chaque étape est lue et sous-titrée.': '🔊 Reading on: each step is read aloud and subtitled.',
      '🔊 Lecture activée : elle démarrera avec un scénario (📚 Bibliothèque).': '🔊 Reading on: it will start with a scenario (📚 Library).',
      'Les autres outils edu-fpar': 'The other edu-fpar tools', '🧰 Les autres outils': '🧰 Other tools',
      'Lire le commentaire à voix haute': 'Read the commentary aloud', "ce navigateur n'a pas de voix": 'this browser has no voices',
      'Sous-titres tapés en direct, sur la carte': 'Subtitles typed live on the map', 'Voix': 'Voice', 'en ligne': 'online',
      'Aucune voix dans cette langue sur cet appareil (ou pas encore chargée) : la voix par défaut sera utilisée.': 'No voice in this language on this device (or not loaded yet): the default voice will be used.',
      'Vitesse :': 'Speed:', '▶ Essayer': '▶ Try it', "🔁 Relire l'étape": '🔁 Read the step again',
      "Les voix viennent du navigateur et du système : sur Edge, les voix « Natural » sont les plus naturelles (elles demandent une connexion). Pour un lien qui démarre avec la voix, cochez l'option dans ↗ Partager.": 'Voices come from the browser and the system: in Edge, the “Natural” voices sound best (they need a connection). For a link that starts with the voice, tick the option in ↗ Share.',
      'Voici la voix de Constellation Lab.': 'This is the voice of Constellation Lab.',
      // Partager et QR
      'Scanner pour ouvrir ce scénario': 'Scan to open this scenario', "Scanner pour ouvrir l'appli": 'Scan to open the app', 'scénario trop long pour un QR code': 'scenario too long for a QR code',
      "🔗 Lien de l'appli copié": '🔗 App link copied', '🔗 Lien du scénario copié': '🔗 Scenario link copied', '🔗 Lien de cette étape copié': '🔗 Step link copied', 'Lien :': 'Link:',
      "🌌 L'appli": '🌌 The app', 'Constellation Lab, en mode libre': 'Constellation Lab, in free mode', '🎬 Ce scénario': '🎬 This scenario',
      '« {t} », depuis le début': '“{t}”, from the start', '📍 Cette étape ({n})': '📍 This step ({n})', '📋 Copier': '📋 Copy', '↗ Envoyer…': '↗ Send…',
      'Pour partager un scénario ou une étape, passez en mode 🎬 Cinéma.': 'To share a scenario or a step, switch to 🎬 Cinema mode.',
      '🔊 Liens et QR code avec la voix et les sous-titres': '🔊 Links and QR code with voice and subtitles',
      "(l'élève touche « ▶ Lancer » et le scénario se lit seul)": '(the student taps “▶ Start” and the scenario plays by itself)',
      'QR code': 'QR code',
      'Ce scénario est trop long pour un QR code : partagez son lien, ou gardez-le dans la bibliothèque et exportez-le.': 'This scenario is too long for a QR code: share its link, or keep it in the library and export it.',
      "✓ Affiché dans le coin de la carte (cliquer pour l'enlever)": '✓ Shown in the corner of the map (click to remove)', '📌 Afficher dans le coin de la carte': '📌 Show in the corner of the map',
      // Exporter, éditeur, bibliothèque
      '💾 Exporter': '💾 Export', '🖼️ Image PNG': '🖼️ PNG image', 'la vue actuelle en 1920 × 1200 (carte ou relief)': 'the current view at 1920 × 1200 (map or 3D)',
      '📝 Scénario de construction': '📝 Construction scenario', 'la carte du mode libre, rejouée étoile par étoile (.md)': 'the free-mode map, replayed star by star (.md)',
      '📝 Mes {n} étapes': '📝 My {n} steps', 'les étapes photographiées, en scénario (.md)': 'the snapshot steps, as a scenario (.md)', '🎬 Scénario du cinéma': '🎬 Cinema scenario',
      "Un scénario se rouvre avec 📂 Ouvrir ou en le déposant sur la page. C'est un fichier texte : il se lit et se modifie à la main, ou avec une IA (voir ❓).": 'A scenario can be reopened with 📂 Open or by dropping it on the page. It is a text file: you can read and edit it by hand, or with an AI (see ❓).',
      'Une étape par titre <code>## …</code>, un commentaire en markdown, des commandes dans un bloc <code>ciel</code>. Voir ❓ pour la liste des commandes.': 'One step per <code>## …</code> heading, a markdown commentary, commands in a <code>ciel</code> block. See ❓ for the list of commands.',
      '▶ Appliquer et rejouer': '▶ Apply and replay', 'Scénarios fournis': 'Included scenarios', 'Mes scénarios': 'My scenarios', 'Retirer de ma bibliothèque': 'Remove from my library',
      "Aucun pour l'instant. En mode cinéma, « 💾 Garder dans ma bibliothèque » y range le scénario affiché (gardé dans ce navigateur).": 'None yet. In cinema mode, “💾 Keep in my library” stores the current scenario here (kept in this browser).',
      '💾 Garder le scénario actuel': '💾 Keep the current scenario', '✦ Scénario vide': '✦ Blank scenario', 'Sans titre': 'Untitled',
      '« {t} » est déjà dans votre bibliothèque. Le remplacer ?': '“{t}” is already in your library. Replace it?',
      '💾 « {t} » est dans votre bibliothèque': '💾 “{t}” is in your library', 'Retirer « {t} » de votre bibliothèque ?': 'Remove “{t}” from your library?',
      // IA
      "Décrivez votre cas, copiez la demande et collez-la dans l'IA de votre choix (Claude, ChatGPT, Le Chat…). Elle contient le format des scénarios et un exemple complet. Collez ensuite sa réponse en bas : elle se joue aussitôt.": 'Describe your case, copy the request and paste it into the AI of your choice (Claude, ChatGPT, Le Chat…). It contains the scenario format and a complete example. Then paste its answer below: it plays right away.',
      "Collez votre thème et vos contenus (cours, notes, réflexions, texte étudié, cas), copiez la demande et collez-la dans l'IA de votre choix (Claude, ChatGPT, Le Chat…). L'IA propose d'abord ses choix d'interprétation (éclat, hauteur, étoiles cachées) ; une fois validés, elle écrit le scénario. Collez ensuite sa réponse en bas : elle se joue aussitôt.": "Paste your theme and your content (course, notes, reflections, text studied, case), copy the request and paste it into the AI of your choice (Claude, ChatGPT, Le Chat…). The AI first proposes its interpretive choices (brightness, height, hidden stars); once you approve them, it writes the scenario. Then paste its answer below: it plays at once.",
      "🤖 Avec une IA": "🤖 With an AI",
      "Votre cours, vos notes ou un texte étudié deviennent un scénario : l'IA propose ses choix, vous validez, elle écrit ; vous collez sa réponse ici.": "Your course, your notes or a text you study become a scenario: the AI proposes its choices, you approve, it writes; you paste its answer here.",
      "Fichiers": "Files",
      "Ou, si votre IA ouvre les liens, donnez-lui cette phrase avec votre contenu :": "Or, if your AI opens links, give it this sentence with your content:",
      "Lis {u} et, à partir du contenu ci-joint, propose-moi d'abord tes choix d'interprétation (éclat, hauteur, étoiles cachées), puis écris un scénario Constellation Lab.": "Read {u} and, from the attached content, first propose your interpretive choices (brightness, height, hidden stars), then write a Constellation Lab scenario.",
      "📋 Copier la phrase": "📋 Copy the sentence",
      "🤖 Créer un scénario avec une IA": "🤖 Create a scenario with an AI",
      "Donnez cette phrase à votre IA (Claude, ChatGPT, Le Chat…), avec votre contenu : cours, notes, réflexions, texte étudié, cas. Elle propose d'abord ses choix, vous validez, puis elle écrit le scénario. Collez sa réponse dans 📚 Bibliothèque › 🤖 : il se joue aussitôt.": "Give this sentence to your AI (Claude, ChatGPT, Le Chat…), with your content: course, notes, reflections, text studied, case. It first proposes its choices, you approve, then it writes the scenario. Paste its answer in 📚 Library › 🤖: it plays at once.",
      "Si votre IA n'ouvre pas les liens, {b} copie la demande complète.": "If your AI does not open links, {b} copies the full request.",
      "Doc technique :": "Technical docs:",
      "format des scénarios": "scenario format",
      "demande complète pour une IA": "full request for an AI",
      "skill Claude": "Claude skill",
      "vérificateur": "verifier",
      "📋 Phrase copiée : collez-la dans votre IA, avec votre contenu": "📋 Sentence copied: paste it into your AI, with your content",
      '1. Votre thème et vos contenus': '1. Your theme and your content',
      "Ex. : Antigone de Sophocle, pour une classe de première ; je veux faire sentir le conflit entre deux lois. Ou : le passage à un nouveau logiciel dans une PME, cours de conduite du changement. Collez aussi vos notes, votre cours, un extrait…": "E.g. Sophocles' Antigone, for a class of 16-year-olds; I want them to feel the conflict between two laws. Or: an SME switching to new software, in a change management course. Paste your notes, your course, an extract too…",
      'Faire deviner (étoiles cachées)': 'Make them guess (hidden stars)', "Proposer d'abord les choix d'interprétation": 'Propose the interpretive choices first',
      '1. Votre négociation': '1. Your negotiation',
      "Ex. : renouvellement d'un contrat de maintenance entre une PME et un hôpital. Côté hôpital, l'acheteuse négocie, mais la direction financière et les infirmières pèsent. Je veux faire découvrir qui bloque vraiment.": 'E.g.: renewing a maintenance contract between a small company and a hospital. On the hospital side, the buyer negotiates, but the finance department and the nurses carry weight. I want the class to discover who is really blocking.',
      'Étapes :': 'Steps:', 'Faire deviner (noms cachés, relief)': 'Make them guess (hidden names, 3D)', 'Texte pour la voix': 'Text for the voice',
      "📋 Copier la demande pour l'IA": '📋 Copy the request for the AI', "2. La réponse de l'IA": "2. The AI's answer",
      "Collez ici le scénario (ou toute la réponse de l'IA : le scénario est retrouvé dedans).": "Paste the scenario here (or the AI's whole answer: the scenario is found inside it).",
      '▶ Jouer le scénario': '▶ Play the scenario',
      "Ensuite : 📝 Modifier le scénario pour retoucher, 💾 Garder dans ma bibliothèque, ↗ Partager pour l'envoyer aux élèves. Si l'IA s'est trompée sur une ligne, le panneau l'indique : demandez-lui de corriger.": 'Then: 📝 Edit the scenario to adjust it, 💾 Keep in my library, ↗ Share to send it to students. If the AI got a line wrong, the panel says so: ask it to fix it.',
      '📋 Demande copiée : collez-la dans votre IA': '📋 Request copied: paste it into your AI',
      'Copiez le texte sélectionné (Ctrl+C), puis effacez-le avant de coller la réponse.': 'Copy the selected text (Ctrl+C), then delete it before pasting the answer.',
      "Collez d'abord la réponse de l'IA.": "Paste the AI's answer first.",
      '⚠ Ce lien ne contient pas un scénario lisible.': '⚠ This link does not contain a readable scenario.',
      'Pas encore de scénario dans cette langue.': 'No scenario in this language yet.'
    },
    es: {
      'Constellation Lab · la carte du ciel des parties prenantes': 'Constellation Lab · el mapa estelar de las partes interesadas',
      '✏️ Libre': '✏️ Libre', 'Placer et relier les étoiles': 'Colocar y conectar las estrellas',
      '🎬 Cinéma': '🎬 Cine', 'Rejouer la carte étape par étape': 'Reproducir el mapa paso a paso',
      'Mode': 'Modo', 'Vue': 'Vista', '🗺️ Carte': '🗺️ Mapa', 'Vue de la carte, à plat (touche V)': 'Vista plana del mapa (tecla V)',
      '🧊 Relief': '🧊 Relieve', 'Basculer la carte en relief (touche V)': 'Inclinar el mapa en relieve (tecla V)',
      'Faire tourner la carte en relief (touche R)': 'Girar el mapa en relieve (tecla R)',
      'Les scénarios fournis et les vôtres ; ouvrir un fichier .md (ou le déposer sur la page)': 'Los escenarios incluidos y los suyos; abrir un archivo .md (o soltarlo en la página)',
      'Exporter le scénario ou une image': 'Exportar el escenario o una imagen',
      "Partager : liens de l'appli, du scénario, de l'étape ; QR codes (Q : QR code dans le coin de la carte)": 'Compartir: enlaces a la app, al escenario, al paso; códigos QR (Q: código QR en la esquina del mapa)',
      'Aide': 'Ayuda', 'Langue': 'Idioma',
      "Masquer l'interface : ne garder que la carte (H). Recliquer pour tout réafficher": 'Ocultar la interfaz y dejar solo el mapa (H). Volver a pulsar para mostrarlo todo',
      "Masquer ou réafficher l'interface": 'Ocultar o mostrar la interfaz',
      'Carte du ciel des parties prenantes': 'Mapa estelar de las partes interesadas', 'Outils': 'Herramientas',
      'Sélectionner et déplacer (S). En relief : glisser une étoile la monte ou la descend': 'Seleccionar y mover (S). En relieve: arrastrar una estrella la sube o la baja',
      'Placer une étoile (E)': 'Colocar una estrella (E)', 'Relier deux étoiles : relation, trait plein (L)': 'Conectar dos estrellas: relación, línea continua (L)',
      "Ligne d'influence, en pointillé (I) : de la première étoile vers la seconde": 'Línea de influencia, punteada (I): de la primera estrella a la segunda',
      'Tension, en pointillé rouge (T)': 'Tensión, línea punteada roja (T)', 'Comète : un nouvel entrant (C)': 'Cometa: un nuevo actor (C)',
      'Texte : nom de constellation, remarque (X)': 'Texto: nombre de constelación, nota (X)',
      'Annuler (Ctrl+Z)': 'Deshacer (Ctrl+Z)', 'Rétablir (Ctrl+Y)': 'Rehacer (Ctrl+Y)', 'Cliquer pour agrandir': 'Pulsar para ampliar',
      '▶ Lancer': '▶ Empezar', 'avec la voix et les sous-titres': 'con voz y subtítulos',
      'Première étape': 'Primer paso', 'Étape précédente (←)': 'Paso anterior (←)', 'Étape suivante (→ ou Espace)': 'Paso siguiente (→ o Espacio)',
      'Lecture continue': 'Reproducción continua', 'Lecture': 'Reproducir', 'Pause': 'Pausa', 'Voix et sous-titres': 'Voz y subtítulos',
      'Révéler ou masquer les noms cachés (N)': 'Revelar u ocultar los nombres ocultos (N)', 'Noms': 'Nombres',
      'Plein écran (F)': 'Pantalla completa (F)', 'Fermer (Échap)': 'Cerrar (Esc)',
      'Carte des parties prenantes': 'Mapa de las partes interesadas',
      "Éclat de l'étoile : pouvoir de décision · trait plein : relation · pointillé : influence": 'Brillo de la estrella: poder de decisión · línea continua: relación · punteado: influencia',
      'intérêt à conclure': 'interés en cerrar el acuerdo', "Hauteur de l'étoile : {axe}": 'Altura de la estrella: {axe}',
      'or': 'oro', 'bleu (froid)': 'azul (frío)', 'rouge (opposant)': 'rojo (opositor)',
      'relation': 'relación', 'influence': 'influencia', 'tension': 'tensión',
      'Le ciel': 'El cielo', "Les lignes d'influence": 'Las líneas de influencia', 'Un nouvel entrant': 'Un nuevo actor',
      "Vue d'ensemble": 'Vista de conjunto', 'En relief': 'En relieve', 'La hauteur de chaque étoile : *{axe}*. Faites pivoter la carte.': 'La altura de cada estrella: *{axe}*. Gire el mapa.',
      'Rejouer la construction de la carte': 'Reproducir la construcción del mapa',
      'Les sources cachées': 'Las fuentes ocultas', 'Qui décide vraiment ?': '¿Quién decide de verdad?',
      'vu du dessus, vendeur·euse et acheteur·euse rayonnent ; en relief, on découvre les vraies sources': 'vistos desde arriba, quien vende y quien compra brillan; en relieve, aparecen las verdaderas fuentes',
      "la vente d'un logiciel : 6 étapes, avec le relief à la fin": 'la venta de un software: 6 pasos, con el relieve al final',
      'Cliquez sur la carte pour placer une étoile': 'Pulse en el mapa para colocar una estrella', 'Cliquez une étoile, puis une autre : relation': 'Pulse una estrella y luego otra: relación',
      "Cliquez l'étoile qui influence, puis celle qui est influencée": 'Pulse la estrella que influye y luego la influida',
      'Cliquez deux étoiles : tension': 'Pulse dos estrellas: tensión', 'Cliquez pour placer une comète (un nouvel entrant)': 'Pulse para colocar un cometa (un nuevo actor)',
      'Cliquez pour poser un texte': 'Pulse para colocar un texto',
      '⚠ Bibliothèque pleine : exportez des scénarios en .md.': '⚠ Biblioteca llena: exporte escenarios en .md.',
      'Glissez pour faire pivoter · glissez une étoile pour la monter ou la descendre': 'Arrastre para girar · arrastre una estrella para subirla o bajarla',
      "Étoiles superposées : cliquez encore pour passer à l'autre": 'Estrellas superpuestas: pulse otra vez para pasar a la otra',
      'Nouvelle étoile': 'Nueva estrella', 'le nouvel entrant': 'el nuevo actor', 'Constellation…': 'Constelación…',
      'Cliquez une étoile pour commencer le lien': 'Pulse una estrella para empezar el enlace', '… puis cliquez la seconde étoile': '… y luego pulse la segunda estrella',
      'Cliquez la seconde étoile': 'Pulse la segunda estrella',
      'Hauteur : {n}': 'Altura: {n}', 'Étoile': 'Estrella', 'Nom': 'Nombre', 'Éclat (pouvoir de décision)': 'Brillo (poder de decisión)',
      'Hauteur': 'Altura', 'Couleur': 'Color', "Nom à gauche de l'étoile": 'Nombre a la izquierda de la estrella',
      'Nom masqué, à faire deviner': 'Nombre oculto, para que la clase lo adivine', '(révélé par « montre » ou la touche N)': '(se revela con «montre» o la tecla N)',
      '🔗 Relier à…': '🔗 Conectar con…', '🗑 Supprimer': '🗑 Eliminar', 'Liens :': 'Enlaces:', 'aucun': 'ninguno',
      'Lien': 'Enlace', 'Type': 'Tipo', 'Relation (trait plein)': 'Relación (línea continua)', 'Influence (pointillé, avec un sens)': 'Influencia (punteada, con sentido)',
      'Tension (pointillé rouge)': 'Tensión (punteada roja)', 'Force': 'Fuerza', '⇄ Inverser le sens': '⇄ Invertir el sentido',
      'Comète · nouvel entrant': 'Cometa · nuevo actor', 'Direction de la queue': 'Dirección de la cola', 'Texte': 'Texto',
      'La carte': 'El mapa', 'Titre': 'Título', 'Légende': 'Leyenda', 'La hauteur signifie…': 'La altura significa…', '(visible en relief)': '(visible en relieve)',
      'Afficher les noms des étoiles': 'Mostrar los nombres de las estrellas', 'Étoiles': 'Estrellas', 'masqué': 'oculto', 'éclat': 'brillo',
      'Aucune : outil ✦, ou double-clic sur la carte.': 'Ninguna: herramienta ✦, o doble clic en el mapa.',
      '🎬 Rejouer': '🎬 Reproducir',
      'Composez la carte, puis photographiez chaque moment : le mode cinéma rejouera ces étapes, avec un commentaire pour chacune.': 'Componga el mapa y luego fotografíe cada momento: el modo cine reproducirá estos pasos, cada uno con su comentario.',
      "📸 Ajouter l'état actuel comme étape": '📸 Añadir el estado actual como paso', 'Retirer cette étape': 'Quitar este paso',
      '🎬 Rejouer ces {n} étapes': '🎬 Reproducir estos {n} pasos', "Une étape par étoile, dans l'ordre où elles ont été placées": 'Un paso por estrella, en el orden en que se colocaron',
      '🎬 Rejouer la construction': '🎬 Reproducir la construcción', "✨ Carte d'exemple": '✨ Mapa de ejemplo', '✦ Nouvelle carte vide': '✦ Nuevo mapa vacío',
      'Titre de cette étape :': 'Título de este paso:', '📸 Étape {n} enregistrée': '📸 Paso {n} guardado',
      "Remplacer la carte actuelle par la carte d'exemple ?": '¿Reemplazar el mapa actual por el mapa de ejemplo?',
      'Commencer une carte vide ? (↶ annule)': '¿Empezar un mapa vacío? (↶ lo deshace)',
      '🤖 Écrire un scénario avec une IA': '🤖 Escribir un escenario con una IA', 'Écrire un scénario avec une IA': 'Escribir un escenario con una IA',
      'Scénario': 'Escenario', '{n} ligne(s) non comprise(s)': '{n} línea(s) no comprendida(s)', 'Étapes': 'Pasos', 'Étape {n}': 'Paso {n}',
      '📝 Modifier le scénario': '📝 Editar el escenario', 'Reprendre la carte de cette étape en mode libre': 'Llevar el mapa de este paso al modo libre',
      '✏️ Reprendre en libre': '✏️ Editar en modo libre', '📚 Bibliothèque': '📚 Biblioteca', '💾 Garder dans ma bibliothèque': '💾 Guardar en mi biblioteca',
      'Lien vers cette étape, sur {url}': 'Enlace a este paso, en {url}', '🔗 Copier le lien de cette étape': '🔗 Copiar el enlace de este paso',
      '↗ Partager…': '↗ Compartir…', '↗ Partager': '↗ Compartir', 'Créer le vôtre': 'Cree el suyo', 'Placer et relier vous-même les étoiles': 'Coloque y conecte usted las estrellas',
      '✏️ Dessiner ma carte': '✏️ Dibujar mi mapa', '📋 Coller un scénario': '📋 Pegar un escenario', 'Coller un scénario': 'Pegar un escenario',
      '📂 Ouvrir un fichier .md': '📂 Abrir un archivo .md', '📂 Ouvrir un fichier': '📂 Abrir un archivo',
      'Ce texte ne contient aucune étape (titres « ## »).': 'Este texto no contiene ningún paso (títulos «##»).',
      '⚠ {n} ligne(s) non comprise(s), voir le panneau.': '⚠ {n} línea(s) no comprendida(s), vea el panel.',
      '→ ou Espace : étape suivante · ← : précédente': '→ o Espacio: paso siguiente · ←: anterior',
      'Noms cachés révélés (N pour les masquer)': 'Nombres ocultos revelados (N para ocultarlos)', 'Noms cachés de nouveau masqués': 'Nombres ocultos de nuevo',
      'La carte de cette étape est reprise en mode libre (↶ pour revenir).': 'El mapa de este paso pasa al modo libre (↶ para volver).',
      '🎬 « {t} » : {n} étapes': '🎬 «{t}»: {n} pasos', '📋 Copié': '📋 Copiado',
      '🔇 Le navigateur a refusé la voix : les sous-titres continuent seuls.': '🔇 El navegador rechazó la voz: los subtítulos siguen solos.',
      '🔊 Voix et sous-titres': '🔊 Voz y subtítulos',
      "Pour les élèves qui suivent seul·es un scénario. En classe, c'est vous qui commentez : laissez plutôt coupé.": 'Para el alumnado que sigue un escenario por su cuenta. En clase, usted comenta: mejor déjelo apagado.',
      'Lire les commentaires à voix haute': 'Leer los comentarios en voz alta', '▶ Essayer la voix': '▶ Probar la voz',
      '🔇 Couper la lecture': '🔇 Desactivar la lectura', '🔊 Activer la lecture des commentaires': '🔊 Activar la lectura de los comentarios',
      '🔊 Lecture activée : chaque étape est lue et sous-titrée.': '🔊 Lectura activada: cada paso se lee en voz alta y se subtitula.',
      '🔊 Lecture activée : elle démarrera avec un scénario (📚 Bibliothèque).': '🔊 Lectura activada: empezará con un escenario (📚 Biblioteca).',
      'Les autres outils edu-fpar': 'Las otras herramientas edu-fpar', '🧰 Les autres outils': '🧰 Otras herramientas',
      'Lire le commentaire à voix haute': 'Leer el comentario en voz alta', "ce navigateur n'a pas de voix": 'este navegador no tiene voces',
      'Sous-titres tapés en direct, sur la carte': 'Subtítulos escritos en directo sobre el mapa', 'Voix': 'Voz', 'en ligne': 'en línea',
      'Aucune voix dans cette langue sur cet appareil (ou pas encore chargée) : la voix par défaut sera utilisée.': 'No hay voces en este idioma en este dispositivo (o aún no se han cargado): se usará la voz por defecto.',
      'Vitesse :': 'Velocidad:', '▶ Essayer': '▶ Probar', "🔁 Relire l'étape": '🔁 Volver a leer el paso',
      "Les voix viennent du navigateur et du système : sur Edge, les voix « Natural » sont les plus naturelles (elles demandent une connexion). Pour un lien qui démarre avec la voix, cochez l'option dans ↗ Partager.": 'Las voces vienen del navegador y del sistema: en Edge, las voces «Natural» son las más naturales (necesitan conexión). Para un enlace que empiece con la voz, marque la opción en ↗ Compartir.',
      'Voici la voix de Constellation Lab.': 'Esta es la voz de Constellation Lab.',
      'Scanner pour ouvrir ce scénario': 'Escanear para abrir este escenario', "Scanner pour ouvrir l'appli": 'Escanear para abrir la app', 'scénario trop long pour un QR code': 'escenario demasiado largo para un código QR',
      "🔗 Lien de l'appli copié": '🔗 Enlace de la app copiado', '🔗 Lien du scénario copié': '🔗 Enlace del escenario copiado', '🔗 Lien de cette étape copié': '🔗 Enlace del paso copiado', 'Lien :': 'Enlace:',
      "🌌 L'appli": '🌌 La app', 'Constellation Lab, en mode libre': 'Constellation Lab, en modo libre', '🎬 Ce scénario': '🎬 Este escenario',
      '« {t} », depuis le début': '«{t}», desde el principio', '📍 Cette étape ({n})': '📍 Este paso ({n})', '📋 Copier': '📋 Copiar', '↗ Envoyer…': '↗ Enviar…',
      'Pour partager un scénario ou une étape, passez en mode 🎬 Cinéma.': 'Para compartir un escenario o un paso, pase al modo 🎬 Cine.',
      '🔊 Liens et QR code avec la voix et les sous-titres': '🔊 Enlaces y código QR con voz y subtítulos',
      "(l'élève touche « ▶ Lancer » et le scénario se lit seul)": '(el alumno pulsa «▶ Empezar» y el escenario se reproduce solo)',
      'QR code': 'Código QR',
      'Ce scénario est trop long pour un QR code : partagez son lien, ou gardez-le dans la bibliothèque et exportez-le.': 'Este escenario es demasiado largo para un código QR: comparta su enlace, o guárdelo en la biblioteca y expórtelo.',
      "✓ Affiché dans le coin de la carte (cliquer pour l'enlever)": '✓ Mostrado en la esquina del mapa (pulse para quitarlo)', '📌 Afficher dans le coin de la carte': '📌 Mostrar en la esquina del mapa',
      '💾 Exporter': '💾 Exportar', '🖼️ Image PNG': '🖼️ Imagen PNG', 'la vue actuelle en 1920 × 1200 (carte ou relief)': 'la vista actual en 1920 × 1200 (mapa o relieve)',
      '📝 Scénario de construction': '📝 Escenario de construcción', 'la carte du mode libre, rejouée étoile par étoile (.md)': 'el mapa del modo libre, reproducido estrella por estrella (.md)',
      '📝 Mes {n} étapes': '📝 Mis {n} pasos', 'les étapes photographiées, en scénario (.md)': 'los pasos fotografiados, como escenario (.md)', '🎬 Scénario du cinéma': '🎬 Escenario del cine',
      "Un scénario se rouvre avec 📂 Ouvrir ou en le déposant sur la page. C'est un fichier texte : il se lit et se modifie à la main, ou avec une IA (voir ❓).": 'Un escenario se vuelve a abrir con 📂 Abrir o soltándolo en la página. Es un archivo de texto: se lee y se modifica a mano, o con una IA (vea ❓).',
      'Une étape par titre <code>## …</code>, un commentaire en markdown, des commandes dans un bloc <code>ciel</code>. Voir ❓ pour la liste des commandes.': 'Un paso por título <code>## …</code>, un comentario en markdown, comandos en un bloque <code>ciel</code>. Vea ❓ para la lista de comandos.',
      '▶ Appliquer et rejouer': '▶ Aplicar y reproducir', 'Scénarios fournis': 'Escenarios incluidos', 'Mes scénarios': 'Mis escenarios', 'Retirer de ma bibliothèque': 'Quitar de mi biblioteca',
      "Aucun pour l'instant. En mode cinéma, « 💾 Garder dans ma bibliothèque » y range le scénario affiché (gardé dans ce navigateur).": 'Ninguno por ahora. En modo cine, «💾 Guardar en mi biblioteca» guarda aquí el escenario mostrado (en este navegador).',
      '💾 Garder le scénario actuel': '💾 Guardar el escenario actual', '✦ Scénario vide': '✦ Escenario vacío', 'Sans titre': 'Sin título',
      '« {t} » est déjà dans votre bibliothèque. Le remplacer ?': '«{t}» ya está en su biblioteca. ¿Reemplazarlo?',
      '💾 « {t} » est dans votre bibliothèque': '💾 «{t}» está en su biblioteca', 'Retirer « {t} » de votre bibliothèque ?': '¿Quitar «{t}» de su biblioteca?',
      "Décrivez votre cas, copiez la demande et collez-la dans l'IA de votre choix (Claude, ChatGPT, Le Chat…). Elle contient le format des scénarios et un exemple complet. Collez ensuite sa réponse en bas : elle se joue aussitôt.": 'Describa su caso, copie la solicitud y péguela en la IA que prefiera (Claude, ChatGPT, Le Chat…). Contiene el formato de los escenarios y un ejemplo completo. Luego pegue su respuesta abajo: se reproduce enseguida.',
      "Collez votre thème et vos contenus (cours, notes, réflexions, texte étudié, cas), copiez la demande et collez-la dans l'IA de votre choix (Claude, ChatGPT, Le Chat…). L'IA propose d'abord ses choix d'interprétation (éclat, hauteur, étoiles cachées) ; une fois validés, elle écrit le scénario. Collez ensuite sa réponse en bas : elle se joue aussitôt.": 'Pegue su tema y sus contenidos (curso, apuntes, reflexiones, texto estudiado, caso), copie la petición y péguela en la IA que prefiera (Claude, ChatGPT, Le Chat…). La IA propone primero sus elecciones de interpretación (brillo, altura, estrellas ocultas); una vez validadas, escribe el escenario. Pegue luego su respuesta abajo: se reproduce enseguida.',
      "🤖 Avec une IA": "🤖 Con una IA",
      "Votre cours, vos notes ou un texte étudié deviennent un scénario : l'IA propose ses choix, vous validez, elle écrit ; vous collez sa réponse ici.": "Su curso, sus apuntes o un texto estudiado se convierten en un escenario: la IA propone sus elecciones, usted valida, ella escribe; usted pega aquí su respuesta.",
      "Fichiers": "Archivos",
      "Ou, si votre IA ouvre les liens, donnez-lui cette phrase avec votre contenu :": "O, si su IA abre enlaces, dele esta frase con su contenido:",
      "Lis {u} et, à partir du contenu ci-joint, propose-moi d'abord tes choix d'interprétation (éclat, hauteur, étoiles cachées), puis écris un scénario Constellation Lab.": "Lee {u} y, a partir del contenido adjunto, propónme primero tus elecciones de interpretación (brillo, altura, estrellas ocultas) y luego escribe un escenario de Constellation Lab.",
      "📋 Copier la phrase": "📋 Copiar la frase",
      "🤖 Créer un scénario avec une IA": "🤖 Crear un escenario con una IA",
      "Donnez cette phrase à votre IA (Claude, ChatGPT, Le Chat…), avec votre contenu : cours, notes, réflexions, texte étudié, cas. Elle propose d'abord ses choix, vous validez, puis elle écrit le scénario. Collez sa réponse dans 📚 Bibliothèque › 🤖 : il se joue aussitôt.": "Dé esta frase a su IA (Claude, ChatGPT, Le Chat…), con su contenido: curso, apuntes, reflexiones, texto estudiado, caso. Primero propone sus elecciones, usted valida y luego escribe el escenario. Pegue su respuesta en 📚 Biblioteca › 🤖: se reproduce enseguida.",
      "Si votre IA n'ouvre pas les liens, {b} copie la demande complète.": "Si su IA no abre enlaces, {b} copia la petición completa.",
      "Doc technique :": "Documentación técnica:",
      "format des scénarios": "formato de los escenarios",
      "demande complète pour une IA": "petición completa para una IA",
      "skill Claude": "skill de Claude",
      "vérificateur": "verificador",
      "📋 Phrase copiée : collez-la dans votre IA, avec votre contenu": "📋 Frase copiada: péguela en su IA, con su contenido",
      '1. Votre thème et vos contenus': '1. Su tema y sus contenidos',
      "Ex. : Antigone de Sophocle, pour une classe de première ; je veux faire sentir le conflit entre deux lois. Ou : le passage à un nouveau logiciel dans une PME, cours de conduite du changement. Collez aussi vos notes, votre cours, un extrait…": 'Ej.: Antígona de Sófocles, para bachillerato; quiero que sientan el conflicto entre dos leyes. O: el cambio a un nuevo programa en una pyme, curso de gestión del cambio. Pegue también sus apuntes, su curso, un fragmento…',
      'Faire deviner (étoiles cachées)': 'Hacer adivinar (estrellas ocultas)', "Proposer d'abord les choix d'interprétation": 'Proponer primero las elecciones de interpretación',
      '1. Votre négociation': '1. Su negociación',
      "Ex. : renouvellement d'un contrat de maintenance entre une PME et un hôpital. Côté hôpital, l'acheteuse négocie, mais la direction financière et les infirmières pèsent. Je veux faire découvrir qui bloque vraiment.": 'Ej.: renovación de un contrato de mantenimiento entre una pyme y un hospital. Del lado del hospital, la compradora negocia, pero la dirección financiera y las enfermeras pesan. Quiero que la clase descubra quién bloquea de verdad.',
      'Étapes :': 'Pasos:', 'Faire deviner (noms cachés, relief)': 'Hacer adivinar (nombres ocultos, relieve)', 'Texte pour la voix': 'Texto para la voz',
      "📋 Copier la demande pour l'IA": '📋 Copiar la solicitud para la IA', "2. La réponse de l'IA": '2. La respuesta de la IA',
      "Collez ici le scénario (ou toute la réponse de l'IA : le scénario est retrouvé dedans).": 'Pegue aquí el escenario (o toda la respuesta de la IA: el escenario se encuentra dentro).',
      '▶ Jouer le scénario': '▶ Reproducir el escenario',
      "Ensuite : 📝 Modifier le scénario pour retoucher, 💾 Garder dans ma bibliothèque, ↗ Partager pour l'envoyer aux élèves. Si l'IA s'est trompée sur une ligne, le panneau l'indique : demandez-lui de corriger.": 'Después: 📝 Editar el escenario para retocarlo, 💾 Guardar en mi biblioteca, ↗ Compartir para enviarlo al alumnado. Si la IA se equivocó en una línea, el panel lo indica: pídale que la corrija.',
      '📋 Demande copiée : collez-la dans votre IA': '📋 Solicitud copiada: péguela en su IA',
      'Copiez le texte sélectionné (Ctrl+C), puis effacez-le avant de coller la réponse.': 'Copie el texto seleccionado (Ctrl+C) y bórrelo antes de pegar la respuesta.',
      "Collez d'abord la réponse de l'IA.": 'Pegue primero la respuesta de la IA.',
      '⚠ Ce lien ne contient pas un scénario lisible.': '⚠ Este enlace no contiene un escenario legible.',
      'Pas encore de scénario dans cette langue.': 'Todavía no hay escenarios en este idioma.'
    }
  };

  const fill = (s, v) => String(s).replace(/\{(\w+)\}/g, (m, k) => v && v[k] != null ? v[k] : m);
  const T = (s, v) => fill(lang !== 'fr' && D[lang] && D[lang][s] != null ? D[lang][s] : s, v);

  /* Aide complète, par langue (le français est dans app.js). */
  const HELP = {
    en: `<h2>❓ Constellation Lab</h2>
      <p>A star map to show <strong>who matters</strong> in a situation (negotiation, organisation, market, play…): each actor is a star, its <strong>brightness</strong> shows its power, and the lines show <strong>relationships</strong> (solid), <strong>influences</strong> (dotted with an arrow) and <strong>tensions</strong> (red dotted). In <strong>3D</strong>, the map reveals a third dimension: the height of each star carries one more piece of information (by default, interest in closing the deal).</p>
      <h3>✏️ Free mode</h3>
      <ul><li><strong>✦</strong> or double-click: place a star; <strong>↖</strong>: select and move; settings in the right-hand panel.</li>
      <li><strong>Connect</strong>: choose the type of link, click one star then another.</li>
      <li><strong>☄</strong>: a comet (new entrant); <strong>𝑇</strong>: a text (constellation name).</li>
      <li><strong>🧊 3D</strong>: drag to rotate, scroll to zoom, drag a star to raise or lower it; <strong>⟳</strong>: continuous rotation.</li>
      <li><strong>📸 Add the current map as a step</strong>: each snapshot becomes a step in cinema mode.</li></ul>
      <h3>🎬 Cinema mode</h3>
      <p>The map builds up step by step: stars appear and light up, links are drawn. <kbd>→</kbd> or <kbd>Space</kbd>: next · <kbd>←</kbd>: previous · <kbd>F</kbd>: full screen · <kbd>V</kbd>: map or 3D · <kbd>R</kbd>: rotation · <kbd>N</kbd> or 👁: reveal hidden names · <kbd>H</kbd> or ☰ (corner of the map): hide or show the whole interface · 🔊: voice and typed subtitles (<code>voix</code> block in a scenario) · ↗ Share: links to the app, the scenario and the step, QR codes · <kbd>Q</kbd>: QR code in the corner of the map.</p>
      <p>Each step has its own link (address bar, or 🔗 in the panel): <code>?scenario=sources-cachees&amp;lang=en&amp;etape=4</code>.</p>
      <h3>Make them guess</h3>
      <p>A name can be <strong>hidden</strong> (“Hidden name” box in free mode, or <code>masque</code> in a scenario): the star shines, but the class has to work out who it is. A later step reveals it with <code>montre ID</code>. Two stars can sit at the same point of the map at different heights: seen from above they merge; in 3D they separate. Example: “The hidden sources”, in 📚 Library.</p>
      {{IA}}
      <p class="mute">Everything stays in this browser: nothing is sent anywhere.</p>`,
    es: `<h2>❓ Constellation Lab</h2>
      <p>Un mapa estelar para mostrar <strong>quién cuenta</strong> en una situación (negociación, organización, mercado, obra de teatro…): cada actor es una estrella, su <strong>brillo</strong> indica su poder y las líneas muestran las <strong>relaciones</strong> (continuas), las <strong>influencias</strong> (punteadas con flecha) y las <strong>tensiones</strong> (punteadas rojas). En <strong>relieve</strong>, el mapa revela una tercera dimensión: la altura de cada estrella aporta otra información (por defecto, el interés en cerrar el acuerdo).</p>
      <h3>✏️ Modo libre</h3>
      <ul><li><strong>✦</strong> o doble clic: colocar una estrella; <strong>↖</strong>: seleccionar y mover; ajustes en el panel de la derecha.</li>
      <li><strong>Conectar</strong>: elegir el tipo de enlace, pulsar una estrella y luego otra.</li>
      <li><strong>☄</strong>: un cometa (nuevo actor); <strong>𝑇</strong>: un texto (nombre de constelación).</li>
      <li><strong>🧊 Relieve</strong>: arrastrar para girar, rueda para ampliar, arrastrar una estrella para subirla o bajarla; <strong>⟳</strong>: rotación continua.</li>
      <li><strong>📸 Añadir el estado actual como paso</strong>: cada foto se convierte en un paso del modo cine.</li></ul>
      <h3>🎬 Modo cine</h3>
      <p>El mapa se construye paso a paso: las estrellas aparecen y se encienden, los enlaces se trazan. <kbd>→</kbd> o <kbd>Espacio</kbd>: siguiente · <kbd>←</kbd>: anterior · <kbd>F</kbd>: pantalla completa · <kbd>V</kbd>: mapa o relieve · <kbd>R</kbd>: rotación · <kbd>N</kbd> o 👁: revelar los nombres ocultos · <kbd>H</kbd> o ☰ (esquina del mapa): ocultar o mostrar toda la interfaz · 🔊: voz y subtítulos escritos (bloque <code>voix</code> en un escenario) · ↗ Compartir: enlaces a la app, al escenario y al paso, códigos QR · <kbd>Q</kbd>: código QR en la esquina del mapa.</p>
      <p>Cada paso tiene su enlace (barra de direcciones, o 🔗 en el panel): <code>?scenario=sources-cachees&amp;lang=es&amp;etape=4</code>.</p>
      <h3>Hacer adivinar</h3>
      <p>Un nombre puede estar <strong>oculto</strong> (casilla «Nombre oculto» en modo libre, o <code>masque</code> en un escenario): la estrella brilla, pero la clase tiene que descubrir quién es. Un paso posterior lo revela con <code>montre ID</code>. Dos estrellas pueden ocupar el mismo punto del mapa a alturas distintas: vistas desde arriba se confunden; en relieve se separan. Ejemplo: «Las fuentes ocultas», en 📚 Biblioteca.</p>
      {{IA}}
      <p class="mute">Todo se queda en este navegador: no se envía nada a ningún sitio.</p>`
  };

  /* Textes et attributs fixes de la page. */
  function translatePage() {
    document.documentElement.lang = lang;
    document.title = T(document.title);
    if (lang === 'fr') return;
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    for (let n; (n = w.nextNode());) { const t = n.nodeValue.trim(); if (t && D[lang][t]) n.nodeValue = n.nodeValue.replace(t, D[lang][t]); }
    document.querySelectorAll('[title],[aria-label],[placeholder]').forEach(el => ['title', 'aria-label', 'placeholder'].forEach(a => { const v = el.getAttribute(a); if (v && D[lang][v]) el.setAttribute(a, D[lang][v]); }));
  }
  function setLang(l) {
    try { localStorage.setItem(KEY, l); } catch (e) { }
    const u = new URL(location.href); u.searchParams.set('lang', l); location.href = u.toString();
  }

  G.I18N = { lang, LANGS, T, HELP, D, translatePage, setLang };
  if (G.Scen) G.Scen.T = T;
})(window);
