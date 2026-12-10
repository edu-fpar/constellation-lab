# Qui freine vraiment ?
> Une PME change de logiciel de gestion. Vue du dessus, le projet semble bien soutenu. En relief, on découvre qui est pour, qui est contre, et qui fait l'opinion.

## 1. Le projet
La direction générale lance le projet : un nouveau logiciel de gestion (ERP) pour toute l'entreprise. Elle nomme **une cheffe de projet**, convaincue et motivée.

*Question pour la salle : un projet voulu par la direction générale, est-ce suffisant pour qu'il réussisse ? Qui d'autre faut-il convaincre ?*

```voix
La direction générale lance un projet : un nouveau logiciel de gestion pour toute l'entreprise. Elle nomme une cheffe de projet, convaincue et motivée.
```

```ciel
titre Qui freine vraiment ?
sous-titre Éclat : pouvoir sur le projet · trait plein : relation · pointillé : influence · rouge : tension
axe adhésion au changement (en haut : pour · en bas : contre)
etoile DG "Directeur général" 50 18 eclat 6 hauteur 70
etoile CP "Cheffe de projet" 50 36 eclat 3 hauteur 90
relation DG CP
focus DG CP
```

## 2. Les managers intermédiaires
Entre la direction et les équipes, deux managers. **La directrice des opérations** brille : elle siège au comité de pilotage, on la croit acquise au projet. **Le responsable logistique** a moins de poids.

*Question pour la salle : les managers relaient-ils simplement les décisions ? Que peuvent-ils perdre, eux, avec un nouvel outil ?*

```voix
Entre la direction et les équipes, il y a deux managers. La directrice des opérations brille : elle siège au comité de pilotage, et on la croit acquise au projet. Le responsable logistique a moins de poids.
```

```ciel
etoile DO "Directrice des opérations" 28 34 eclat 5 hauteur -45 gauche
etoile RL "Responsable logistique" 72 34 eclat 3 hauteur 35
relation DG DO
relation DG RL
relation CP DO
relation CP RL
focus DO RL
```

## 3. Les équipes
Ceux qui utiliseront le logiciel tous les jours : **la comptabilité**, **la logistique**, **les commerciaux**. Chaque équipe a sa culture, ses habitudes, ses outils maison.

*Question pour la salle : toutes les équipes n'accueilleront pas le projet de la même façon. D'où vient, en général, l'opinion d'une équipe ?*

```voix
Voici ceux qui utiliseront le logiciel tous les jours : la comptabilité, la logistique et les commerciaux. Chaque équipe a sa culture, ses habitudes, et ses outils maison.
```

```ciel
etoile EC "Équipe comptable" 20 64 eclat 2 hauteur -20 gauche
etoile CC "Cheffe comptable" 20 64 eclat 5 hauteur -90 gauche masque
etoile EL "Équipe logistique" 76 66 eclat 2 hauteur 25
etoile ES "Équipe commerciale" 48 76 eclat 2 hauteur 45
relation DO EC
relation DO ES
relation RL EL
influence CC -> EC force 2
texte "Les équipes" 48 90
focus EC EL ES
```

## 4. Une tension ouverte
**Le CSE** (comité social et économique) demande à être consulté : charge de travail, formation, suppression de postes ? La tension avec la direction est déclarée.

*Question pour la salle : une opposition ouverte, on la voit et on peut lui répondre. Mais une résistance peut-elle être silencieuse ?*

```voix
Le comité social et économique demande à être consulté : charge de travail, formation, suppression de postes ? La tension avec la direction est déclarée.
```

```ciel
etoile CSE "CSE" 86 48 eclat 3 hauteur -30 couleur rouge
tension CSE DG
influence EL -> CSE
focus CSE
```

## 5. Une date butoir
Une comète traverse la carte : **l'éditeur de l'ancien logiciel** annonce la fin de son support dans dix-huit mois. Le projet devient urgent, la cheffe de projet gagne du poids.

*Question pour la salle : avec une date butoir, le temps devient un acteur. Mais tout le monde a-t-il la même envie d'y arriver ?*

```voix
Une comète traverse la carte : l'éditeur de l'ancien logiciel annonce la fin de son support dans dix-huit mois. Le projet devient urgent, et la cheffe de projet gagne du poids.
```

```ciel
comete ED "Fin du support de l'ancien logiciel" 62 10 angle -25
eclat CP 4
focus CP
```

## 6. Et si la carte n'était pas plate ?
La carte bascule lentement. La **hauteur** de chaque étoile, c'est son *adhésion au changement*. Regardez la directrice des opérations… puis regardez **sous** l'équipe comptable.

*Laissez la salle décrire ce qu'elle voit.*

*Question pour la salle : sous l'équipe comptable, une étoile brillante se détache, tout en bas. Qui peut-elle être ?*

```voix
Et si la carte n'était pas plate ? La hauteur de chaque étoile, c'est son adhésion au changement. Regardez la directrice des opérations. Puis regardez sous l'équipe comptable.
```

```ciel
vue relief lente 8
focus DO EC
```

## 7. La source de l'opinion
C'est **la cheffe comptable** : vingt-cinq ans de maison, elle a construit les tableaux que le nouveau logiciel va remplacer. Elle n'a aucun pouvoir sur le projet, mais toute son équipe pense comme elle, et la directrice des opérations l'écoute.

La directrice des opérations, elle, n'est pas au-dessus du plan : elle approuve en réunion et freine dans les faits. C'est une **résistance passive**.

*Question pour la salle : pour sauver le projet, faut-il d'abord convaincre la directrice des opérations, ou la cheffe comptable ?*

```voix
C'est la cheffe comptable. Vingt-cinq ans de maison, elle a construit les tableaux que le nouveau logiciel va remplacer. Elle n'a aucun pouvoir sur le projet, mais toute son équipe pense comme elle, et la directrice des opérations l'écoute. La directrice, elle, approuve en réunion, mais freine dans les faits.
```

```ciel
montre CC
influence CC -> DO
focus CC DO
```

## 8. Ce qu'on retient
- **Le pouvoir formel ne dit pas l'adhésion.** Une étoile brillante peut freiner, une étoile modeste peut faire l'opinion.
- Croiser les deux axes, c'est la **matrice pouvoir / attitude** : qui peut faire réussir ou échouer le projet, et dans quel sens pousse-t-il ?
- Convaincre la **source**, pas la voix : associer la cheffe comptable au projet, par exemple comme utilisatrice-clé.

*Question pour la salle : dans votre organisation, qui ferait l'opinion face à un changement ? Est-ce la personne qu'on mettrait en premier sur la carte ?*

```voix
Le pouvoir formel ne dit pas l'adhésion. Une étoile brillante peut freiner, une étoile modeste peut faire l'opinion. Croiser les deux, c'est la matrice pouvoir et attitude. Pour réussir le changement, convainquez la source, pas la voix : associez la cheffe comptable au projet.
```

```ciel
rotation oui
```
