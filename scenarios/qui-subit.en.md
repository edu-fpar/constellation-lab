# Who decides, who bears it?
> A wind farm in a rural area governed by an inter-municipal council. Seen from above, the power to decide; in 3D, who will live with the project.

## 1. The developer and the State
A **wind developer** wants to install six wind turbines on a farming plateau. **The prefect** (the State's representative) grants the environmental permit: her star is the brightest on the map.

*Question for the room: if the prefect signs, is the project decided? Who else has a say?*

```voix
A wind developer wants to install six wind turbines on a farming plateau. The prefect, who represents the State, grants the permit: her star is the brightest on the map.
```

```ciel
titre Who decides, who bears it?
sous-titre Star brightness: decision-making power · solid line: relationship · dotted: influence · red: tension
axe exposure to the project's effects (top: lives with it · bottom: far away)
etoile DEV "Wind developer" 28 28 eclat 5 hauteur -55 gauche
etoile PREF "Prefect" 72 18 eclat 7 hauteur -90
relation DEV PREF
focus DEV PREF
```

## 2. The elected officials
**The inter-municipal council** gives its opinion and will receive part of the tax revenue. **The village mayor** has little power over the decision, but knows every resident.

*Question for the room: the mayor carries little weight, but he lives there. Who lives even closer to the future turbines?*

```voix
The inter-municipal council gives its opinion, and will receive part of the tax revenue. The village mayor has little power over the decision, but he knows every resident.
```

```ciel
etoile INT "Inter-municipal council" 64 40 eclat 5 hauteur -25
etoile MAI "Village mayor" 46 54 eclat 3 hauteur 45
relation INT PREF
relation MAI INT
influence DEV -> INT
focus INT MAI
```

## 3. The neighbours
**The local residents** will see the turbines from their windows; **the neighbouring livestock farmers** work on the plateau. On the map, they barely shine.

*Question for the room: the residents have almost no decision-making power. Does that leave them empty-handed? What can they do?*

```voix
The local residents will see the turbines from their windows. The neighbouring livestock farmers work on the plateau. On the map, they barely shine.
```

```ciel
etoile RIV "Local residents" 36 76 eclat 1 hauteur 95 gauche
etoile ELE "Livestock farmers" 62 78 eclat 1 hauteur 80
etoile PROP "Landowner" 62 78 eclat 4 hauteur 20 masque
relation RIV MAI
relation ELE MAI
influence DEV -> PROP force 2
texte "The plateau" 50 92
focus RIV ELE
```

## 4. The neighbours get organised
The residents set up **an association** and announce a **legal challenge** before the administrative court. The tension with the developer is out in the open, and the residents gain brightness.

*Question for the room: by getting organised, the residents have gained power. But does the map seen from above tell you who will really live with the project?*

```voix
The residents set up an association, and announce a legal challenge before the administrative court. The tension with the developer is out in the open, and the residents gain brightness.
```

```ciel
etoile ASSO "Residents' association" 18 58 eclat 3 hauteur 85 couleur rouge gauche
relation ASSO RIV
tension ASSO DEV force 2
comete REC "Challenge at the administrative court" 30 10 angle -20
eclat RIV 2
focus ASSO
```

## 5. What if the map wasn't flat?
The map slowly tilts. The **height** of each star is its *exposure to the project's effects*: noise, landscape, the shadow of the blades, but also income.

Those who decide are at the bottom, far from the plateau. Those who will live with it are at the top.

*Question for the room: beneath the livestock farmers, a star stands out, brighter than they are. Who, without living close by, can say yes to the project?*

```voix
What if the map wasn't flat? The height of each star is its exposure to the project's effects: the noise, the landscape, but also the income. Those who decide are at the bottom, far from the plateau. Those who will live with it are at the top.
```

```ciel
vue relief lente 8
focus ELE
```

## 6. The signature you cannot do without
It is **the landowner**. He lives twenty kilometres away and leases his plots to the developer for thirty years, in return for rent. Without his signature, there is no project. He is directly influenced by the developer, and he will not live beneath the blades.

*Question for the room: if you were the developer, who would you have started with? And if you were the association?*

```voix
It is the landowner. He lives twenty kilometres away, and leases his plots to the developer for thirty years, in return for rent. Without his signature, there is no project. And he will not live beneath the blades.
```

```ciel
montre PROP
tension PROP ELE
focus PROP DEV
```

## 7. Key takeaways
- **Those who decide are not those who bear the consequences.** Brightness and height cross over: the map turns upside down when you look at it in 3D.
- Faint stars are not powerless: by getting organised, they gain brightness (associations, legal challenges, elections).
- That is the whole point of **public consultation**: bringing those who will live with the project into the decision early, before the conflict.

*Question for the room: think of a project near where you live (a road, a warehouse, a solar farm…). How would you draw its map?*

```voix
Those who decide are not those who bear the consequences. Brightness and height cross over: the map turns upside down when you look at it in 3D. Faint stars are not powerless: by getting organised, they gain brightness. That is the whole point of public consultation: bringing those who will live with the project into the decision early.
```

```ciel
rotation oui
```
