# Who is really holding back?
> A small company is changing its management software. Seen from above, the project seems well supported. In 3D, you discover who is for it, who is against it, and who shapes opinion.

## 1. The project
Senior management launches the project: a new management software (ERP) for the whole company. It appoints **a project manager**, convinced and motivated.

*Question for the room: is a project wanted by senior management enough to succeed? Who else needs to be convinced?*

```voix
Senior management launches a project: a new management software for the whole company. It appoints a project manager, convinced and motivated.
```

```ciel
titre Who is really holding back?
sous-titre Star brightness: power over the project · solid line: relationship · dotted: influence · red: tension
axe support for the change (top: for · bottom: against)
etoile DG "CEO" 50 18 eclat 6 hauteur 70
etoile CP "Project manager" 50 36 eclat 3 hauteur 90
relation DG CP
focus DG CP
```

## 2. The middle managers
Between senior management and the teams, two managers. **The operations director** shines: she sits on the steering committee, and everyone thinks she backs the project. **The logistics manager** carries less weight.

*Question for the room: do managers simply pass decisions on? What could they lose with a new tool?*

```voix
Between senior management and the teams, there are two managers. The operations director shines: she sits on the steering committee, and everyone thinks she backs the project. The logistics manager carries less weight.
```

```ciel
etoile DO "Operations director" 28 34 eclat 5 hauteur -45 gauche
etoile RL "Logistics manager" 72 34 eclat 3 hauteur 35
relation DG DO
relation DG RL
relation CP DO
relation CP RL
focus DO RL
```

## 3. The teams
The people who will use the software every day: **accounting**, **logistics**, **sales**. Each team has its own culture, its habits, its home-made tools.

*Question for the room: not every team will welcome the project in the same way. Where does a team's opinion usually come from?*

```voix
Here are the people who will use the software every day: accounting, logistics and sales. Each team has its own culture, its habits, and its home-made tools.
```

```ciel
etoile EC "Accounting team" 20 64 eclat 2 hauteur -20 gauche
etoile CC "Head accountant" 20 64 eclat 5 hauteur -90 gauche masque
etoile EL "Logistics team" 76 66 eclat 2 hauteur 25
etoile ES "Sales team" 48 76 eclat 2 hauteur 45
relation DO EC
relation DO ES
relation RL EL
influence CC -> EC force 2
texte "The teams" 48 90
focus EC EL ES
```

## 4. An open tension
**The works council (CSE)**, the elected staff representatives, asks to be consulted: workload, training, job cuts? The tension with management is out in the open.

*Question for the room: open opposition can be seen and answered. But can resistance be silent?*

```voix
The works council, which represents the staff, asks to be consulted: workload, training, job cuts? The tension with management is out in the open.
```

```ciel
etoile CSE "Works council" 86 48 eclat 3 hauteur -30 couleur rouge
tension CSE DG
influence EL -> CSE
focus CSE
```

## 5. A deadline
A comet crosses the map: **the vendor of the old software** announces the end of support in eighteen months. The project becomes urgent, and the project manager gains weight.

*Question for the room: with a deadline, time becomes a player. But does everyone want to get there just as much?*

```voix
A comet crosses the map: the vendor of the old software announces the end of support in eighteen months. The project becomes urgent, and the project manager gains weight.
```

```ciel
comete ED "End of support for the old software" 62 10 angle -25
eclat CP 4
focus CP
```

## 6. What if the map wasn't flat?
The map slowly tilts. The **height** of each star is its *support for the change*. Look at the operations director… then look **beneath** the accounting team.

*Let the room describe what it sees.*

*Question for the room: beneath the accounting team, a bright star stands out, right at the bottom. Who could it be?*

```voix
What if the map wasn't flat? The height of each star is its support for the change. Look at the operations director. Then look beneath the accounting team.
```

```ciel
vue relief lente 8
focus DO EC
```

## 7. The source of opinion
It is **the head accountant**: twenty-five years with the company, she built the spreadsheets the new software will replace. She has no power over the project, but her whole team thinks as she does, and the operations director listens to her.

The operations director, for her part, is not above the plane: she approves in meetings and holds back in practice. This is **passive resistance**.

*Question for the room: to save the project, should you first convince the operations director, or the head accountant?*

```voix
It is the head accountant. Twenty-five years with the company, she built the spreadsheets the new software will replace. She has no power over the project, but her whole team thinks as she does, and the operations director listens to her. The director, for her part, approves in meetings, but holds back in practice.
```

```ciel
montre CC
influence CC -> DO
focus CC DO
```

## 8. Key takeaways
- **Formal power does not tell you who supports the change.** A bright star can hold back, a modest star can shape opinion.
- Crossing the two axes gives the **power / attitude matrix**: who can make the project succeed or fail, and which way are they pushing?
- Convince the **source**, not the voice: bring the head accountant into the project, for example as a key user.

*Question for the room: in your organisation, who would shape opinion in the face of change? Is it the person you would put on the map first?*

```voix
Formal power does not tell you who supports the change. A bright star can hold back, a modest star can shape opinion. Crossing the two gives the power and attitude matrix. To make the change succeed, convince the source, not the voice: bring the head accountant into the project.
```

```ciel
rotation oui
```
