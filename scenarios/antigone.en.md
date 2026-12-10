# Antigone: two laws
> Sophocles' tragedy as a star map. Seen from above, the king's power; in 3D, what each person places above everything else.

## 1. Creon, king of Thebes
Antigone's two brothers, Eteocles and Polynices, have killed each other for the throne of Thebes. **Creon**, their uncle, becomes king. His first decree: Eteocles will have a funeral; Polynices, who attacked the city, will stay unburied.

*Question for the room: can a king who has just taken power afford to give in?*

```voix
Antigone's two brothers have killed each other for the throne of Thebes. Creon, their uncle, becomes king. His first decree: one brother will have a funeral, the other, who attacked the city, will stay unburied.
```

```ciel
titre Antigone: two laws
sous-titre Star brightness: political power · solid line: bond · dotted: influence · red: conflict
axe loyalty to divine law and family (top) or to the law of the city (bottom)
etoile CR "Creon" 50 28 eclat 7 hauteur -85
texte "Thebes" 50 10
focus CR
```

## 2. The two sisters
**Antigone** decides to bury her brother despite the decree. Her sister **Ismene** refuses to help: she is afraid, and does not want to defy the king. The conflict between Antigone and Creon is total.

*Question for the room: Ismene chooses to obey. Who else, around Creon, might be torn between the two?*

```voix
Antigone decides to bury her brother, despite the decree. Her sister Ismene refuses to help: she is afraid, and does not want to defy the king. The conflict between Antigone and Creon is total.
```

```ciel
etoile AN "Antigone" 26 62 eclat 1 hauteur 95 gauche
etoile IS "Ismene" 36 80 eclat 1 hauteur 5 gauche
relation AN IS
tension AN CR force 3
focus AN IS
```

## 3. The king's son
**Haemon**, Creon's son, is engaged to Antigone. He comes to plead with his father: the city, he says, thinks differently from the king, but does not dare to say so.

*Question for the room: Haemon speaks on behalf of the city. Who is this city? And why does it stay silent?*

```voix
Haemon, Creon's son, is engaged to Antigone. He comes to plead with his father: the city, he says, thinks differently from the king, but does not dare to say so.
```

```ciel
etoile HE "Haemon" 66 60 eclat 3 hauteur 30
etoile PEU "The people of Thebes" 66 60 eclat 4 hauteur 75 masque
relation HE CR
relation HE AN force 2
influence PEU -> HE
focus HE
```

## 4. The chorus
**The chorus of Theban elders** surrounds the king. It advises him, supports him at first, and comments on the action for the audience.

*Question for the room: the chorus follows the king. But does the map seen from above show what each person places above everything else?*

```voix
The chorus of Theban elders surrounds the king. It advises him, supports him at first, and comments on the action for the audience.
```

```ciel
etoile CH "Chorus of elders" 76 34 eclat 3 hauteur -35
relation CH CR
focus CH
```

## 5. What if the map wasn't flat?
The map slowly tilts. The **height** of each star is its loyalty *to divine law and family* (top) or *to the law of the city* (bottom).

Antigone, almost extinguished, is right at the top. Creon, the brightest, is right at the bottom. Ismene stays in between.

*Question for the room: beneath Haemon, a star stands out, higher than him. Who is speaking through him?*

```voix
What if the map wasn't flat? The height of each star is its loyalty to divine law and family, at the top, or to the law of the city, at the bottom. Antigone, almost extinguished, is right at the top. Creon, the brightest, is right at the bottom.
```

```ciel
vue relief lente 8
focus AN CR
```

## 6. The voice that stays silent
It is **the people of Thebes**. They pity Antigone and believe she did the right thing, but they fear the king: they speak only through Haemon. Father and son fall out.

*Question for the room: neither his niece, nor his son, nor the people can change Creon's mind. What voice, from elsewhere, could?*

```voix
It is the people of Thebes. They pity Antigone, and believe she did the right thing, but they fear the king: they speak only through Haemon. Father and son fall out.
```

```ciel
montre PEU
tension HE CR force 2
focus PEU HE
```

## 7. The seer
A comet crosses the map: **Tiresias**, the blind seer, tells Creon that the gods are angry and that disaster will strike his house. The chorus urges him to give in. Creon finally gives in: his brightness collapses.

*Question for the room: Creon has given in. Why is it too late?*

```voix
A comet crosses the map: Tiresias, the blind seer, tells Creon that the gods are angry, and that disaster will strike his house. The chorus urges him to give in. Creon finally gives in: his brightness collapses.
```

```ciel
comete TI "Tiresias, the seer" 84 10 angle -30
influence CH -> CR
eclat CR 3
hauteur CR -30
focus CR
```

## 8. Too late
Antigone has taken her own life in her tomb. Haemon kills himself beside her, then Queen Eurydice, his mother. Creon has kept the throne, but he has lost everything: his star almost goes out. Antigone stays right at the top.

- **A tragedy is a conflict between two legitimacies**: the law of the city and the law of the gods. Neither star is entirely wrong.
- **Power is not legitimacy**: the brightest star ended up going out, the faintest dominates the map in 3D.

*Question for the room: is Antigone right? Is Creon wrong? And today, when the law and conscience clash, which do you follow?*

```voix
Antigone has taken her own life in her tomb. Haemon kills himself beside her, then the queen, his mother. Creon has kept the throne, but he has lost everything. Antigone stays right at the top. A tragedy is a conflict between two legitimacies, the law of the city and the law of the gods. And power is not legitimacy.
```

```ciel
eclat CR 2
rotation oui
```
