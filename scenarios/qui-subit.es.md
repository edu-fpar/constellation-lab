# ¿Quién decide, quién lo sufre?
> Un parque eólico en una mancomunidad de municipios rural. Visto desde arriba, el poder de decidir; en relieve, quién vivirá con el proyecto.

## 1. El promotor del proyecto y el Estado
Un **promotor eólico** quiere instalar seis aerogeneradores en una meseta agrícola. Es **la prefecta (representante del Estado)** quien concede la autorización ambiental: su estrella es la más brillante del mapa.

*Pregunta para la sala: si la prefecta firma, ¿el proyecto está decidido? ¿Quién más tiene algo que decir?*

```voix
Un promotor eólico quiere instalar seis aerogeneradores en una meseta agrícola. Es la prefecta, la representante del Estado, quien concede la autorización: su estrella es la más brillante del mapa.
```

```ciel
titre ¿Quién decide, quién lo sufre?
sous-titre Brillo de la estrella: poder de decisión · línea continua: relación · punteado: influencia · rojo: tensión
axe exposición a los efectos del proyecto (arriba: vive con él · abajo: lejos)
etoile DEV "Promotor eólico" 28 28 eclat 5 hauteur -55 gauche
etoile PREF "Prefecta" 72 18 eclat 7 hauteur -90
relation DEV PREF
focus DEV PREF
```

## 2. Los cargos electos
**La mancomunidad de municipios** da su opinión y recibirá parte de los ingresos fiscales. **El alcalde del pueblo** tiene poco poder sobre la decisión, pero conoce a cada vecino.

*Pregunta para la sala: el alcalde pesa poco, pero vive allí. ¿Quién vive todavía más cerca de los futuros aerogeneradores?*

```voix
La mancomunidad de municipios da su opinión, y recibirá parte de los ingresos fiscales. El alcalde del pueblo tiene poco poder sobre la decisión, pero conoce a cada vecino.
```

```ciel
etoile INT "Mancomunidad" 64 40 eclat 5 hauteur -25
etoile MAI "Alcalde del pueblo" 46 54 eclat 3 hauteur 45
relation INT PREF
relation MAI INT
influence DEV -> INT
focus INT MAI
```

## 3. Los vecinos
**Los vecinos** verán los aerogeneradores desde sus ventanas; **los ganaderos de la zona** trabajan en la meseta. En el mapa, apenas brillan.

*Pregunta para la sala: los vecinos casi no tienen poder de decisión. ¿Tienen por eso las manos vacías? ¿Qué pueden hacer?*

```voix
Los vecinos verán los aerogeneradores desde sus ventanas. Los ganaderos de la zona trabajan en la meseta. En el mapa, apenas brillan.
```

```ciel
etoile RIV "Vecinos" 36 76 eclat 1 hauteur 95 gauche
etoile ELE "Ganaderos de la zona" 62 78 eclat 1 hauteur 80
etoile PROP "Dueño del terreno" 62 78 eclat 4 hauteur 20 masque
relation RIV MAI
relation ELE MAI
influence DEV -> PROP force 2
texte "La meseta" 50 92
focus RIV ELE
```

## 4. Los vecinos se organizan
Los vecinos fundan **una asociación** y anuncian un **recurso** ante el tribunal contencioso-administrativo. La tensión con el promotor es abierta, y los vecinos ganan brillo.

*Pregunta para la sala: al organizarse, los vecinos han ganado poder. Pero el mapa visto desde arriba, ¿dice quién vivirá realmente con el proyecto?*

```voix
Los vecinos fundan una asociación, y anuncian un recurso ante el tribunal contencioso-administrativo. La tensión con el promotor es abierta, y los vecinos ganan brillo.
```

```ciel
etoile ASSO "Asociación vecinal" 18 58 eclat 3 hauteur 85 couleur rouge gauche
relation ASSO RIV
tension ASSO DEV force 2
comete REC "Recurso contencioso-administrativo" 30 10 angle -20
eclat RIV 2
focus ASSO
```

## 5. ¿Y si el mapa no fuera plano?
El mapa se inclina lentamente. La **altura** de cada estrella es su *exposición a los efectos del proyecto*: ruido, paisaje, sombra de las palas, pero también ingresos.

Quienes deciden están abajo, lejos de la meseta. Quienes vivirán con el proyecto están arriba.

*Pregunta para la sala: debajo de los ganaderos de la zona se distingue una estrella, más brillante que ellos. ¿Quién, sin vivir muy cerca, puede decir que sí al proyecto?*

```voix
¿Y si el mapa no fuera plano? La altura de cada estrella es su exposición a los efectos del proyecto: el ruido, el paisaje, pero también los ingresos. Quienes deciden están abajo, lejos de la meseta. Quienes vivirán con el proyecto están arriba.
```

```ciel
vue relief lente 8
focus ELE
```

## 6. La firma imprescindible
Es **el dueño del terreno**. Vive a veinte kilómetros y alquila sus parcelas al promotor durante treinta años, a cambio de una renta. Sin su firma, no hay proyecto. Recibe la influencia directa del promotor, y no vivirá bajo las palas.

*Pregunta para la sala: si usted fuera el promotor, ¿por quién habría empezado? ¿Y si fuera la asociación?*

```voix
Es el dueño del terreno. Vive a veinte kilómetros, y alquila sus parcelas al promotor durante treinta años, a cambio de una renta. Sin su firma, no hay proyecto. Y no vivirá bajo las palas.
```

```ciel
montre PROP
tension PROP ELE
focus PROP DEV
```

## 7. Lo que hay que recordar
- **Quien decide no es quien lo sufre.** El brillo y la altura se cruzan: el mapa se da la vuelta cuando se mira en relieve.
- Las estrellas débiles no carecen de poder: al organizarse, ganan brillo (asociación, recurso, elecciones).
- Ese es todo el sentido de la **participación pública**: hacer entrar pronto en la decisión a quienes vivirán con el proyecto, antes del conflicto.

*Pregunta para la sala: piense en un proyecto cerca de su casa (carretera, almacén, parque solar…). ¿Cómo dibujaría su mapa?*

```voix
Quien decide no es quien lo sufre. El brillo y la altura se cruzan: el mapa se da la vuelta cuando se mira en relieve. Las estrellas débiles no carecen de poder: al organizarse, ganan brillo. Ese es todo el sentido de la participación pública: hacer entrar pronto en la decisión a quienes vivirán con el proyecto.
```

```ciel
rotation oui
```
