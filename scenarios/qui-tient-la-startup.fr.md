# Qui tient vraiment la start-up ?
> Une start-up prépare sa prochaine levée de fonds. Vue du dessus, la table de capitalisation ; en relief, qui contrôle vraiment les décisions.

## 1. Les fondateurs
**La fondatrice**, présidente, et **son cofondateur**, directeur technique, détiennent ensemble 60 % du capital. Leurs étoiles sont les plus brillantes de la carte.

*Question pour la salle : avec 60 % du capital, les fondateurs décident-ils de tout ?*

```voix
La fondatrice, présidente, et son cofondateur, directeur technique, détiennent ensemble soixante pour cent du capital. Leurs étoiles sont les plus brillantes de la carte.
```

```ciel
titre Qui tient vraiment la start-up ?
sous-titre Éclat : part du capital · trait plein : relation · pointillé : influence · rouge : tension
axe contrôle réel des décisions : droits de vote, veto (en haut : fort)
etoile F1 "Fondatrice (présidente)" 36 44 eclat 6 hauteur 60 gauche
etoile F2 "Cofondateur (technique)" 48 60 eclat 5 hauteur 35
relation F1 F2 force 2
texte "Les fondateurs : 60 %" 40 74
focus F1 F2
```

## 2. Les premiers investisseurs
Au tout début, **des business angels** ont mis de l'argent quand personne n'y croyait : quelques pour cent du capital, et beaucoup de conseils.

*Question pour la salle : pour grandir, la start-up a besoin de beaucoup plus d'argent. Que demande, en échange, celui qui en met beaucoup ?*

```voix
Au tout début, des business angels ont mis de l'argent quand personne n'y croyait. Quelques pour cent du capital, et beaucoup de conseils.
```

```ciel
etoile BA "Business angels" 18 22 eclat 2 hauteur 10 gauche
etoile BAV "Business angel au veto" 18 22 eclat 2 hauteur 90 gauche masque
relation BA F1
focus BA
```

## 3. Le fonds de capital-risque
Au premier tour, **un fonds de capital-risque** est entré avec 15 % du capital. Son étoile reste moyenne : il est minoritaire.

*Question pour la salle : 15 %, c'est peu. Mais qu'a-t-il pu négocier d'autre que des actions ?*

```voix
Au premier tour, un fonds de capital-risque est entré avec quinze pour cent du capital. Son étoile reste moyenne : il est minoritaire.
```

```ciel
etoile VC "Fonds de capital-risque" 72 28 eclat 3 hauteur 85
relation VC F1
influence VC -> F2
focus VC
```

## 4. Les financeurs sans actions
**Bpifrance** a accordé une avance remboursable, **la banque** un prêt. Ils n'ont pas d'actions, mais leurs contrats comportent des conditions.

*Question pour la salle : et ceux qui travaillent dans l'entreprise, ont-ils une part du gâteau ?*

```voix
Bpifrance a accordé une avance remboursable, et la banque un prêt. Ils n'ont pas d'actions, mais leurs contrats comportent des conditions.
```

```ciel
etoile BPI "Bpifrance" 84 56 eclat 1.5 hauteur -15
etoile BQ "Banque" 72 74 eclat 1 hauteur -35
relation BPI F1
relation BQ F1
focus BPI BQ
```

## 5. Les salariés
**Les salariés** ont reçu des bons de souscription (BSPCE) : s'ils restent, ils deviendront actionnaires. Pour l'instant, leur étoile est la plus faible.

*Question pour la salle : vue du dessus, la carte suit la table de capitalisation. Mais le capital dit-il qui peut bloquer une décision ?*

```voix
Les salariés ont reçu des bons de souscription : s'ils restent, ils deviendront actionnaires. Pour l'instant, leur étoile est la plus faible.
```

```ciel
etoile SAL "Salariés (BSPCE)" 30 84 eclat 1 hauteur -60 gauche
relation SAL F2
focus SAL
```

## 6. Et si la carte n'était pas plate ?
La carte bascule lentement. La **hauteur** de chaque étoile, c'est son *contrôle réel des décisions*, tel que l'écrit **le pacte d'actionnaires** : droits de vote, siège au conseil, droit de veto.

Le fonds de capital-risque monte bien au-dessus de ses 15 %.

*Question pour la salle : parmi les business angels, une étoile se détache, tout en haut. Pourquoi, avec si peu de capital ?*

```voix
Et si la carte n'était pas plate ? La hauteur de chaque étoile, c'est son contrôle réel des décisions, tel que l'écrit le pacte d'actionnaires. Le fonds de capital-risque monte bien au-dessus de ses quinze pour cent.
```

```ciel
vue relief lente 8
focus VC BA
```

## 7. Le veto
C'est **un business angel** à part : ancien entrepreneur, il a négocié au tout début des **actions de préférence** avec un droit de veto sur la vente de l'entreprise. Deux pour cent du capital, et le pouvoir de dire non à un rachat.

*Question pour la salle : que se passe-t-il quand un nouvel investisseur arrive, avec ses propres conditions ?*

```voix
C'est un business angel à part. Ancien entrepreneur, il a négocié au tout début des actions de préférence, avec un droit de veto sur la vente de l'entreprise. Deux pour cent du capital, et le pouvoir de dire non à un rachat.
```

```ciel
montre BAV
influence BAV -> F1 force 2
focus BAV
```

## 8. Le prochain tour
Une comète traverse la carte : **un nouveau fonds**, chef de file du prochain tour, propose d'investir beaucoup, à condition d'obtenir un siège au conseil et son propre veto. Les fondateurs sont dilués : leur éclat baisse, leur contrôle aussi. Le business angel au veto refuse ces conditions.

*Question pour la salle : à la prochaine levée, qui pourra encore dire non ? Et que doivent négocier les fondateurs pour garder la main ?*

```voix
Une comète traverse la carte : un nouveau fonds propose d'investir beaucoup, à condition d'obtenir un siège au conseil, et son propre veto. Les fondateurs sont dilués : leur éclat baisse, et leur contrôle aussi. Le business angel au veto refuse ces conditions.
```

```ciel
comete LEAD "Nouveau fonds, chef de file" 58 8 angle -25
eclat F1 5
eclat F2 4
hauteur F1 40
hauteur F2 15
tension BAV VC
focus F1 F2 BAV
```

## 9. Ce qu'on retient
- **Le capital n'est pas le pouvoir.** La table de capitalisation se lit du dessus ; le pacte d'actionnaires se lit en relief.
- Les clauses qui comptent : **veto**, siège au conseil, actions de préférence, liquidation préférentielle.
- Chaque levée de fonds est une **négociation sur le contrôle**, pas seulement sur le prix.

*Question pour la salle : à la place de la fondatrice, quelle clause refuseriez-vous de signer au prochain tour ?*

```voix
Le capital n'est pas le pouvoir. La table de capitalisation se lit du dessus, le pacte d'actionnaires se lit en relief. Chaque levée de fonds est une négociation sur le contrôle, pas seulement sur le prix.
```

```ciel
rotation oui
```
