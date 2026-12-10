# Julius Caesar: who leads the plot?
> Shakespeare's tragedy as a star map. Seen from above, Brutus leads the conspirators; in 3D, we discover who pushed him, then how one speech turns the crowd.

## 1. Caesar at the summit
Rome, 44 BC. **Julius Caesar** returns victorious; the people cheer him, and he is offered the crown. He refuses it three times, but the Republic fears a king.

*Question for the room: Caesar is at the summit, loved by the people. Who in Rome might be afraid of him?*

```voix
Rome, forty-four years before the common era. Julius Caesar returns victorious. The people cheer him, and he is offered the crown. He refuses it three times, but the Republic fears a king.
```

```ciel
titre Julius Caesar: who leads the plot?
sous-titre Star brightness: power · solid line: bond · dotted: influence · red: conflict
axe sincere loyalty to the Republic (top) or personal interest (bottom)
etoile CE "Julius Caesar" 50 24 eclat 7 hauteur -20
etoile PE "The people of Rome" 38 84 eclat 4 hauteur 0
relation CE PE force 2
texte "Rome" 82 92
focus CE PE
```

## 2. The senators
Among the senators is **Brutus**: respected by all, Caesar's friend, devoted to the Republic. Around him, other worried senators, such as **Casca**.

*Question for the room: Brutus is loved by Caesar and respected by all. Why would he betray him?*

```voix
Among the senators is Brutus: respected by all, Caesar's friend, devoted to the Republic. Around him, other worried senators, such as Casca.
```

```ciel
etoile BR "Brutus" 28 46 eclat 4 hauteur 90 gauche
etoile CA "Cassius" 28 46 eclat 5 hauteur -50 gauche masque
etoile CS "Casca" 16 64 eclat 2 hauteur -20 gauche
relation BR CE
relation BR CS
focus BR CS
```

## 3. The letters
One night, Brutus finds letters thrown in at his window: Rome is calling him, Rome is counting on him to save it from a tyrant. They seem to come from different citizens. A very strong influence comes from **beneath** his star.

*Question for the room: who wrote these letters? Let them search.*

```voix
One night, Brutus finds letters thrown in at his window: Rome is calling him, Rome is counting on him to save it from a tyrant. They seem to come from different citizens. And a very strong influence comes from beneath his star.
```

```ciel
influence CA -> BR force 3
influence CA -> CS
focus BR
```

## 4. The Ides of March
On the fifteenth of March, in the Senate, the conspirators stab Caesar. Brutus strikes the last blow. The conspirators hold Rome. They allow **Mark Antony**, Caesar's loyal friend, to speak at his funeral.

*Question for the room: is letting Mark Antony speak to the crowd a mistake?*

```voix
On the fifteenth of March, the Ides of March, in the Senate, the conspirators stab Caesar. Brutus strikes the last blow. The conspirators hold Rome. And they allow Mark Antony, Caesar's loyal friend, to speak at his funeral.
```

```ciel
coupe BR CE
tension BR CE force 3
tension CS CE force 2
eclat CE 1
eclat BR 6
etoile AN "Mark Antony" 84 42 eclat 3 hauteur -45
relation AN CE force 2
focus BR AN
```

## 5. What if the map wasn't flat?
The map slowly tilts. The **height** of each star is its *sincere loyalty to the Republic*, or its personal interest.

Brutus is right at the top: he killed his friend for Rome, not for himself. Caesar and Mark Antony are lower down.

*Question for the room: beneath Brutus, a star stands out, much lower. Who was really leading the plot?*

```voix
What if the map wasn't flat? The height of each star is its sincere loyalty to the Republic, or its personal interest. Brutus is right at the top: he killed his friend for Rome, not for himself. But beneath Brutus, a star stands out, much lower.
```

```ciel
vue relief lente 8
focus BR
```

## 6. Cassius
It is **Cassius**. Jealous of Caesar, he came up with the plot. He knew he needed Brutus: without his name, the murder would be a crime; with it, it became an act for the Republic. It was Cassius who wrote the letters.

*Question for the room: the conspirators hold power, but who holds the crowd?*

```voix
It is Cassius. Jealous of Caesar, he came up with the plot. He knew he needed Brutus: without his name, the murder would be a crime. With it, it became an act for the Republic. It was Cassius who wrote the letters.
```

```ciel
montre CA
relation CA BR
focus CA BR
```

## 7. The speech
A comet crosses the map: **Mark Antony's speech**. "Brutus is an honourable man," he repeats… until the line becomes an accusation. He reads Caesar's will, which leaves his gardens to the people. The crowd turns against the conspirators, who flee Rome.

*Question for the room: the crowd changed sides after a single speech. What tipped it over: the arguments, or the emotion?*

```voix
A comet crosses the map: Mark Antony's speech. Brutus is an honourable man, he repeats, until the line becomes an accusation. He reads Caesar's will, which leaves his gardens to the people. The crowd turns against the conspirators, who flee Rome.
```

```ciel
comete DI "Mark Antony's speech" 86 12 angle -25
relation AN PE force 3
tension PE BR force 2
tension PE CA
eclat AN 6
eclat PE 6
eclat BR 2
eclat CA 2
focus AN PE
```

## 8. Philippi
Mark Antony joins forces with **Octavius**, Caesar's adopted son. At Philippi, their armies defeat the conspirators. Cassius, then Brutus, take their own lives. Over Brutus's body, Mark Antony says he was the noblest Roman of them all: the only one who acted for Rome.

*Question for the room: the conspirators wanted to save the Republic. Who, on the map, comes out the winner?*

```voix
Mark Antony joins forces with Octavius, Caesar's adopted son. At Philippi, their armies defeat the conspirators. Cassius, then Brutus, take their own lives. Over Brutus's body, Mark Antony says he was the noblest Roman of them all: the only one who acted for Rome.
```

```ciel
etoile OC "Octavius" 86 30 eclat 5 hauteur -60
relation OC AN
eclat CA 1
eclat BR 1
eclat OC 6
focus OC AN BR
```

## 9. Key takeaways
- **The one who strikes is not always the one who wanted the blow.** Seen from above, Brutus leads the plot; in 3D, Cassius is its source.
- A manipulator needs a sincere man: **Brutus's nobility is Cassius's weapon.**
- **The crowd is a star whose brightness changes**: one speech is enough to turn it. And the Republic they wanted to save ends with an emperor: Octavius will become Augustus.

*Question for the room: was Brutus right to kill Caesar? And what speech, today, has turned a crowd?*

```voix
The one who strikes is not always the one who wanted the blow. Seen from above, Brutus leads the plot; in 3D, Cassius is its source. A manipulator needs a sincere man: Brutus's nobility is Cassius's weapon. And the crowd is a star whose brightness changes: one speech is enough to turn it.
```

```ciel
rotation oui
```
