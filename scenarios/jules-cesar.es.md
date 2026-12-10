# Julio César: ¿quién dirige la conjura?
> La tragedia de Shakespeare como mapa del cielo. Visto desde arriba, Bruto dirige a los conjurados; en relieve, se descubre quién lo empujó, y después cómo un discurso pone a la multitud en contra.

## 1. César en la cumbre
Roma, año 44 antes de nuestra era. **Julio César** vuelve victorioso; el pueblo lo aclama, le ofrecen la corona. La rechaza tres veces, pero la República tiene miedo de un rey.

*Pregunta para la sala: César está en la cumbre, querido por el pueblo. ¿Quién, en Roma, puede tenerle miedo?*

```voix
Roma, cuarenta y cuatro años antes de nuestra era. Julio César vuelve victorioso. El pueblo lo aclama, y le ofrecen la corona. La rechaza tres veces, pero la República tiene miedo de un rey.
```

```ciel
titre Julio César: ¿quién dirige la conjura?
sous-titre Brillo de la estrella: poder · línea continua: vínculo · punteado: influencia · rojo: conflicto
axe fidelidad sincera a la República (arriba) o interés personal (abajo)
etoile CE "Julio César" 50 24 eclat 7 hauteur -20
etoile PE "El pueblo de Roma" 38 84 eclat 4 hauteur 0
relation CE PE force 2
texte "Roma" 82 92
focus CE PE
```

## 2. Los senadores
Entre los senadores está **Bruto**: respetado por todos, amigo de César, fiel a la República. A su alrededor, otros senadores inquietos, como **Casca**.

*Pregunta para la sala: Bruto es querido por César y respetado por todos. ¿Por qué iba a traicionarlo?*

```voix
Entre los senadores está Bruto: respetado por todos, amigo de César, fiel a la República. A su alrededor, otros senadores inquietos, como Casca.
```

```ciel
etoile BR "Bruto" 28 46 eclat 4 hauteur 90 gauche
etoile CA "Casio" 28 46 eclat 5 hauteur -50 gauche masque
etoile CS "Casca" 16 64 eclat 2 hauteur -20 gauche
relation BR CE
relation BR CS
focus BR CS
```

## 3. Las cartas
Una noche, Bruto encuentra unas cartas lanzadas por su ventana: Roma lo llama, Roma cuenta con él para salvarla de un tirano. Parecen venir de ciudadanos distintos. Una influencia muy fuerte sale de **debajo** de su estrella.

*Pregunta para la sala: ¿quién escribió esas cartas? Deje que la sala busque.*

```voix
Una noche, Bruto encuentra unas cartas lanzadas por su ventana: Roma lo llama, Roma cuenta con él para salvarla de un tirano. Parecen venir de ciudadanos distintos. Y una influencia muy fuerte sale de debajo de su estrella.
```

```ciel
influence CA -> BR force 3
influence CA -> CS
focus BR
```

## 4. Los idus de marzo
El 15 de marzo, en el Senado, los conjurados apuñalan a César. Bruto da el último golpe. Los conjurados dominan Roma. Dejan que **Marco Antonio**, el amigo fiel de César, hable en su funeral.

*Pregunta para la sala: dejar que Marco Antonio hable a la multitud, ¿es un error?*

```voix
El quince de marzo, en el Senado, los conjurados apuñalan a César. Bruto da el último golpe. Los conjurados dominan Roma. Y dejan que Marco Antonio, el amigo fiel de César, hable en su funeral.
```

```ciel
coupe BR CE
tension BR CE force 3
tension CS CE force 2
eclat CE 1
eclat BR 6
etoile AN "Marco Antonio" 84 42 eclat 3 hauteur -45
relation AN CE force 2
focus BR AN
```

## 5. ¿Y si el mapa no fuera plano?
El mapa se inclina lentamente. La **altura** de cada estrella es su *fidelidad sincera a la República*, o su interés personal.

Bruto está arriba del todo: mató a su amigo por Roma, no por él mismo. César y Marco Antonio están más abajo.

