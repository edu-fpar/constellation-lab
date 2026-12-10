# Antígona: dos leyes
> La tragedia de Sófocles como mapa del cielo. Visto desde arriba, el poder del rey; en relieve, lo que cada cual pone por encima de todo.

## 1. Creonte, rey de Tebas
Los dos hermanos de Antígona, Eteocles y Polinices, se han matado el uno al otro por el trono de Tebas. **Creonte**, su tío, se convierte en rey. Su primer decreto: Eteocles tendrá funerales; Polinices, que atacó la ciudad, quedará sin sepultura.

*Pregunta para la sala: un rey que acaba de tomar el poder, ¿puede permitirse ceder?*

```voix
Los dos hermanos de Antígona se han matado el uno al otro por el trono de Tebas. Creonte, su tío, se convierte en rey. Su primer decreto: uno de los hermanos tendrá funerales, el otro, que atacó la ciudad, quedará sin sepultura.
```

```ciel
titre Antígona: dos leyes
sous-titre Brillo de la estrella: poder político · línea continua: vínculo · punteado: influencia · rojo: conflicto
axe fidelidad a las leyes divinas y a la familia (arriba) o a la ley de la ciudad (abajo)
etoile CR "Creonte" 50 28 eclat 7 hauteur -85
texte "Tebas" 50 10
focus CR
```

## 2. Las dos hermanas
**Antígona** decide enterrar a su hermano a pesar del decreto. Su hermana **Ismene** se niega a ayudarla: tiene miedo y no quiere desafiar al rey. El conflicto entre Antígona y Creonte es total.

*Pregunta para la sala: Ismene elige obedecer. ¿Quién más, alrededor de Creonte, podría sentirse dividido entre los dos?*

```voix
Antígona decide enterrar a su hermano, a pesar del decreto. Su hermana Ismene se niega a ayudarla: tiene miedo, y no quiere desafiar al rey. El conflicto entre Antígona y Creonte es total.
```

```ciel
etoile AN "Antígona" 26 62 eclat 1 hauteur 95 gauche
etoile IS "Ismene" 36 80 eclat 1 hauteur 5 gauche
relation AN IS
tension AN CR force 3
focus AN IS
```

## 3. El hijo del rey
**Hemón**, hijo de Creonte, está prometido con Antígona. Viene a interceder ante su padre: la ciudad, dice, piensa de otra manera que el rey, pero no se atreve a decirlo.

*Pregunta para la sala: Hemón habla en nombre de la ciudad. ¿Quién es esa ciudad? ¿Y por qué calla?*

```voix
Hemón, hijo de Creonte, está prometido con Antígona. Viene a interceder ante su padre: la ciudad, dice, piensa de otra manera que el rey, pero no se atreve a decirlo.
```

```ciel
etoile HE "Hemón" 66 60 eclat 3 hauteur 30
etoile PEU "El pueblo de Tebas" 66 60 eclat 4 hauteur 75 masque
relation HE CR
relation HE AN force 2
influence PEU -> HE
focus HE
```

## 4. El coro
**El coro de ancianos de Tebas** rodea al rey. Lo aconseja, lo apoya al principio y comenta la acción para el público.

*Pregunta para la sala: el coro sigue al rey. Pero el mapa visto desde arriba, ¿muestra lo que cada cual pone por encima de todo?*

```voix
El coro de ancianos de Tebas rodea al rey. Lo aconseja, lo apoya al principio, y comenta la acción para el público.
```

```ciel
etoile CH "El coro de ancianos" 76 34 eclat 3 hauteur -35
relation CH CR
focus CH
```

## 5. ¿Y si el mapa no fuera plano?
El mapa se inclina lentamente. La **altura** de cada estrella es su fidelidad *a las leyes divinas y a la familia* (arriba) o *a la ley de la ciudad* (abajo).

Antígona, casi apagada, está arriba del todo. Creonte, el más brillante, está abajo del todo. Ismene se queda entre los dos.

*Pregunta para la sala: debajo de Hemón se distingue una estrella, más alta que él. ¿Quién habla a través de él?*

```voix
¿Y si el mapa no fuera plano? La altura de cada estrella es su fidelidad a las leyes divinas y a la familia, arriba, o a la ley de la ciudad, abajo. Antígona, casi apagada, está arriba del todo. Creonte, el más brillante, está abajo del todo.
```

```ciel
vue relief lente 8
focus AN CR
```

## 6. La voz que calla
Es **el pueblo de Tebas**. Compadece a Antígona y juzga que ha obrado bien, pero tiene miedo del rey: solo habla por boca de Hemón. Padre e hijo se enfrentan.

*Pregunta para la sala: ni su sobrina, ni su hijo, ni el pueblo hacen cambiar de opinión a Creonte. ¿Qué voz, venida de otra parte, podría lograrlo?*

```voix
Es el pueblo de Tebas. Compadece a Antígona, y juzga que ha obrado bien, pero tiene miedo del rey: solo habla por boca de Hemón. Padre e hijo se enfrentan.
```

```ciel
montre PEU
tension HE CR force 2
focus PEU HE
```

## 7. El adivino
Un cometa atraviesa el mapa: **Tiresias**, el adivino ciego, anuncia a Creonte que los dioses están irritados y que la desgracia caerá sobre su casa. El coro lo empuja a ceder. Creonte cede por fin: su brillo se desploma.

*Pregunta para la sala: Creonte ha cedido. ¿Por qué es demasiado tarde?*

```voix
Un cometa atraviesa el mapa: Tiresias, el adivino ciego, anuncia a Creonte que los dioses están irritados, y que la desgracia caerá sobre su casa. El coro lo empuja a ceder. Creonte cede por fin: su brillo se desploma.
```

```ciel
comete TI "Tiresias, el adivino" 84 10 angle -30
influence CH -> CR
eclat CR 3
hauteur CR -30
focus CR
```

## 8. Demasiado tarde
Antígona se ha quitado la vida en su tumba. Hemón se mata junto a ella, y después la reina Eurídice, su madre. Creonte ha conservado el trono, pero lo ha perdido todo: su estrella casi se apaga. Antígona, en cambio, sigue arriba del todo.

- **Una tragedia es un conflicto entre dos legitimidades**: la ley de la ciudad y la ley de los dioses. Ninguna de las dos estrellas está del todo equivocada.
- **El poder no es la legitimidad**: la estrella más brillante acabó apagándose, la más débil domina el mapa en relieve.

*Pregunta para la sala: ¿tiene razón Antígona? ¿Está equivocado Creonte? Y hoy, cuando la ley y la conciencia se oponen, ¿a cuál sigue usted?*

```voix
Antígona se ha quitado la vida en su tumba. Hemón se mata junto a ella, y después la reina, su madre. Creonte ha conservado el trono, pero lo ha perdido todo. Antígona, en cambio, sigue arriba del todo. Una tragedia es un conflicto entre dos legitimidades, la ley de la ciudad y la ley de los dioses. Y el poder no es la legitimidad.
```

```ciel
eclat CR 2
rotation oui
```
