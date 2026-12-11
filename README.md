# Constellation Lab : la carte du ciel des parties prenantes

Un outil pour dessiner, devant une classe, **qui compte dans une négociation**. Chaque partie prenante est une étoile :

- son **éclat** dit son pouvoir de décision ;
- les traits disent les **relations** (trait plein), les **influences** (pointillé fléché) et les **tensions** (pointillé rouge) ;
- une **comète** représente un nouvel entrant.

Le bouton **🧊 Relief** bascule la carte en 3D : on découvre que les étoiles n'étaient pas sur le même plan. Leur **hauteur** porte une troisième information, par défaut l'*intérêt à conclure*. On peut faire pivoter la carte ou la laisser tourner.

Le visuel reprend la planche 20 « Carte du ciel » de la galerie des styles de Nego Manga.

Statut : **prototype, en français seulement.**

## Lancer

Ouvrir `index.html` dans un navigateur : en double-cliquant, ou servi par UwAmp (`http://localhost/edu-fpar/constellation-lab/`). Il n'y a aucune dépendance, aucune installation, et rien n'est envoyé nulle part. La carte est gardée dans le navigateur.

En ligne : https://labs.fxparlant.net/constellation-lab/

## Voix et sous-titres

Pour l'élève qui suit seul·e un scénario. En classe, c'est l'enseignant·e qui commente : par défaut, la voix est coupée.

- **🔊** (dans le lecteur du cinéma) : lire le commentaire à voix haute, sous-titres tapés en direct sur la carte, choix de la voix parmi celles du navigateur, vitesse, « Essayer ». Le choix est gardé dans le navigateur.
- Les sous-titres peuvent servir seuls, sans voix : le texte s'écrit à vitesse de lecture.
- En **lecture continue**, une étape dure le temps de sa voix (et de sa bascule), puis une courte pause.
- **Lien avec la voix** : `&voix=1` (case à cocher dans ↗ Partager). Les navigateurs ne parlent qu'après un geste : la page s'ouvre sur un bouton « ▶ Lancer », puis le scénario se lit seul.
- Les voix dépendent de l'appareil. Sur Edge, les voix « Natural » sont les plus naturelles (elles demandent une connexion). Rien n'est envoyé par l'appli.

Le texte lu se place dans un bloc `voix` de l'étape :

````markdown
## 4. Côté vente : sa direction
La lumière ne venait pas de la personne qui vend… (commentaire affiché dans le panneau)

```voix
La lumière ne venait pas de la personne qui vend. Elle venait de sa direction, en coulisses.
```
````

Sans bloc `voix`, c'est le commentaire qui est lu, sans ses lignes en italique (les consignes à l'enseignant·e, comme « Laissez chercher. »). Le bloc `voix` sert aussi à écrire pour l'oreille : la synthèse vocale lit mal l'écriture inclusive (« vendeur·euse »).

## Ne garder que la carte

Le petit **☰** discret, en haut à droite de la carte (ou la touche **H**), masque toute l'interface : barre, panneau, outils, lecteur. Il ne reste que le ciel, et le QR code s'il est affiché. Les touches continuent de marcher (→ ← pour les étapes, V, R, N). Un nouveau clic sur ☰, H ou Échap réaffiche tout.

## Liens et QR code

Chaque scénario et chaque étape du mode cinéma ont leur lien ; la barre d'adresse le suit au fil des étapes.

- **Scénario fourni** : `?scenario=sources-cachees&lang=fr&etape=4`. L'identifiant (`qui-decide`, `sources-cachees`) est le même dans toutes les langues.
- **Scénario personnel** : `?lang=fr&etape=4#scenario=…`. Le texte du scénario est compressé dans le lien lui-même, rien n'est envoyé à un serveur.
- **Langue** : `lang=fr`, `en` ou `es` : langue de l'interface et du scénario. Un scénario pas encore traduit s'ouvre en français.
- **↗ Partager** (barre du haut, et panneau du cinéma) ouvre un menu :
  - les liens de **l'appli**, du **scénario** en cours (depuis le début) et de **l'étape** affichée, chacun avec « 📋 Copier » et, sur téléphone, « ↗ Envoyer… » (la feuille de partage du système) ;
  - le **QR code** de l'appli ou du scénario, en grand, et « 📌 Afficher dans le coin de la carte ».
