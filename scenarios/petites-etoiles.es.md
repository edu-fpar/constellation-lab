# Las estrellas pequeñas
> Una conferencia sobre el clima (COP) negocia un fondo para pérdidas y daños. Vista desde arriba, las grandes potencias; en relieve, quienes más tienen que perder.

## 1. Los grandes emisores
Tres estrellas dominan el mapa: **China**, **Estados Unidos** y **la Unión Europea**. Son los mayores emisores de gases de efecto invernadero y las mayores economías. Entre China y Estados Unidos, la rivalidad es abierta.

*Simplificación pedagógica: los brillos y las alturas dan órdenes de magnitud, no mediciones.*

*Pregunta para la sala: quienes más emiten, ¿son quienes deciden el acuerdo? ¿Quién tiene el mazo al final de una COP?*

```voix
Tres estrellas dominan el mapa: China, Estados Unidos y la Unión Europea. Son los mayores emisores, y las mayores economías. Entre China y Estados Unidos, la rivalidad es abierta.
```

```ciel
titre Las estrellas pequeñas
sous-titre Brillo de la estrella: peso diplomático y económico · línea continua: relación · punteado: influencia · rojo: tensión
axe vulnerabilidad al cambio climático (arriba: muy expuesto)
etoile CN "China" 22 32 eclat 7 hauteur -10 gauche
etoile US "Estados Unidos" 78 28 eclat 7 hauteur -35
etoile UE "Unión Europea" 50 18 eclat 5 hauteur -25
tension CN US
relation UE CN
relation UE US
focus CN US UE
```

## 2. La presidencia y el petróleo
En el centro, **la presidencia de la COP** dirige los debates y propone los textos. A un lado, **un gran país petrolero** defiende sus exportaciones, en tensión con la Unión Europea.

*Pregunta para la sala: una COP decide por consenso, cada país puede bloquear el texto. Entonces, ¿cuentan los países más pequeños?*

```voix
En el centro, la presidencia de la COP dirige los debates y propone los textos. A un lado, un gran país petrolero defiende sus exportaciones, en tensión con la Unión Europea.
```

```ciel
etoile PRES "Presidencia de la COP" 50 48 eclat 5 hauteur 0
etoile PET "Gran país petrolero" 84 56 eclat 5 hauteur -45
etoile LOB "Lobbies fósiles" 84 56 eclat 4 hauteur -95 masque
relation PRES CN
relation PRES US
relation PRES UE
relation PRES PET
tension PET UE
focus PRES PET
```

## 3. Los Estados pequeños
Aquí están **los pequeños Estados insulares** y **los países menos adelantados**. Emiten muy poco y pesan poco en la economía mundial. Sus estrellas apenas brillan.

*Pregunta para la sala: tienen poco poder. ¿Quién, fuera de las delegaciones nacionales, puede llevar su voz?*

```voix
Aquí están los pequeños Estados insulares y los países menos adelantados. Emiten muy poco, y pesan poco en la economía mundial. Sus estrellas apenas brillan.
```

```ciel
etoile ILE "Pequeños Estados insulares" 18 74 eclat 1.5 hauteur 100 gauche
etoile PMA "Países menos adelantados" 40 82 eclat 1.5 hauteur 85
relation ILE PMA
relation ILE PRES
texte "Los más expuestos" 28 93
focus ILE PMA
```

## 4. Las influencias
Alrededor de las delegaciones: **las ONG**, que alertan a la opinión pública y apoyan a los Estados pequeños, y **los científicos del IPCC**, cuyos informes sirven de base a las negociaciones. Son **influencias**, no votos.

Y una influencia sin rostro sale del gran país petrolero hacia la presidencia…

*Pregunta para la sala: ¿se ven todas las influencias desde el pleno?*

```voix
Alrededor de las delegaciones están las ONG, que alertan a la opinión pública y apoyan a los Estados pequeños, y los científicos del IPCC, cuyos informes sirven de base a las negociaciones. Son influencias, no votos.
```

```ciel
etoile ONG "ONG del clima" 30 58 eclat 2 hauteur 40 gauche
etoile GIEC "Científicos (IPCC)" 66 76 eclat 2 hauteur 30
relation ONG ILE
influence ONG -> UE
influence GIEC -> PRES
influence LOB -> PRES force 2
focus ONG GIEC
```

## 5. ¿Y si el mapa no fuera plano?
El mapa se inclina lentamente. La **altura** de cada estrella es su *vulnerabilidad al cambio climático*: subida del nivel del mar, sequías, ciclones.

Las islas pequeñas están arriba del todo: algunas corren el riesgo de desaparecer. Las grandes potencias están abajo.

*Pregunta para la sala: debajo del gran país petrolero se distingue una estrella, todavía más abajo. ¿Quién puede ser?*

```voix
¿Y si el mapa no fuera plano? La altura de cada estrella es su vulnerabilidad al cambio climático. Las islas pequeñas están arriba del todo: algunas corren el riesgo de desaparecer. Las grandes potencias están abajo.
```

```ciel
vue relief lente 8
focus ILE PET
```

## 6. La estrella sin bandera
Son **los representantes de los combustibles fósiles**. No tienen bandera, pero están acreditados en la conferencia, a veces dentro de las propias delegaciones nacionales. No están expuestos a nada: su interés es que el acuerdo siga siendo débil.

*Pregunta para la sala: frente a ese peso, ¿cómo pueden hacerse oír los Estados pequeños? ¿Solos o en grupo?*

```voix
Son los representantes de los combustibles fósiles. No tienen bandera, pero están acreditados en la conferencia, a veces dentro de las propias delegaciones nacionales. Su interés es que el acuerdo siga siendo débil.
```

```ciel
montre LOB
relation LOB PET
focus LOB
```

## 7. Una coalición
Un cometa atraviesa el mapa: **una coalición** se forma entre los Estados pequeños, los países menos adelantados y la Unión Europea. Juntos, pueden bloquear un texto demasiado débil y poner a la presidencia bajo presión. El brillo de las estrellas pequeñas sube.

*Pregunta para la sala: los Estados pequeños no han cambiado de tamaño. ¿Por qué ha subido su brillo?*

```voix
Un cometa atraviesa el mapa: una coalición se forma entre los Estados pequeños, los países menos adelantados y la Unión Europea. Juntos, pueden bloquear un texto demasiado débil. El brillo de las estrellas pequeñas sube.
```

```ciel
comete COAL "Coalición de los más ambiciosos" 30 8 angle -20
relation UE ILE force 2
relation UE PMA
influence ILE -> PRES force 2
eclat ILE 4
eclat PMA 3
focus ILE PMA UE
```

## 8. Lo que hay que recordar
- **La vulnerabilidad no da el poder**, pero da legitimidad y un relato: «corremos el riesgo de desaparecer».
- En una negociación por **consenso**, el número cuenta: una coalición de pequeños puede pesar tanto como un grande.
- No todas las estrellas tienen bandera: hay que buscar los **intereses ocultos** detrás de las delegaciones.

*Pregunta para la sala: en el lugar de los pequeños Estados insulares, ¿cuál sería su primer aliado? ¿Y su primer argumento?*

```voix
La vulnerabilidad no da el poder, pero da legitimidad, y un relato. En una negociación por consenso, el número cuenta: una coalición de pequeños puede pesar tanto como un grande. Y no todas las estrellas tienen bandera: busque los intereses ocultos detrás de las delegaciones.
```

```ciel
rotation oui
```
