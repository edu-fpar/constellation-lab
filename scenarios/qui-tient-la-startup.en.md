# Who really controls the start-up?
> A start-up is preparing its next funding round. Seen from above, the cap table; in 3D, who really controls the decisions.

## 1. The founders
**The founder**, who is CEO, and **her co-founder**, the CTO, together hold 60% of the shares. Their stars are the brightest on the map.

*Question for the room: with 60% of the shares, do the founders decide everything?*

```voix
The founder, who is the chief executive, and her co-founder, the chief technology officer, together hold sixty percent of the shares. Their stars are the brightest on the map.
```

```ciel
titre Who really controls the start-up?
sous-titre Star brightness: share of capital · solid line: relationship · dotted: influence · red: tension
axe real control over decisions: voting rights, veto (top: strong)
etoile F1 "Founder (CEO)" 36 44 eclat 6 hauteur 60 gauche
etoile F2 "Co-founder (CTO)" 48 60 eclat 5 hauteur 35
relation F1 F2 force 2
texte "The founders: 60%" 40 74
focus F1 F2
```

## 2. The first investors
At the very beginning, **business angels** put in money when nobody believed in it: a few percent of the shares, and a lot of advice.

*Question for the room: to grow, the start-up needs much more money. What does someone who puts in a lot ask for in return?*

```voix
At the very beginning, business angels put in money when nobody believed in it. A few percent of the shares, and a lot of advice.
```

```ciel
etoile BA "Business angels" 18 22 eclat 2 hauteur 10 gauche
etoile BAV "Angel with a veto" 18 22 eclat 2 hauteur 90 gauche masque
relation BA F1
focus BA
```

## 3. The venture capital fund
In the first round, **a venture capital fund** came in with 15% of the shares. Its star stays medium-sized: it is a minority shareholder.

*Question for the room: 15% is not much. But what else, besides shares, might it have negotiated?*

```voix
In the first round, a venture capital fund came in with fifteen percent of the shares. Its star stays medium-sized: it is a minority shareholder.
```

```ciel
etoile VC "Venture capital fund" 72 28 eclat 3 hauteur 85
relation VC F1
influence VC -> F2
focus VC
```

## 4. Funders without shares
**Bpifrance**, the French public investment bank, granted a repayable advance, and **the bank** a loan. They hold no shares, but their contracts come with conditions.

*Question for the room: and the people who work in the company, do they get a slice of the cake?*

```voix
Bpifrance, the public investment bank, granted a repayable advance, and the bank a loan. They hold no shares, but their contracts come with conditions.
```

```ciel
etoile BPI "Bpifrance" 84 56 eclat 1.5 hauteur -15
etoile BQ "Bank" 72 74 eclat 1 hauteur -35
relation BPI F1
relation BQ F1
focus BPI BQ
```

## 5. The employees
**The employees** have received stock options (BSPCE): if they stay, they will become shareholders. For now, their star is the faintest.

*Question for the room: seen from above, the map follows the cap table. But does capital tell you who can block a decision?*

```voix
The employees have received stock options: if they stay, they will become shareholders. For now, their star is the faintest.
```

```ciel
etoile SAL "Employees (options)" 30 84 eclat 1 hauteur -60 gauche
relation SAL F2
focus SAL
```

## 6. What if the map wasn't flat?
The map slowly tilts. The **height** of each star is its *real control over decisions*, as written in **the shareholders' agreement**: voting rights, board seats, veto rights.

The venture capital fund rises far above its 15%.

*Question for the room: among the business angels, one star stands out, right at the top. Why, with so little capital?*

```voix
What if the map wasn't flat? The height of each star is its real control over decisions, as written in the shareholders' agreement. The venture capital fund rises far above its fifteen percent.
```

```ciel
vue relief lente 8
focus VC BA
```

## 7. The veto
It is **a business angel** unlike the others: a former entrepreneur, he negotiated **preferred shares** at the very beginning, with a veto over any sale of the company. Two percent of the shares, and the power to say no to a buyout.

*Question for the room: what happens when a new investor arrives, with conditions of their own?*

```voix
It is a business angel unlike the others. A former entrepreneur, he negotiated preferred shares at the very beginning, with a veto over any sale of the company. Two percent of the shares, and the power to say no to a buyout.
```

```ciel
montre BAV
influence BAV -> F1 force 2
focus BAV
```

## 8. The next round
A comet crosses the map: **a new fund**, leading the next round, offers to invest a lot, on condition that it gets a board seat and its own veto. The founders are diluted: their brightness drops, and so does their control. The angel with the veto refuses these conditions.

*Question for the room: at the next round, who will still be able to say no? And what must the founders negotiate to stay in charge?*

```voix
A comet crosses the map: a new fund offers to invest a lot, on condition that it gets a board seat, and its own veto. The founders are diluted: their brightness drops, and so does their control. The angel with the veto refuses these conditions.
```

```ciel
comete LEAD "New fund, lead investor" 58 8 angle -25
eclat F1 5
eclat F2 4
hauteur F1 40
hauteur F2 15
tension BAV VC
focus F1 F2 BAV
```

## 9. Key takeaways
- **Capital is not power.** The cap table is read from above; the shareholders' agreement is read in 3D.
- The clauses that matter: **veto**, board seat, preferred shares, liquidation preference.
- Every funding round is a **negotiation over control**, not just over price.

*Question for the room: in the founder's shoes, which clause would you refuse to sign at the next round?*

```voix
Capital is not power. The cap table is read from above, the shareholders' agreement is read in 3D. Every funding round is a negotiation over control, not just over price.
```

```ciel
rotation oui
```
