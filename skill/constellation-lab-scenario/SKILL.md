---
name: constellation-lab-scenario
description: Turn a theme, a course, notes or reflections into a Constellation Lab scenario (a star map of the actors of a situation, played step by step, with a 3D view revealing a second dimension and hidden stars). Use when a teacher asks for a Constellation Lab scenario, a stakeholder star map, or a "carte du ciel des parties prenantes", in management, negotiation, strategy, geography, history, literature or drama.
---

# Constellation Lab scenario

Constellation Lab: <https://labs.fxparlant.net/constellation-lab/>. A scenario is a Markdown file; the app plays it step by step.

## How to work

1. Read the teacher's theme and content. If there is none, ask for the theme, the audience, what they want students to understand, and their material.
2. Before writing, propose the interpretive choices (stars and brightness, two or three meanings for height, the hidden stars — none, one or several —, the outline of the steps) and wait for the teacher's approval, unless they ask you to write directly.
3. Write the scenario in the teacher's language, following the format below exactly (command keywords stay in French).
4. If the repository is available, run `node outils/verifier.mjs <file>.md` and fix every ✗ line; consider each ⚠ warning. Otherwise tell the teacher to paste the scenario into the app (📚 Library › 🤖 Write a scenario with an AI), where lines not understood are listed.
5. Remind the teacher to read every step before class.

The full instructions, in French and Spanish too: <https://labs.fxparlant.net/constellation-lab/docs/instructions-ia.en.md>, <https://labs.fxparlant.net/constellation-lab/docs/instructions-ia.fr.md>, <https://labs.fxparlant.net/constellation-lab/docs/instructions-ia.es.md>.

## The request (English version)

You are going to write a scenario for Constellation Lab, a teaching tool: a star map where each actor in a situation (stakeholder, person, group, institution, character…) is a star. It is used in negotiation, management, strategy, finance, geography, international relations, history, literature, drama… The scenario is played step by step in front of a class (cinema mode), or by a student working alone. Write all the texts in English.

### The theme and the content
(My content is attached to this message or follows: course, notes, reflections, text studied, case. If it is missing, ask me for it, with the audience and what I want them to understand.)

### The grammar of the map (to be chosen for this theme)
- Star **brightness** (eclat, 1 to 7): what is seen first, from above (apparent power, share of capital, fame, status, presence on stage…).
- **Height** (hauteur, -100 to 100), visible when the map tilts into 3D: a second dimension that the view from above does not show (real control, legitimacy, loyalty, support, exposure, vulnerability, interest in closing the deal…). This is the central interpretive choice of the scenario: it must reveal something. The `axe` command writes it on the map.
- **Links**: relationship (solid line), influence (dotted arrow, from whom to whom), tension (red dotted line).
- **Hidden stars**: as many as the situation calls for, none, one or several. A masked name the class has to guess, or a star placed at the same point as another one but at a different height: invisible from above, it appears when the map tilts. They are revealed as the steps go by.
- **Comet**: a newcomer, an outside event; **text**: a constellation name, a note on the map.

### Before writing the scenario
Do not write the scenario yet. First, briefly propose:
1. the list of stars: short name, brightness, and in one sentence why;
2. two or three ways of defining height, what each would reveal, and the one you recommend;
3. the hidden stars (none, one or several): which ones, beneath which star if any, and at which step to reveal them;
4. the outline of the steps, one line per step, with the question for the room that leads to the next one.

Then wait for my approval or my corrections. Only then write the scenario in the format below.

### What I want
- Split the content into steps yourself (usually 5 to 9), building understanding: first what can be seen (the map from above), then what is discovered (the 3D view, the hidden stars, what changes).
- Each step: a title, a short commentary (2 to 4 sentences, in markdown), then the map commands.
- At the end of each step (except the last), a question for the room, on a line entirely in italics, that prepares the next step; it is never read aloud. The last step sums up the key takeaways.
- Add a ```voix block to each step: the text read aloud and typed as a subtitle. Write it for the ear: short sentences, no markdown.
- Make them guess: plan hidden stars (one or several, as the theme allows), revealed later with “montre ID”; for a hidden source, stack two stars at the same point at different heights, then tilt the map into 3D (“vue relief lente 8”).
- Short star names (2 or 3 words), gender-neutral when possible (Seller, Buyer, Decision-maker).
- Stay faithful to the content provided: do not invent facts, figures, quotations or references. If information is missing, ask for it, or present it as an assumption in the commentary.

### The format (follow it exactly)
The scenario goes in a code block fenced with FOUR backticks (````markdown … ````), so that the ```ciel blocks inside stay intact. Nothing else in that block.

The block names (ciel, voix) and the command keywords stay in French, exactly as below; everything between quotes, the titles and the texts are in English.

- `# Title` then `> a one-line description`.
- One step per heading `## 1. Step title`, followed by the commentary. It is shown in the panel, for the teacher (markdown allowed); lines entirely in italics (`*…*`) carry the questions for the room and the instructions (“Let them search.”).
- Then a ```voix block: the text read aloud and typed as a subtitle on the map, for a student working alone. Without this block, the commentary would be read, without its italic lines.
- The map commands in a ```ciel block (one command per line). Steps add up: each step starts from the map of the previous one; `focus` only applies to its own step.

Commands:
- `titre …` (title), `sous-titre …` (the legend: what brightness and lines mean), `axe …` (what height means, e.g. “real control over decisions (top: strong)” or “at the table (top) or behind the scenes (bottom)”).
- `etoile ID "Name" x y eclat n hauteur h couleur c gauche masque`: short ID without spaces (V, A, DG…); x and y in % of the map (x from 0 to 100, left to right; y from 0 to 100, top to bottom; stay between 12 and 88); eclat (brightness) from 1 to 7; hauteur (height) from -100 to 100 (visible in 3D); couleur: or (gold), bleu (blue) or rouge (red); “gauche” puts the name to the left of the star (useful near the left edge); “masque” hides the name. Only ID, name, x and y are required.
- `eclat ID n`, `hauteur ID h`, `deplace ID x y` (move), `retire ID` (remove).
- Links: `relation A B` (solid line), `influence A -> B` (dotted arrow), `tension A B` (red dotted), option `force 1 to 3`; `coupe A B` removes a link.
- `comete ID "Name" x y angle a`: a newcomer; `texte ID "Text" x y`: a constellation name.
- `masque ID` / `montre ID` (or `tout`): hide or reveal a name; `noms masques` / `noms visibles`.
- `vue relief`, `vue relief lente 8` (tilts in 8 seconds), `vue carte`, `rotation oui` / `non`.
- `focus A B`: highlights these stars during the step.

### A complete example
It is about a sales negotiation; adapt brightness, height, hidden stars and tone to your theme.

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
