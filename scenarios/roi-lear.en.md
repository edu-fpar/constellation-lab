# King Lear: who truly loves?
> Shakespeare's tragedy as a star map. Seen from above, power passes from the king to his daughters; in 3D, we discover who is truly loyal to him.

## 1. Dividing the kingdom
The old **King Lear** wants to lay down the burden of power. He will divide his kingdom among his three daughters, **Goneril**, **Regan** and **Cordelia**, according to the love they declare for him. The Earl of **Kent** is his oldest counsellor.

*Question for the room: Goneril and Regan compete in flattery. Cordelia says only that she loves him as a daughter should love her father. What will Lear do?*

```voix
The old King Lear wants to lay down the burden of power. He will divide his kingdom among his three daughters, Goneril, Regan and Cordelia, according to the love they declare for him. The Earl of Kent is his oldest counsellor.
```

```ciel
titre King Lear: who truly loves?
sous-titre Star brightness: power · solid line: bond · dotted: influence · red: conflict
axe sincere loyalty (top) or flattery and betrayal (bottom)
etoile LE "King Lear" 50 20 eclat 7 hauteur 30
etoile GO "Goneril" 24 42 eclat 3 hauteur -60 gauche
etoile RE "Regan" 76 42 eclat 3 hauteur -65
etoile CO "Cordelia" 50 50 eclat 3 hauteur 95
etoile KE "Kent" 30 22 eclat 3 hauteur 90 gauche
relation LE GO
relation LE RE
relation LE CO
relation LE KE
texte "Britain" 50 92
focus LE GO RE CO
```

## 2. Cordelia disinherited
Furious, Lear disinherits Cordelia and divides everything between his two elder daughters: their stars light up, his own dims. Kent defends Cordelia: he is banished. The King of France marries Cordelia without a dowry and takes her away.

*Question for the room: Lear has given away all his power, but still wants to be treated as a king. Will his daughters respect him?*

```voix
Furious, Lear disinherits Cordelia, and divides everything between his two elder daughters: their stars light up, his own dims. Kent defends Cordelia: he is banished. The King of France marries Cordelia without a dowry, and takes her away.
```

```ciel
eclat LE 3
eclat GO 6
eclat RE 6
eclat CO 1
coupe LE CO
deplace CO 10 80
coupe LE KE
eclat KE 1
deplace KE 10 62
focus GO RE CO
```

## 3. Gloucester and his sons
A second family, the same story. The Earl of **Gloucester** has two sons: **Edgar**, the elder, and **Edmund**, the illegitimate son. Edmund forges a letter: Edgar supposedly wants to kill their father. Gloucester believes it, and Edgar has to flee.

*Question for the room: two fathers deceived by the children who flatter, against those who love them. What will happen to Lear at his daughters' homes?*

```voix
A second family, the same story. The Earl of Gloucester has two sons: Edgar, the elder, and Edmund, the illegitimate son. Edmund forges a letter: Edgar supposedly wants to kill their father. Gloucester believes it, and Edgar has to flee.
```

```ciel
etoile GL "Gloucester" 76 66 eclat 3 hauteur 60
etoile ED "Edgar" 90 82 eclat 2 hauteur 90
etoile EM "Edmund" 62 82 eclat 2 hauteur -85
relation GL EM
tension GL ED
influence EM -> GL force 2
focus GL ED EM
```

## 4. The storm
Goneril and Regan cut down their father's retinue, then shut their doors on him. Lear goes out into the storm, half mad. All he has left is **the Fool**, his jester, and **a servant** who has joined him, a man called Caius.

*Question for the room: alone in the storm, Lear has only a fool and a servant. Who stays loyal when you have lost everything?*

```voix
Goneril and Regan cut down their father's retinue, then shut their doors on him. Lear goes out into the storm, half mad. All he has left is his jester, the Fool, and a servant who has joined him, a man called Caius.
```

