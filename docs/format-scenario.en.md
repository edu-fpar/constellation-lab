# Constellation Lab: scenario format

A scenario is a Markdown text file (`.md`): open it or paste it in the app (📚 Library), which plays it step by step. To have an AI write it, see [instructions-ia.en.md](instructions-ia.en.md).

The block names (ciel, voix) and the command keywords stay in French, exactly as below; everything between quotes, the titles and the texts are in English.

## Structure

- `# Title` then `> a one-line description`.
- One step per heading `## 1. Step title`, followed by the commentary. It is shown in the panel, for the teacher (markdown allowed); lines entirely in italics (`*…*`) carry the questions for the room and the instructions (“Let them search.”).
- Then a ```voix block: the text read aloud and typed as a subtitle on the map, for a student working alone. Without this block, the commentary would be read, without its italic lines.
- The map commands in a ```ciel block (one command per line). Steps add up: each step starts from the map of the previous one; `focus` only applies to its own step.

## Commands

- `titre …` (title), `sous-titre …` (the legend: what brightness and lines mean), `axe …` (what height means, e.g. “real control over decisions (top: strong)” or “at the table (top) or behind the scenes (bottom)”).
- `etoile ID "Name" x y eclat n hauteur h couleur c gauche masque`: short ID without spaces (V, A, DG…); x and y in % of the map (x from 0 to 100, left to right; y from 0 to 100, top to bottom; stay between 12 and 88); eclat (brightness) from 1 to 7; hauteur (height) from -100 to 100 (visible in 3D); couleur: or (gold), bleu (blue) or rouge (red); “gauche” puts the name to the left of the star (useful near the left edge); “masque” hides the name. Only ID, name, x and y are required.
- `eclat ID n`, `hauteur ID h`, `deplace ID x y` (move), `retire ID` (remove).
- Links: `relation A B` (solid line), `influence A -> B` (dotted arrow), `tension A B` (red dotted), option `force 1 to 3`; `coupe A B` removes a link.
- `comete ID "Name" x y angle a`: a newcomer; `texte ID "Text" x y`: a constellation name.
- `masque ID` / `montre ID` (or `tout`): hide or reveal a name; `noms masques` / `noms visibles`.
- `vue relief`, `vue relief lente 8` (tilts in 8 seconds), `vue carte`, `rotation oui` / `non`.
- `focus A B`: highlights these stars during the step.

## A complete example

````markdown
# The hidden sources
> Seen from above, the seller and the buyer shine. In 3D, you discover where the light really comes from.

## 1. Face to face
The seller and the buyer face each other. Two stars shine on the map.

*Question for the room: in this negotiation, who has the power?*

```voix
On the selling side and the buying side, two people face each other. Two stars shine on the map. In this negotiation, who has the power?
```

```ciel
titre The hidden sources
sous-titre Star brightness: radiance · solid line: relationship · dotted: influence
axe at the table (top) or behind the scenes (bottom)
etoile V "Seller" 32 52 eclat 2.5 hauteur 45 gauche
etoile VD "Their management" 32 52 eclat 7 hauteur -70 gauche masque
etoile A "Buyer" 68 52 eclat 2.5 hauteur 45
etoile DG "Decision-maker" 68 52 eclat 7 hauteur -70 masque
relation V A
focus V A
```

## 2. The selling side and its circle
Around the seller, two people are under influence: the **lawyer** and the **sales rep**.

It really looks as if their light comes from the star at the table…

```voix
On the selling side, two people orbit around the seller: the lawyer and the sales rep. It really looks as if their light comes from the seller.
```

```ciel
etoile VJ "Lawyer" 18 35 eclat 2 hauteur 10 gauche
etoile VC "Sales rep" 20 72 eclat 2 hauteur 20 gauche
influence VD -> VJ
influence VD -> VC
```

## 3. The buying side and its circle
Opposite, the same thing: the **controller** and the **user** seem to revolve around the buyer.

*Let the room describe the map before moving on.*

```voix
Opposite, the same thing: the controller and the user seem to revolve around the buyer. It really looks as if all the influence comes from the two people at the table.
```

```ciel
etoile CG "Controller" 82 35 eclat 2 hauteur 10
etoile UF "User" 80 72 eclat 2 hauteur 20
influence DG -> CG
influence DG -> UF
```

## 4. What if the map wasn't flat?
The map slowly tilts. Look **beneath** each of the two stars at the table.

*What can you see? Who are these two points? Let them search.*

```voix
What if the map wasn't flat? Look beneath each of the two stars at the table. What can you see? Who are these two points?
```

```ciel
vue relief lente 8
```

## 5. The selling side: their management
The light did not come from the seller. It came from **their management**, behind the scenes: they set the margins and influence the whole circle.

```voix
The light did not come from the seller. It came from their management, behind the scenes. They set the margins, and they influence the whole circle.
```

```ciel
montre VD
relation V VD
focus VD V
```

## 6. The buying side: who decides
The same thing opposite: the buyer does the talking, but **the decision-maker** never comes to the table. They are the ones shining on the controller and the user.

```voix
The same thing opposite. The buyer does the talking, but the person who decides never comes to the table. They are the ones shining on the controller and the user.
```

```ciel
montre DG
relation A DG
focus DG A
```

## 7. Key takeaways
- **The one who speaks is not always the one who shines.** Seen from the table, the map is flat: you mistake the voice for the source.
- Before negotiating, look for the source: **who decides?** Who sets the margins? Who can say no after the meeting?
- In Nego Manga, this is the **“Who decides?”** token.

```voix
The one who speaks is not always the one who shines. Seen from the table, the map is flat: you mistake the voice for the source. Before negotiating, look for the source. Who decides? Who sets the margins? Who can say no after the meeting?
```

```ciel
rotation oui
```
````

Check a file: `node outils/verifier.mjs my-scenario.md`.
