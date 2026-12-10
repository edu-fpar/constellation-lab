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

## Ne garder que la carte

Le petit **☰** discret, en haut à droite de la carte (ou la touche **H**), masque toute l'interface : barre, panneau, outils, lecteur. Il ne reste que le ciel, et le QR code s'il est affiché. Les touches continuent de marcher (→ ← pour les étapes, V, R, N). Un nouveau clic sur ☰, H ou Échap réaffiche tout.

## Liens et QR code

Chaque scénario et chaque étape du mode cinéma ont leur lien ; la barre d'adresse le suit au fil des étapes.

- **Scénario fourni** : `?scenario=sources-cachees&lang=fr&etape=4`. L'identifiant (`qui-decide`, `sources-cachees`) est le même dans toutes les langues.
- **Scénario personnel** : `?lang=fr&etape=4#scenario=…`. Le texte du scénario est compressé dans le lien lui-même, rien n'est envoyé à un serveur.
- **Langue** : `lang=fr`, `en` ou `es`. L'interface et les scénarios n'existent qu'en français pour l'instant : un lien `en` ou `es` ouvre la version française, avec un message. Une traduction de scénario s'ajoutera dans `langs` de `Scen.EXAMPLES`, sans changer les liens.
- **↗ Partager** (barre du haut, et panneau du cinéma) ouvre un menu :
  - les liens de **l'appli**, du **scénario** en cours (depuis le début) et de **l'étape** affichée, chacun avec « 📋 Copier » et, sur téléphone, « ↗ Envoyer… » (la feuille de partage du système) ;
  - le **QR code** de l'appli ou du scénario, en grand, et « 📌 Afficher dans le coin de la carte ».
- **Q** affiche ou masque le QR code dans le coin de la carte ; un clic l'agrandit. Si le scénario est trop long pour un QR code, il mène à l'appli.
- **🔗 Copier le lien de cette étape** (panneau du cinéma) reste en raccourci.

## Deux modes

- **✏️ Libre** : placer les étoiles (outil ✦ ou double-clic), les déplacer, les relier, régler leur éclat, leur hauteur et leur couleur. En relief, faire glisser une étoile la monte ou la descend. ↶ ↷ annulent ou rétablissent.
- **🎬 Cinéma** : la carte se construit étape par étape, comme le mode cinéma de Capital Lab. Les étoiles apparaissent et s'allument, les liens se tracent, et un commentaire accompagne chaque étape. Touches : <kbd>→</kbd> pour avancer, <kbd>←</kbd> pour revenir, <kbd>F</kbd> pour le plein écran.

Il y a trois façons d'obtenir un scénario :

1. **📸 Ajouter l'état actuel comme étape**, en mode libre : chaque photo de la carte devient une étape.
2. **🎬 Rejouer la construction** : une étape par étoile, dans l'ordre où elles ont été placées, puis le relief.
3. **Écrire ou modifier le scénario à la main** (📝) : c'est un fichier markdown, que l'on peut aussi faire écrire par une IA.

## La bibliothèque

**📚 Bibliothèque** regroupe :

- les **scénarios fournis** :
  - **Qui décide vraiment ?** : la vente d'un logiciel, avec le relief à la fin.
  - **Les sources cachées** : vu du dessus, vendeur·euse et acheteur·euse semblent rayonner. La carte bascule lentement, et l'on découvre sous chaque étoile la vraie source de la lumière : la direction côté vente, la personne qui décide côté achat. Leurs noms ne s'affichent qu'aux étapes suivantes, une fois que la classe a cherché.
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
js/scenario.js   le modèle : commandes, lecture et écriture des scénarios (sans DOM, testable dans Node)
js/sky.js        le rendu Canvas 2D, avec une 3D faite main (caméra en orbite, perspective)
js/app.js        l'interface : outils, panneau, cinéma, export PNG et .md
```

Auteur : François Parlant.