```ciel
coupe LE GO
coupe LE RE
tension GO LE force 2
tension RE LE force 2
eclat LE 1
deplace LE 40 66
retire KE
etoile FO "The Fool" 30 76 eclat 1 hauteur 75 gauche
etoile SV "Caius, a servant" 50 76 eclat 1 hauteur 20
etoile KD "Kent, in disguise" 50 76 eclat 1 hauteur 92 masque
relation LE FO
relation LE SV
focus LE FO SV
```

## 5. Edmund rises
Gloucester has helped the king: Regan and her husband put out his eyes. Edmund, who betrayed him, takes his title. Goneril and Regan are both in love with him. His star shines brighter and brighter.

*Question for the room: Edmund shines, Edgar has vanished, Cordelia is far away. Seen from above, does the map tell us who is loyal?*

```voix
Gloucester has helped the king: Regan and her husband put out his eyes. Edmund, who betrayed him, takes his title. Goneril and Regan are both in love with him. His star shines brighter and brighter.
```

```ciel
tension RE GL force 3
eclat GL 1
eclat EM 5
influence EM -> GO
influence EM -> RE
tension GO RE
focus EM GO RE
```

## 6. What if the map wasn't flat?
The map slowly tilts. The **height** of each star is its *sincere loyalty*: at the top, those who truly love; at the bottom, those who flatter and betray.

Cordelia and Edgar, almost extinguished, are right at the top. Goneril, Regan and Edmund, who shine, are right at the bottom.

*Question for the room: beneath Caius, the servant, a star stands out, right at the top. Who is this most loyal servant?*

```voix
What if the map wasn't flat? The height of each star is its sincere loyalty. Cordelia and Edgar, almost extinguished, are right at the top. Goneril, Regan and Edmund, who shine, are right at the bottom.
```

```ciel
vue relief lente 8
focus CO ED SV
```

## 7. Kent, and Cordelia's return
It is **Kent**. Banished, he has come back in disguise to serve the king who drove him out. And a comet crosses the map: **the army of France** lands, with Cordelia. She is reunited with her father, who asks her forgiveness.

*Question for the room: loyalty is finally reunited. Will it win?*

```voix
It is Kent. Banished, he has come back in disguise to serve the king who drove him out. And a comet crosses the map: the army of France lands, with Cordelia. She is reunited with her father, who asks her forgiveness.
```

```ciel
montre KD
relation LE KD force 2
comete FR "The army of France" 14 12 angle -20
deplace CO 24 62
relation LE CO force 2
eclat CO 4
focus KD CO LE
```

## 8. Everyone falls
France is defeated. Edgar returns and kills Edmund in a duel. Goneril poisons Regan, then kills herself. But Cordelia has been hanged on Edmund's orders: Lear enters carrying her in his arms and dies of grief. All the stars go out. Only Edgar and Kent remain.

*Question for the room: have the loyal ones lost? What remains, in the end, of who they were?*

```voix
France is defeated. Edgar returns, and kills Edmund in a duel. Goneril poisons Regan, then kills herself. But Cordelia has been hanged on Edmund's orders. Lear enters carrying her in his arms, and dies of grief. All the stars go out. Only Edgar and Kent remain.
```

```ciel
tension ED EM force 3
eclat EM 1
eclat GO 1
eclat RE 1
eclat CO 1
eclat LE 1
eclat ED 5
eclat KD 3
relation ED KD
focus ED KD
```

## 9. Key takeaways
- **Whoever speaks best of their love is not whoever loves best.** Seen from above, Lear mistook brilliant words for loyalty.
- The two plots mirror each other: Lear and his daughters, Gloucester and his sons. **Two blind fathers**, one of whom is literally blinded.
- Giving away your power also means losing what made others respect you.

*Question for the room: in Cordelia's place, would you have flattered your father to keep your share? What would have been lost?*

```voix
Whoever speaks best of their love is not whoever loves best. Seen from above, Lear mistook brilliant words for loyalty. The two plots mirror each other: two blind fathers, one of whom is literally blinded. And giving away your power also means losing what made others respect you.
```

```ciel
rotation oui
```