- **Q** affiche ou masque le QR code dans le coin de la carte ; un clic l'agrandit. Si le scénario est trop long pour un QR code, il mène à l'appli.
- **🔗 Copier le lien de cette étape** (panneau du cinéma) reste en raccourci.

## À l'ouverture

À la première visite, l'appli s'ouvre en **mode cinéma** sur la démo « Les sources cachées ». Ensuite, elle reprend là où on l'a laissée. Sous les étapes, « Créer le vôtre » propose :

- **✏️ Dessiner ma carte** : le mode libre ;
- **🤖 Écrire un scénario avec une IA** : on colle son thème et ses contenus (cours, notes, réflexions, texte étudié, cas), dans n'importe quelle discipline ; on copie une demande toute prête (le format complet et un exemple) dans Claude, ChatGPT, Le Chat… L'IA propose d'abord ses choix d'interprétation (ce que dit l'éclat, deux ou trois sens possibles pour la hauteur, les étoiles cachées, une ou plusieurs) et attend qu'on les valide ; puis on colle sa réponse : le scénario est retrouvé dans le texte de l'IA et se joue aussitôt ;
- **📋 Coller un scénario** ou **📂 Ouvrir un fichier .md**.


## Pour les IA : instructions, skill et vérificateur

- **Dans l'appli** : 📚 Bibliothèque commence par « 🤖 Avec une IA » ; l'aide (?) donne la phrase courte à copier dans son IA (« Lis …/docs/instructions-ia.fr.md et, à partir du contenu ci-joint… »), avec les liens vers la doc technique.
- **Format des scénarios** (doc technique) : [docs/format-scenario.fr.md](docs/format-scenario.fr.md) · [en](docs/format-scenario.en.md) · [es](docs/format-scenario.es.md).
- **Instructions pour une IA** : [docs/instructions-ia.fr.md](docs/instructions-ia.fr.md) · [en](docs/instructions-ia.en.md) · [es](docs/instructions-ia.es.md), en ligne sous `https://labs.fxparlant.net/constellation-lab/docs/`. Il suffit de dire à son IA : « Lis ce fichier et aide-moi à faire un scénario Constellation Lab à partir de mon cours. » [llms.txt](llms.txt) les signale aux IA qui parcourent le site.
- **Skill Claude** : [skill/constellation-lab-scenario/SKILL.md](skill/constellation-lab-scenario/SKILL.md) (paquet `skill/constellation-lab-scenario.skill` à importer dans Claude).
- **Vérificateur** : `node outils/verifier.mjs mon-scenario.md` lit le fichier (ou la réponse entière de l'IA) avec le vrai moteur de l'appli et signale les lignes non comprises, les étoiles inconnues ou hors de la carte, les noms masqués jamais révélés, les hauteurs sans axe ni relief, le markdown dans les blocs voix.
- Ces documents sont générés depuis la demande de l'appli (`js/scenario.js`, `S.aiPrompt`) : après l'avoir modifiée, relancer `node docs/construire-docs.mjs`.
## Deux modes

- **✏️ Libre** : placer les étoiles (outil ✦ ou double-clic), les déplacer, les relier, régler leur éclat, leur hauteur et leur couleur. En relief, faire glisser une étoile la monte ou la descend. ↶ ↷ annulent ou rétablissent.
- **🎬 Cinéma** : la carte se construit étape par étape, comme le mode cinéma de Capital Lab. Les étoiles apparaissent et s'allument, les liens se tracent, et un commentaire accompagne chaque étape. Touches : <kbd>→</kbd> pour avancer, <kbd>←</kbd> pour revenir, <kbd>F</kbd> pour le plein écran.

Il y a trois façons d'obtenir un scénario :

1. **📸 Ajouter l'état actuel comme étape**, en mode libre : chaque photo de la carte devient une étape.
2. **🎬 Rejouer la construction** : une étape par étoile, dans l'ordre où elles ont été placées, puis le relief.
3. **Écrire ou modifier le scénario à la main** (📝) : c'est un fichier markdown, que l'on peut aussi faire écrire par une IA.

## Langues

L'interface existe en **français, anglais et espagnol** (FR · EN · ES en haut à droite). La langue vient du lien (`?lang=`), sinon du dernier choix, sinon de la langue du navigateur. La demande pour l'IA est écrite dans la langue de l'interface ; les mots-clés des commandes (`etoile`, `relation`…) restent en français dans toutes les langues.

## La bibliothèque

**📚 Bibliothèque** regroupe, avec un onglet par langue (ouvert sur celle de l'interface) :

- les **scénarios fournis** :
  - **Les sources cachées** (ouvert par défaut) : vu du dessus, vendeur·euse et acheteur·euse semblent rayonner. La carte bascule lentement, et l'on découvre sous chaque étoile la vraie source de la lumière : la direction côté vente, la personne qui décide côté achat. Leurs noms ne s'affichent qu'aux étapes suivantes, une fois que la classe a cherché. En français, anglais et espagnol.
  - **Qui décide vraiment ?** : la vente d'un logiciel, avec le relief à la fin (en français).
  - Huit scénarios au-delà de la négociation commerciale, en français, anglais et espagnol. Chaque étape finit par une *question pour la salle* (affichée dans le panneau, jamais lue par la voix) qui amène l'étape suivante :
    - **Qui freine vraiment ?** (conduite du changement, management, GRH) : une PME change de logiciel de gestion. Hauteur : adhésion au changement. Sous l'équipe comptable se cache la vraie leader d'opinion.
    - **Qui décide, qui subit ?** (aménagement, EMC, géographie) : un parc éolien. Hauteur : exposition aux effets du projet. Ceux qui décident sont en bas, ceux qui vivront avec en haut ; sous les éleveurs, le propriétaire du terrain.
    - **Les petites étoiles** (COP climat, HGGSP, relations internationales) : hauteur : vulnérabilité. Les petits États insulaires brillent à peine mais dominent en relief ; sous le grand pays pétrolier, les lobbys des énergies fossiles ; une coalition fait monter les petites étoiles.
    - **Qui tient vraiment la start-up ?** (levée de fonds, finance, entrepreneuriat) : éclat = part du capital, hauteur = contrôle réel (pacte d'actionnaires). Un business angel à 2 % a un droit de veto.
    - **Antigone : deux lois** (lettres, philosophie) : hauteur : fidélité aux lois divines ou à la loi de la cité. Créon brille, Antigone domine en relief ; le peuple de Thèbes parle par la bouche d'Hémon.
    - Trois tragédies de Shakespeare, à côté d'Antigone :
      - **Macbeth : la couronne et l'abîme** : hauteur : légitimité et loyauté. Macbeth gagne en éclat et descend à chaque crime ; sous lui, Lady Macbeth ; deux comètes, les sorcières et la forêt de Birnam.
      - **Le Roi Lear : qui aime vraiment ?** : hauteur : fidélité sincère. Le pouvoir passe du roi à ses filles ; Cordélia, déshéritée, est tout en haut ; Kent revient déguisé sous un serviteur.
      - **Jules César : qui mène le complot ?** : hauteur : fidélité à la République. Brutus semble mener les conjurés ; sous lui, Cassius ; le discours de Marc Antoine retourne la foule.
- **vos scénarios** : « 💾 Garder dans ma bibliothèque », en mode cinéma. Ils restent dans ce navigateur ; pour les transmettre, exportez-les en `.md`.

## Faire deviner

- **Masquer un nom** : en mode libre, cochez « Nom masqué » sur l'étoile ; dans un scénario, écrivez `masque`. L'étoile brille, mais son nom n'apparaît pas. En mode libre, il reste visible en estompé pour l'enseignant.
- **Révéler un nom** : une étape suivante le dévoile avec `montre ID`, en fondu. À tout moment, la touche **N** (ou 👁) révèle ou masque tous les noms cachés.
- **Superposer deux étoiles** : il suffit de leur donner la même position et des hauteurs différentes. Vues du dessus, elles se confondent ; en relief, elles se séparent. En mode libre, un second clic sur le même point sélectionne l'étoile du dessous.
- **Bascule lente** : `vue relief lente 8` fait basculer la carte en 8 secondes.

## Format d'un scénario

````markdown
# Qui décide vraiment ?
> Une phrase de description.

## 1. Côté vente
Commentaire de l'étape, en **markdown**.

```ciel
etoile V "Vendeur·euse" 26 55 eclat 4 hauteur 55
etoile VD "Sa direction" 31 33 eclat 5 couleur bleu gauche
relation V VD
influence VD -> DG force 2
tension V A
texte "Constellation du Vendeur" 17 78
comete NV "le nouvel entrant" 49 20 angle -28
focus V
```
````

- **Positions** : en % de la carte (x de gauche à droite, y de haut en bas).
- **Éclat** : de 1 à 7.
- **Hauteur** : de −100 à 100.
- **Couleurs** : `or`, `bleu` ou `rouge`.

Autres commandes : `masque ID` et `montre ID` (ou `tout`), `noms masques` et `noms visibles`, `vue relief lente 8`, `eclat ID n`, `hauteur ID n`, `deplace ID x y`, `coupe A B`, `retire ID`, `titre …`, `sous-titre …`, `axe …` (ce que signifie la hauteur), `vue relief` ou `vue carte`, `rotation oui` ou `non`.

Les étapes s'additionnent : chaque étape repart de la carte laissée par la précédente. `focus` ne vaut que pour son étape.

## Fichiers

```
index.html · style.css
vendor/qrcode.js QR codes (Kazuhiko Arase, licence MIT)
js/i18n.js       la traduction de l'interface (FR, EN, ES) et l'aide en anglais et en espagnol
js/scenario.js   le modèle : commandes, lecture et écriture des scénarios (sans DOM, testable dans Node)
js/bibliotheque.js  les scénarios de scenarios/, ajoutés à la bibliothèque (généré, ne pas modifier)
scenarios/<id>.<langue>.md   les scénarios de la bibliothèque, un fichier par langue (fr, en, es)
scenarios/construire.mjs     vérifie les scénarios et régénère js/bibliotheque.js : node scenarios/construire.mjs
js/sky.js        le rendu Canvas 2D, avec une 3D faite main (caméra en orbite, perspective)
js/app.js        l'interface : outils, panneau, cinéma, export PNG et .md
```

## Licence

© 2026 François Parlant : [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.fr) (Attribution, Pas d'Utilisation Commerciale, Partage dans les Mêmes Conditions). L'usage en classe et en formation est libre, en citant l'auteur ; vos adaptations, y compris vos scénarios tirés de ceux fournis, se partagent sous la même licence. `vendor/qrcode.js` reste sous licence MIT. Voir [LICENSE](LICENSE).

**Usage commercial** (organisme de formation, éditeur, marque blanche, scénarios sur mesure) : une licence commerciale est possible sur accord. [Me contacter](https://edu-fpar.github.io/about.html).

Crédit suggéré : « Constellation Lab » par François Parlant, https://github.com/edu-fpar/constellation-lab, CC BY-NC-SA 4.0.
