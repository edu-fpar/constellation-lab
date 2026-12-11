# Constellation Lab : format d'un scénario

Un scénario est un fichier texte en markdown (`.md`) : on l'ouvre ou on le colle dans l'appli (📚 Bibliothèque), qui le joue étape par étape. Pour le faire écrire par une IA, voir [instructions-ia.fr.md](instructions-ia.fr.md).

Les mots-clés des commandes et les noms de blocs (`ciel`, `voix`) restent en français ; tout ce qui est entre guillemets, les titres et les textes sont dans la langue du scénario.

## Structure

- `# Titre` puis `> une phrase de description`.
- Une étape par titre `## 1. Titre de l'étape`, suivie du commentaire. Il s'affiche dans le panneau, pour l'enseignant·e (markdown permis) ; les lignes entièrement en italique (`*…*`) y portent les questions pour la salle et les consignes (« Laissez chercher. »).
- Puis un bloc ```voix : le texte lu à voix haute et tapé en sous-titre sur la carte, pour l'élève qui suit seul·e. Sans ce bloc, c'est le commentaire qui serait lu, sans ses lignes en italique.
- Les commandes de la carte dans un bloc ```ciel (une commande par ligne). Les étapes s'additionnent : chaque étape repart de la carte de la précédente ; `focus` ne vaut que pour son étape.

## Commandes

- `titre …`, `sous-titre …` (la légende : ce que disent l'éclat et les traits), `axe …` (ce que signifie la hauteur, ex. « contrôle réel des décisions (en haut : fort) » ou « à la table (en haut) ou en coulisses (en bas) »).
- `etoile ID "Nom" x y eclat n hauteur h couleur c gauche masque` : ID court sans espace (V, A, DG…) ; x et y en % de la carte (x de 0 à 100 de gauche à droite, y de 0 à 100 de haut en bas ; reste entre 12 et 88) ; éclat de 1 à 7 ; hauteur de -100 à 100 (visible en relief) ; couleur or, bleu ou rouge ; « gauche » met le nom à gauche de l'étoile (utile au bord gauche) ; « masque » cache le nom. Seuls ID, nom, x et y sont obligatoires.
- `eclat ID n`, `hauteur ID h`, `deplace ID x y`, `retire ID`.
- Liens : `relation A B` (trait plein), `influence A -> B` (pointillé fléché), `tension A B` (pointillé rouge), option `force 1 à 3` ; `coupe A B` retire un lien.
- `comete ID "Nom" x y angle a` : un nouvel entrant ; `texte ID "Texte" x y` : un nom de constellation.
- `masque ID` / `montre ID` (ou `tout`) : cacher ou révéler un nom ; `noms masques` / `noms visibles`.
- `vue relief`, `vue relief lente 8` (bascule en 8 secondes), `vue carte`, `rotation oui` / `non`.
- `focus A B` : met ces étoiles en lumière pendant l'étape.

## Un exemple complet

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

Vérifier un fichier : `node outils/verifier.mjs mon-scenario.md`.
