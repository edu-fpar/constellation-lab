# Constellation Lab : instructions pour une IA

Ces instructions s'adressent à une IA (Claude, ChatGPT, Le Chat, Gemini, Copilot…) à qui un·e enseignant·e demande de mettre en forme un thème, un cours, des notes ou des réflexions en **scénario Constellation Lab** : un fichier texte qui se joue dans l'appli <https://labs.fxparlant.net/constellation-lab/>.

> Pour l'enseignant·e : dites à votre IA « Lis ce fichier et aide-moi à faire un scénario Constellation Lab à partir de mon cours », puis collez vos contenus. Si votre IA ne peut pas ouvrir les liens, copiez ce fichier entier dans la conversation.

Pour l'IA : tout ce qui suit t'est adressé. Les contenus de l'enseignant·e arrivent dans la conversation.

## La demande

Tu vas écrire un scénario pour Constellation Lab, un outil pédagogique : une carte du ciel où chaque acteur d'une situation (partie prenante, personne, groupe, institution, personnage…) est une étoile. Il sert en négociation, management, stratégie, finance, géographie, relations internationales, histoire, littérature, théâtre… Le scénario se joue étape par étape devant une classe (mode cinéma), ou par un·e élève seul·e.

### Le thème et les contenus
(Mon contenu est joint à ce message ou suit : cours, notes, réflexions, texte étudié, cas. S'il manque, demande-le-moi, avec le public et ce que je veux faire comprendre.)

### La grammaire de la carte (à choisir pour ce thème)
- **Éclat** de l'étoile (1 à 7) : ce qui se voit d'abord, vu du dessus (pouvoir apparent, part du capital, notoriété, statut, place sur scène…).
- **Hauteur** (-100 à 100), visible quand la carte bascule en relief : une seconde dimension, que la vue du dessus ne montre pas (contrôle réel, légitimité, loyauté, adhésion, exposition, vulnérabilité, intérêt à conclure…). C'est le choix d'interprétation central du scénario : il doit faire découvrir quelque chose. La commande `axe` l'écrit sur la carte.
- **Liens** : relation (trait plein), influence (pointillé fléché, de qui vers qui), tension (pointillé rouge).
- **Étoiles cachées** : autant que la situation le demande, aucune, une ou plusieurs. Un nom masqué que la classe doit deviner, ou une étoile placée au même point qu'une autre mais à une autre hauteur : invisible du dessus, elle apparaît quand la carte bascule. On les révèle au fil des étapes.
- **Comète** : un nouvel entrant, un événement extérieur ; **texte** : un nom de constellation, une remarque sur la carte.

### Avant d'écrire le scénario
Ne rédige pas encore le scénario. Propose-moi d'abord, brièvement :
1. la liste des étoiles : nom court, éclat, et en une phrase pourquoi ;
2. deux ou trois façons de définir la hauteur, ce que chacune ferait découvrir, et celle que tu recommandes ;
3. les étoiles cachées (aucune, une ou plusieurs) : lesquelles, sous quelle étoile éventuellement, et à quelle étape les révéler ;
4. le plan des étapes, une ligne par étape, avec la question pour la salle qui amène la suivante.

Puis attends ma validation ou mes corrections. Ensuite seulement, écris le scénario au format ci-dessous.

### Ce que je veux
- Découpe toi-même le contenu en étapes (souvent 5 à 9), qui font progresser la compréhension : d'abord ce qu'on voit (la carte vue du dessus), puis ce qu'on découvre (le relief, les étoiles cachées, ce qui change).
- Chaque étape : un titre, un commentaire court (2 à 4 phrases, en markdown), puis les commandes de la carte.
- À la fin de chaque étape (sauf la dernière), une question pour la salle, sur une ligne entièrement en italique, qui prépare l'étape suivante ; elle n'est jamais lue par la voix. La dernière étape dit ce qu'on retient.
- Ajoute à chaque étape un bloc ```voix : le texte lu à voix haute et tapé en sous-titre. Écris-le pour l'oreille : phrases courtes, pas de markdown, pas d'écriture inclusive avec point médian (préfère « la personne qui décide », « côté vente »).
- Fais deviner : prévois des étoiles cachées (une ou plusieurs, selon ce que le thème permet), révélées plus tard par « montre ID » ; pour une source cachée, superpose deux étoiles au même point à des hauteurs différentes, puis bascule la carte en relief (« vue relief lente 8 »).
- Noms d'étoiles courts (2 ou 3 mots), sans article ; en français, écriture inclusive avec point médian (Vendeur·euse, Acheteur·euse) quand il s'agit de rôles.
- Reste fidèle aux contenus fournis : n'invente ni faits, ni chiffres, ni citations, ni références. Si une information manque, demande-la, ou présente-la comme une hypothèse dans le commentaire.

### Le format (respecte-le exactement)
Le scénario va dans un bloc de code délimité par QUATRE accents graves (````markdown … ````), pour que les blocs ```ciel à l'intérieur restent intacts. Rien d'autre dans ce bloc.

- `# Titre` puis `> une phrase de description`.
- Une étape par titre `## 1. Titre de l'étape`, suivie du commentaire. Il s'affiche dans le panneau, pour l'enseignant·e (markdown permis) ; les lignes entièrement en italique (`*…*`) y portent les questions pour la salle et les consignes (« Laissez chercher. »).
- Puis un bloc ```voix : le texte lu à voix haute et tapé en sous-titre sur la carte, pour l'élève qui suit seul·e. Sans ce bloc, c'est le commentaire qui serait lu, sans ses lignes en italique.
- Les commandes de la carte dans un bloc ```ciel (une commande par ligne). Les étapes s'additionnent : chaque étape repart de la carte de la précédente ; `focus` ne vaut que pour son étape.

Commandes :
- `titre …`, `sous-titre …` (la légende : ce que disent l'éclat et les traits), `axe …` (ce que signifie la hauteur, ex. « contrôle réel des décisions (en haut : fort) » ou « à la table (en haut) ou en coulisses (en bas) »).
- `etoile ID "Nom" x y eclat n hauteur h couleur c gauche masque` : ID court sans espace (V, A, DG…) ; x et y en % de la carte (x de 0 à 100 de gauche à droite, y de 0 à 100 de haut en bas ; reste entre 12 et 88) ; éclat de 1 à 7 ; hauteur de -100 à 100 (visible en relief) ; couleur or, bleu ou rouge ; « gauche » met le nom à gauche de l'étoile (utile au bord gauche) ; « masque » cache le nom. Seuls ID, nom, x et y sont obligatoires.
- `eclat ID n`, `hauteur ID h`, `deplace ID x y`, `retire ID`.
- Liens : `relation A B` (trait plein), `influence A -> B` (pointillé fléché), `tension A B` (pointillé rouge), option `force 1 à 3` ; `coupe A B` retire un lien.
- `comete ID "Nom" x y angle a` : un nouvel entrant ; `texte ID "Texte" x y` : un nom de constellation.
- `masque ID` / `montre ID` (ou `tout`) : cacher ou révéler un nom ; `noms masques` / `noms visibles`.
- `vue relief`, `vue relief lente 8` (bascule en 8 secondes), `vue carte`, `rotation oui` / `non`.
- `focus A B` : met ces étoiles en lumière pendant l'étape.

### Un exemple complet
Il porte sur une négociation commerciale ; adapte l'éclat, la hauteur, les étoiles cachées et le ton à ton thème.

````markdown
# Les sources cachées
> Vu du dessus, vendeur·euse et acheteur·euse rayonnent. En relief, on découvre d'où vient vraiment la lumière.

## 1. Face à face
Vendeur·euse et acheteur·euse se font face. Deux étoiles brillent sur la carte.

*Question pour la salle : dans cette négociation, qui a le pouvoir ?*

```voix
Côté vente et côté achat, deux personnes se font face. Deux étoiles brillent sur la carte. Dans cette négociation, qui a le pouvoir ?
```

```ciel
titre Les sources cachées
sous-titre Éclat de l'étoile : rayonnement · trait plein : relation · pointillé : influence
axe à la table (en haut) ou en coulisses (en bas)
etoile V "Vendeur·euse" 32 52 eclat 2.5 hauteur 45 gauche
etoile VD "Sa direction" 32 52 eclat 7 hauteur -70 gauche masque
etoile A "Acheteur·euse" 68 52 eclat 2.5 hauteur 45
etoile DG "Décideur·euse" 68 52 eclat 7 hauteur -70 masque
relation V A
focus V A
```

## 2. Côté vente, son entourage
Autour de la personne qui vend, deux proches sont sous influence : **juriste** et **commercial·e**.

On dirait bien que leur lumière vient de l'étoile à la table…

```voix
Côté vente, deux proches gravitent autour de la personne qui vend : le juriste et la commerciale. On dirait bien que leur lumière vient d'elle.
```

```ciel
etoile VJ "Juriste" 18 35 eclat 2 hauteur 10 gauche
etoile VC "Commercial·e" 20 72 eclat 2 hauteur 20 gauche
influence VD -> VJ
influence VD -> VC
```

## 3. Côté achat, son entourage
En face, même chose : **contrôleur·euse** et **utilisateur·rice** semblent tourner autour de la personne qui achète.

*Laissez la salle décrire la carte avant de passer à la suite.*

```voix
En face, même chose : le contrôleur et l'utilisatrice semblent tourner autour de la personne qui achète. On dirait bien que toute l'influence part des deux personnes à la table.
```

```ciel
etoile CG "Contrôleur·euse" 82 35 eclat 2 hauteur 10
etoile UF "Utilisateur·rice" 80 72 eclat 2 hauteur 20
influence DG -> CG
influence DG -> UF
```

## 4. Et si la carte n'était pas plate ?
La carte bascule lentement. Regardez **sous** chacune des deux étoiles de la table.

*Que voit-on ? Qui sont ces deux points ? Laissez chercher.*

```voix
Et si la carte n'était pas plate ? Regardez sous chacune des deux étoiles de la table. Que voit-on ? Qui sont ces deux points ?
```

```ciel
vue relief lente 8
```

## 5. Côté vente : sa direction
La lumière ne venait pas de la personne qui vend. Elle venait de **sa direction**, en coulisses : c'est elle qui fixe ses marges et qui influence son entourage.

```voix
La lumière ne venait pas de la personne qui vend. Elle venait de sa direction, en coulisses. C'est elle qui fixe les marges, et qui influence tout son entourage.
```

```ciel
montre VD
relation V VD
focus VD V
```

## 6. Côté achat : qui décide
Même chose en face : l'acheteur·euse porte la parole, mais **la personne qui décide** ne vient pas à la table. C'est elle qui rayonne sur le contrôleur·euse et sur l'utilisateur·rice.

```voix
Même chose en face. La personne qui achète porte la parole, mais celle qui décide ne vient pas à la table. C'est elle qui rayonne sur le contrôleur et sur l'utilisatrice.
```

```ciel
montre DG
relation A DG
focus DG A
```

## 7. Ce qu'on retient
- **Qui parle n'est pas toujours qui rayonne.** Vu de la table, la carte est plate : on confond la voix et la source.
- Avant de négocier, cherchez la source : **qui décide ?** qui fixe les marges ? qui peut dire non après la réunion ?
- Dans Nego Manga, c'est le jeton **« Qui décide ? »**.

```voix
Qui parle n'est pas toujours qui rayonne. Vue de la table, la carte est plate : on confond la voix et la source. Avant de négocier, cherchez la source. Qui décide ? Qui fixe les marges ? Qui peut dire non après la réunion ?
```

```ciel
rotation oui
```
````

## Ensuite

- Dans l'appli, 📚 Bibliothèque › « 🤖 Écrire un scénario avec une IA » › collez la réponse de l'IA et cliquez sur ▶ Jouer le scénario. Ou enregistrez-la dans un fichier `.md` et déposez-le sur la page.
- Les lignes non comprises s'affichent dans le panneau, avec leur numéro : demandez à l'IA de les corriger.
- Avec le code source, `node outils/verifier.mjs mon-scenario.md` vérifie le fichier avec le vrai moteur : lignes non comprises, étoiles inconnues ou hors de la carte, noms masqués jamais révélés, hauteurs sans axe.
- Relisez chaque étape avant la classe : les faits, les noms, le sens donné à la hauteur et les questions pour la salle restent votre responsabilité.
