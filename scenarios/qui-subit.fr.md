# Qui décide, qui subit ?
> Un parc éolien dans une communauté de communes rurale. Vue du dessus, le pouvoir de décider ; en relief, qui vivra avec le projet.

## 1. Le porteur de projet et l'État
Un **développeur éolien** veut installer six éoliennes sur un plateau agricole. C'est **la préfète** qui délivre l'autorisation environnementale : son étoile est la plus brillante de la carte.

*Question pour la salle : si la préfète signe, le projet est-il décidé ? Qui d'autre a son mot à dire ?*

```voix
Un développeur éolien veut installer six éoliennes sur un plateau agricole. C'est la préfète qui délivre l'autorisation : son étoile est la plus brillante de la carte.
```

```ciel
titre Qui décide, qui subit ?
sous-titre Éclat : pouvoir de décision · trait plein : relation · pointillé : influence · rouge : tension
axe exposition aux effets du projet (en haut : vit avec · en bas : loin)
etoile DEV "Développeur éolien" 28 28 eclat 5 hauteur -55 gauche
etoile PREF "Préfète" 72 18 eclat 7 hauteur -90
relation DEV PREF
focus DEV PREF
```

## 2. Les élus
**La communauté de communes** donne son avis et touchera une partie des retombées fiscales. **Le maire du village** a peu de pouvoir sur la décision, mais il connaît chaque habitant.

*Question pour la salle : le maire pèse peu, mais il habite là. Qui vit encore plus près des futures éoliennes ?*

```voix
La communauté de communes donne son avis, et touchera une partie des retombées fiscales. Le maire du village a peu de pouvoir sur la décision, mais il connaît chaque habitant.
```

```ciel
etoile INT "Communauté de communes" 64 40 eclat 5 hauteur -25
etoile MAI "Maire du village" 46 54 eclat 3 hauteur 45
relation INT PREF
relation MAI INT
influence DEV -> INT
focus INT MAI
```

## 3. Les voisins
**Les riverains** verront les éoliennes de leurs fenêtres ; **les éleveurs voisins** travaillent sur le plateau. Sur la carte, ils brillent à peine.

*Question pour la salle : les riverains n'ont presque aucun pouvoir de décision. Ont-ils pour autant les mains vides ? Que peuvent-ils faire ?*

```voix
Les riverains verront les éoliennes de leurs fenêtres. Les éleveurs voisins travaillent sur le plateau. Sur la carte, ils brillent à peine.
```

```ciel
etoile RIV "Riverains" 36 76 eclat 1 hauteur 95 gauche
etoile ELE "Éleveurs voisins" 62 78 eclat 1 hauteur 80
etoile PROP "Propriétaire du terrain" 62 78 eclat 4 hauteur 20 masque
relation RIV MAI
relation ELE MAI
influence DEV -> PROP force 2
texte "Le plateau" 50 92
focus RIV ELE
```

## 4. Les voisins s'organisent
Les riverains fondent **une association** et annoncent un **recours** devant le tribunal administratif. La tension avec le développeur est ouverte, et les riverains gagnent de l'éclat.

*Question pour la salle : en s'organisant, les riverains ont gagné du pouvoir. Mais la carte vue du dessus dit-elle qui vivra vraiment avec le projet ?*

```voix
Les riverains fondent une association, et annoncent un recours devant le tribunal administratif. La tension avec le développeur est ouverte, et les riverains gagnent de l'éclat.
```

```ciel
etoile ASSO "Association de riverains" 18 58 eclat 3 hauteur 85 couleur rouge gauche
relation ASSO RIV
tension ASSO DEV force 2
comete REC "Recours au tribunal administratif" 30 10 angle -20
eclat RIV 2
focus ASSO
```

## 5. Et si la carte n'était pas plate ?
La carte bascule lentement. La **hauteur** de chaque étoile, c'est son *exposition aux effets du projet* : bruit, paysage, ombre des pales, mais aussi revenus.

Ceux qui décident sont en bas, loin du plateau. Ceux qui vivront avec sont en haut.

*Question pour la salle : sous les éleveurs voisins, une étoile se détache, plus brillante qu'eux. Qui, sans habiter tout près, peut dire oui au projet ?*

```voix
Et si la carte n'était pas plate ? La hauteur de chaque étoile, c'est son exposition aux effets du projet : le bruit, le paysage, mais aussi les revenus. Ceux qui décident sont en bas, loin du plateau. Ceux qui vivront avec sont en haut.
```

```ciel
vue relief lente 8
focus ELE
```

## 6. La signature indispensable
C'est **le propriétaire du terrain**. Il habite à vingt kilomètres et loue ses parcelles au développeur pour trente ans, contre un loyer. Sans sa signature, pas de projet. Il est influencé directement par le développeur, et il ne vivra pas sous les pales.

*Question pour la salle : si vous étiez le développeur, par qui auriez-vous commencé ? Et si vous étiez l'association ?*

```voix
C'est le propriétaire du terrain. Il habite à vingt kilomètres, et loue ses parcelles au développeur pour trente ans, contre un loyer. Sans sa signature, pas de projet. Et il ne vivra pas sous les pales.
```

```ciel
montre PROP
tension PROP ELE
focus PROP DEV
```

## 7. Ce qu'on retient
- **Qui décide n'est pas qui subit.** L'éclat et la hauteur se croisent : la carte se renverse quand on la regarde en relief.
- Les étoiles faibles ne sont pas sans pouvoir : en s'organisant, elles gagnent de l'éclat (association, recours, élections).
- C'est tout l'enjeu de la **concertation** : faire entrer tôt dans la décision ceux qui vivront avec, avant le conflit.

*Question pour la salle : pensez à un projet près de chez vous (route, entrepôt, parc solaire…). Comment en dessineriez-vous la carte ?*

```voix
Qui décide n'est pas qui subit. L'éclat et la hauteur se croisent : la carte se renverse quand on la regarde en relief. Les étoiles faibles ne sont pas sans pouvoir : en s'organisant, elles gagnent de l'éclat. C'est tout l'enjeu de la concertation : faire entrer tôt dans la décision ceux qui vivront avec le projet.
```

```ciel
rotation oui
```