*Pregunta para la sala: debajo de Bruto se distingue una estrella, mucho más abajo. ¿Quién dirigía de verdad la conjura?*

```voix
¿Y si el mapa no fuera plano? La altura de cada estrella es su fidelidad sincera a la República, o su interés personal. Bruto está arriba del todo: mató a su amigo por Roma, no por él mismo. Pero debajo de Bruto se distingue una estrella, mucho más abajo.
```

```ciel
vue relief lente 8
focus BR
```

## 6. Casio
Es **Casio**. Celoso de César, tuvo la idea de la conjura. Sabía que necesitaba a Bruto: sin su nombre, el asesinato sería un crimen; con él, se convertía en un acto por la República. Fue Casio quien escribió las cartas.

*Pregunta para la sala: los conjurados tienen el poder, pero ¿quién tiene a la multitud?*

```voix
Es Casio. Celoso de César, tuvo la idea de la conjura. Sabía que necesitaba a Bruto: sin su nombre, el asesinato sería un crimen. Con él, se convertía en un acto por la República. Fue Casio quien escribió las cartas.
```

```ciel
montre CA
relation CA BR
focus CA BR
```

## 7. El discurso
Un cometa atraviesa el mapa: **el discurso de Marco Antonio**. «Bruto es un hombre honorable», repite… hasta que la frase se convierte en una acusación. Lee el testamento de César, que lega sus jardines al pueblo. La multitud se vuelve contra los conjurados, que huyen de Roma.

*Pregunta para la sala: la multitud ha cambiado de bando con un solo discurso. ¿Qué la hizo cambiar: los argumentos o la emoción?*

```voix
Un cometa atraviesa el mapa: el discurso de Marco Antonio. Bruto es un hombre honorable, repite, hasta que la frase se convierte en una acusación. Lee el testamento de César, que lega sus jardines al pueblo. La multitud se vuelve contra los conjurados, que huyen de Roma.
```

```ciel
comete DI "El discurso de Marco Antonio" 86 12 angle -25
relation AN PE force 3
tension PE BR force 2
tension PE CA
eclat AN 6
eclat PE 6
eclat BR 2
eclat CA 2
focus AN PE
```

## 8. Filipos
Marco Antonio se alía con **Octavio**, el hijo adoptivo de César. En Filipos, sus ejércitos vencen a los de los conjurados. Casio, y después Bruto, se quitan la vida. Ante el cuerpo de Bruto, Marco Antonio dice que era el más noble de todos: el único que actuó por Roma.

*Pregunta para la sala: los conjurados querían salvar la República. ¿Quién, en el mapa, sale vencedor?*

```voix
Marco Antonio se alía con Octavio, el hijo adoptivo de César. En Filipos, sus ejércitos vencen a los de los conjurados. Casio, y después Bruto, se quitan la vida. Ante el cuerpo de Bruto, Marco Antonio dice que era el más noble de todos: el único que actuó por Roma.
```

```ciel
etoile OC "Octavio" 86 30 eclat 5 hauteur -60
relation OC AN
eclat CA 1
eclat BR 1
eclat OC 6
focus OC AN BR
```

## 9. Lo que hay que recordar
- **Quien golpea no es siempre quien quiso el golpe.** Visto desde arriba, Bruto dirige la conjura; en relieve, Casio es su origen.
- Un manipulador necesita a un hombre sincero: **la nobleza de Bruto es el arma de Casio.**
- **La multitud es una estrella que cambia de brillo**: basta un discurso para hacerla cambiar de bando. Y la República que se quería salvar termina con un emperador: Octavio se convertirá en Augusto.

*Pregunta para la sala: ¿hizo bien Bruto en matar a César? Y hoy, ¿qué discurso ha hecho cambiar de bando a una multitud?*

```voix
Quien golpea no es siempre quien quiso el golpe. Visto desde arriba, Bruto dirige la conjura; en relieve, Casio es su origen. Un manipulador necesita a un hombre sincero: la nobleza de Bruto es el arma de Casio. Y la multitud es una estrella que cambia de brillo: basta un discurso para hacerla cambiar de bando.
```

```ciel
rotation oui
```
