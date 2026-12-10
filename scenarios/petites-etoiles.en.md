# The little stars
> A climate conference (COP) negotiates a fund for loss and damage. Seen from above, the great powers; in 3D, those with the most to lose.

## 1. The big emitters
Three stars dominate the map: **China**, **the United States** and **the European Union**. They are the largest greenhouse gas emitters, and the largest economies. Between China and the United States, the rivalry is out in the open.

*Teaching simplification: brightness and height give orders of magnitude, not measurements.*

*Question for the room: are the biggest emitters the ones who decide the agreement? Who holds the gavel at the end of a COP?*

```voix
Three stars dominate the map: China, the United States and the European Union. They are the largest emitters, and the largest economies. Between China and the United States, the rivalry is out in the open.
```

```ciel
titre The little stars
sous-titre Star brightness: diplomatic and economic weight · solid line: relationship · dotted: influence · red: tension
axe vulnerability to climate change (top: highly exposed)
etoile CN "China" 22 32 eclat 7 hauteur -10 gauche
etoile US "United States" 78 28 eclat 7 hauteur -35
etoile UE "European Union" 50 18 eclat 5 hauteur -25
tension CN US
relation UE CN
relation UE US
focus CN US UE
```

## 2. The presidency and oil
In the centre, **the COP presidency** chairs the talks and proposes the texts. To one side, **a major oil-producing country** defends its exports, in tension with the European Union.

*Question for the room: a COP decides by consensus, and any country can block the text. So, do the smallest countries count?*

```voix
In the centre, the COP presidency chairs the talks and proposes the texts. To one side, a major oil-producing country defends its exports, in tension with the European Union.
```

```ciel
etoile PRES "COP presidency" 50 48 eclat 5 hauteur 0
etoile PET "Major oil producer" 84 56 eclat 5 hauteur -45
etoile LOB "Fossil fuel lobbies" 84 56 eclat 4 hauteur -95 masque
relation PRES CN
relation PRES US
relation PRES UE
relation PRES PET
tension PET UE
focus PRES PET
```

## 3. The small states
Here are **the small island states** and **the least developed countries**. They emit very little and carry little weight in the world economy. Their stars barely shine.

*Question for the room: they have little power. Who, outside the national delegations, can carry their voice?*

```voix
Here are the small island states and the least developed countries. They emit very little, and carry little weight in the world economy. Their stars barely shine.
```

```ciel
etoile ILE "Small island states" 18 74 eclat 1.5 hauteur 100 gauche
etoile PMA "Least developed countries" 40 82 eclat 1.5 hauteur 85
relation ILE PMA
relation ILE PRES
texte "The most exposed" 28 93
focus ILE PMA
```

## 4. The influences
Around the delegations: **the NGOs**, who alert public opinion and support the small states, and **the IPCC scientists**, whose reports are the basis for the negotiations. These are **influences**, not votes.

And a faceless influence runs from the major oil producer to the presidency…

*Question for the room: can every influence be seen from the plenary hall?*

```voix
Around the delegations, there are the NGOs, who alert public opinion and support the small states, and the scientists of the IPCC, whose reports are the basis for the negotiations. These are influences, not votes.
```

```ciel
etoile ONG "Climate NGOs" 30 58 eclat 2 hauteur 40 gauche
etoile GIEC "Scientists (IPCC)" 66 76 eclat 2 hauteur 30
relation ONG ILE
influence ONG -> UE
influence GIEC -> PRES
influence LOB -> PRES force 2
focus ONG GIEC
```

## 5. What if the map wasn't flat?
The map slowly tilts. The **height** of each star is its *vulnerability to climate change*: rising seas, droughts, cyclones.

The small islands are right at the top: some may disappear. The great powers are at the bottom.

*Question for the room: beneath the major oil producer, a star stands out, even lower. Who could it be?*

```voix
What if the map wasn't flat? The height of each star is its vulnerability to climate change. The small islands are right at the top: some may disappear. The great powers are at the bottom.
```

```ciel
vue relief lente 8
focus ILE PET
```

## 6. The star without a flag
These are **the fossil fuel representatives**. They have no flag, but they are accredited to the conference, sometimes even within national delegations. They are exposed to nothing: their interest is for the agreement to stay weak.

*Question for the room: against this weight, how can the small states make themselves heard? Alone, or together?*

```voix
These are the fossil fuel representatives. They have no flag, but they are accredited to the conference, sometimes even within national delegations. Their interest is for the agreement to stay weak.
```

```ciel
montre LOB
relation LOB PET
focus LOB
```

## 7. A coalition
A comet crosses the map: **a coalition** forms between the small states, the least developed countries and the European Union. Together, they can block a text that is too weak and put the presidency under pressure. The brightness of the little stars rises.

*Question for the room: the small states have not changed size. Why has their brightness risen?*

```voix
A comet crosses the map: a coalition forms between the small states, the least developed countries and the European Union. Together, they can block a text that is too weak. The brightness of the little stars rises.
```

```ciel
comete COAL "High Ambition Coalition" 30 8 angle -20
relation UE ILE force 2
relation UE PMA
influence ILE -> PRES force 2
eclat ILE 4
eclat PMA 3
focus ILE PMA UE
```

## 8. Key takeaways
- **Vulnerability does not give power**, but it gives legitimacy and a story: “we may disappear”.
- In a **consensus** negotiation, numbers count: a coalition of small players can weigh as much as a big one.
- Not every star has a flag: look for the **hidden interests** behind the delegations.

*Question for the room: in the shoes of the small island states, who would be your first ally? And your first argument?*

```voix
Vulnerability does not give power, but it gives legitimacy, and a story. In a consensus negotiation, numbers count: a coalition of small players can weigh as much as a big one. And not every star has a flag: look for the hidden interests behind the delegations.
```

```ciel
rotation oui
```
