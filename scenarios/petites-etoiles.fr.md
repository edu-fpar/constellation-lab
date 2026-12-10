# Les petites étoiles
> Une conférence sur le climat (COP) négocie un fonds pour les pertes et dommages. Vue du dessus, les grandes puissances ; en relief, ceux qui ont le plus à perdre.

## 1. Les grands émetteurs
Trois étoiles dominent la carte : **la Chine**, **les États-Unis** et **l'Union européenne**. Ce sont les plus gros émetteurs de gaz à effet de serre, et les plus grandes économies. Entre Chine et États-Unis, la rivalité est ouverte.

*Simplification pédagogique : les éclats et les hauteurs donnent des ordres de grandeur, pas des mesures.*

*Question pour la salle : ceux qui émettent le plus sont-ils ceux qui décident de l'accord ? Qui tient le marteau, à la fin d'une COP ?*

```voix
Trois étoiles dominent la carte : la Chine, les États-Unis et l'Union européenne. Ce sont les plus gros émetteurs, et les plus grandes économies. Entre la Chine et les États-Unis, la rivalité est ouverte.
```

```ciel
titre Les petites étoiles
sous-titre Éclat : poids diplomatique et économique · trait plein : relation · pointillé : influence · rouge : tension
axe vulnérabilité au changement climatique (en haut : très exposé)
etoile CN "Chine" 22 32 eclat 7 hauteur -10 gauche
etoile US "États-Unis" 78 28 eclat 7 hauteur -35
etoile UE "Union européenne" 50 18 eclat 5 hauteur -25
tension CN US
relation UE CN
relation UE US
focus CN US UE
```

## 2. La présidence et le pétrole
Au centre, **la présidence de la COP** conduit les débats et propose les textes. Sur le côté, **un grand pays pétrolier** défend ses exportations, en tension avec l'Union européenne.

*Question pour la salle : une COP décide par consensus, chaque pays peut bloquer le texte. Alors, les plus petits pays comptent-ils ?*

```voix
Au centre, la présidence de la COP conduit les débats et propose les textes. Sur le côté, un grand pays pétrolier défend ses exportations, en tension avec l'Union européenne.
```

```ciel
etoile PRES "Présidence de la COP" 50 48 eclat 5 hauteur 0
etoile PET "Grand pays pétrolier" 84 56 eclat 5 hauteur -45
etoile LOB "Lobbys des énergies fossiles" 84 56 eclat 4 hauteur -95 masque
relation PRES CN
relation PRES US
relation PRES UE
relation PRES PET
tension PET UE
focus PRES PET
```

## 3. Les petits États
Voici **les petits États insulaires** et **les pays les moins avancés**. Ils émettent très peu, pèsent peu dans l'économie mondiale. Leurs étoiles brillent à peine.

*Question pour la salle : ils ont peu de pouvoir. Qui, hors des délégations nationales, peut porter leur voix ?*

```voix
Voici les petits États insulaires et les pays les moins avancés. Ils émettent très peu, et pèsent peu dans l'économie mondiale. Leurs étoiles brillent à peine.
```

```ciel
etoile ILE "Petits États insulaires" 18 74 eclat 1.5 hauteur 100 gauche
etoile PMA "Pays les moins avancés" 40 82 eclat 1.5 hauteur 85
relation ILE PMA
relation ILE PRES
texte "Les plus exposés" 28 93
focus ILE PMA
```

## 4. Les influences
Autour des délégations : **les ONG**, qui alertent l'opinion et soutiennent les petits États, et **les scientifiques du GIEC**, dont les rapports servent de base aux négociations. Ce sont des **influences**, pas des votes.

Et une influence sans visage part du grand pays pétrolier vers la présidence…

*Question pour la salle : toutes les influences se voient-elles depuis la salle plénière ?*

```voix
Autour des délégations, il y a les ONG, qui alertent l'opinion et soutiennent les petits États, et les scientifiques du GIEC, dont les rapports servent de base aux négociations. Ce sont des influences, pas des votes.
```

```ciel
etoile ONG "ONG climat" 30 58 eclat 2 hauteur 40 gauche
etoile GIEC "Scientifiques (GIEC)" 66 76 eclat 2 hauteur 30
relation ONG ILE
influence ONG -> UE
influence GIEC -> PRES
influence LOB -> PRES force 2
focus ONG GIEC
```

## 5. Et si la carte n'était pas plate ?
La carte bascule lentement. La **hauteur** de chaque étoile, c'est sa *vulnérabilité au changement climatique* : montée des eaux, sécheresses, cyclones.

Les petites îles sont tout en haut : certaines risquent de disparaître. Les grandes puissances sont en bas.

*Question pour la salle : sous le grand pays pétrolier, une étoile se détache, encore plus bas. Qui peut-elle être ?*

```voix
Et si la carte n'était pas plate ? La hauteur de chaque étoile, c'est sa vulnérabilité au changement climatique. Les petites îles sont tout en haut : certaines risquent de disparaître. Les grandes puissances sont en bas.
```

```ciel
vue relief lente 8
focus ILE PET
```

## 6. L'étoile sans drapeau
Ce sont **les représentants des énergies fossiles**. Ils n'ont pas de drapeau, mais ils sont accrédités à la conférence, parfois au sein même des délégations nationales. Ils ne sont exposés à rien : leur intérêt est que l'accord reste faible.

*Question pour la salle : face à ce poids, comment les petits États peuvent-ils peser ? Seuls, ou à plusieurs ?*

```voix
Ce sont les représentants des énergies fossiles. Ils n'ont pas de drapeau, mais ils sont accrédités à la conférence, parfois au sein même des délégations nationales. Leur intérêt est que l'accord reste faible.
```

```ciel
montre LOB
relation LOB PET
focus LOB
```

## 7. Une coalition
Une comète traverse la carte : **une coalition** se forme entre les petits États, les pays les moins avancés et l'Union européenne. Ensemble, ils peuvent bloquer un texte trop faible et mettre la présidence sous pression. L'éclat des petites étoiles monte.

*Question pour la salle : les petits États n'ont pas changé de taille. Pourquoi leur éclat a-t-il monté ?*

```voix
Une comète traverse la carte : une coalition se forme entre les petits États, les pays les moins avancés et l'Union européenne. Ensemble, ils peuvent bloquer un texte trop faible. L'éclat des petites étoiles monte.
```

```ciel
comete COAL "Coalition des plus ambitieux" 30 8 angle -20
relation UE ILE force 2
relation UE PMA
influence ILE -> PRES force 2
eclat ILE 4
eclat PMA 3
focus ILE PMA UE
```

## 8. Ce qu'on retient
- **La vulnérabilité ne donne pas le pouvoir**, mais elle donne une légitimité et un récit : « nous risquons de disparaître ».
- Dans une négociation au **consensus**, le nombre compte : une coalition de petits peut peser autant qu'un grand.
- Toutes les étoiles n'ont pas de drapeau : il faut chercher les **intérêts cachés** derrière les délégations.

*Question pour la salle : à la place des petits États insulaires, quel serait votre premier allié ? Et votre premier argument ?*

```voix
La vulnérabilité ne donne pas le pouvoir, mais elle donne une légitimité, et un récit. Dans une négociation au consensus, le nombre compte : une coalition de petits peut peser autant qu'un grand. Et toutes les étoiles n'ont pas de drapeau : cherchez les intérêts cachés derrière les délégations.
```

```ciel
rotation oui
```
