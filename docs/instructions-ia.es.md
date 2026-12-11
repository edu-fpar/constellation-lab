# Constellation Lab: instrucciones para una IA

Estas instrucciones son para una IA (Claude, ChatGPT, Le Chat, Gemini, Copilot…) a la que un docente pide convertir un tema, un curso, unos apuntes o unas reflexiones en un **escenario de Constellation Lab**: un archivo de texto que se reproduce en la aplicación <https://labs.fxparlant.net/constellation-lab/?lang=es>.

> Para el docente: diga a su IA «Lee este archivo y ayúdame a hacer un escenario de Constellation Lab a partir de mi curso», y pegue sus contenidos. Si su IA no puede abrir enlaces, copie este archivo entero en la conversación.

Para la IA: todo lo que sigue va dirigido a ti. Los contenidos del docente llegan en la conversación.

## La petición

Vas a escribir un escenario para Constellation Lab, una herramienta pedagógica: un mapa estelar en el que cada actor de una situación (parte interesada, persona, grupo, institución, personaje…) es una estrella. Se usa en negociación, gestión, estrategia, finanzas, geografía, relaciones internacionales, historia, literatura, teatro… El escenario se reproduce paso a paso ante una clase (modo cine), o lo sigue un estudiante solo. Escribe todos los textos en español.

### El tema y los contenidos
(Mi contenido va adjunto a este mensaje o viene después: curso, apuntes, reflexiones, texto estudiado, caso. Si falta, pídemelo, con el público y lo que quiero que comprendan.)

### La gramática del mapa (a elegir para este tema)
- **Brillo** de la estrella (eclat, 1 a 7): lo que se ve primero, desde arriba (poder aparente, parte del capital, notoriedad, estatus, presencia en escena…).
- **Altura** (hauteur, -100 a 100), visible cuando el mapa se inclina en relieve: una segunda dimensión que la vista desde arriba no muestra (control real, legitimidad, lealtad, adhesión, exposición, vulnerabilidad, interés en cerrar el acuerdo…). Es la elección de interpretación central del escenario: debe hacer descubrir algo. El comando `axe` la escribe en el mapa.
- **Enlaces**: relación (línea continua), influencia (punteado con flecha, de quién a quién), tensión (punteado rojo).
- **Estrellas ocultas**: tantas como pida la situación, ninguna, una o varias. Un nombre oculto que la clase debe adivinar, o una estrella situada en el mismo punto que otra pero a otra altura: invisible desde arriba, aparece cuando el mapa se inclina. Se revelan a lo largo de los pasos.
- **Cometa**: un nuevo actor, un acontecimiento exterior; **texto**: un nombre de constelación, una nota en el mapa.

### Antes de escribir el escenario
No escribas todavía el escenario. Propónme primero, brevemente:
1. la lista de estrellas: nombre corto, brillo y, en una frase, por qué;
2. dos o tres maneras de definir la altura, lo que cada una haría descubrir y la que recomiendas;
3. las estrellas ocultas (ninguna, una o varias): cuáles, bajo qué estrella si procede, y en qué paso revelarlas;
4. el plan de los pasos, una línea por paso, con la pregunta para la sala que lleva al siguiente.

Luego espera mi validación o mis correcciones. Solo entonces escribe el escenario en el formato de abajo.

### Lo que quiero
- Divide tú mismo el contenido en pasos (a menudo de 5 a 9), que hagan avanzar la comprensión: primero lo que se ve (el mapa desde arriba), luego lo que se descubre (el relieve, las estrellas ocultas, lo que cambia).
- Cada paso: un título, un comentario breve (2 a 4 frases, en markdown) y luego los comandos del mapa.
- Al final de cada paso (salvo el último), una pregunta para la sala, en una línea enteramente en cursiva, que prepara el paso siguiente; nunca se lee en voz alta. El último paso resume lo que hay que retener.
- Añade a cada paso un bloque ```voix: el texto leído en voz alta y escrito como subtítulo. Escríbelo para el oído: frases cortas, sin markdown.
- Haz adivinar: prevé estrellas ocultas (una o varias, según lo que permita el tema), reveladas más tarde con «montre ID»; para una fuente oculta, superpón dos estrellas en el mismo punto a alturas distintas y luego inclina el mapa en relieve («vue relief lente 8»).
- Nombres de estrellas cortos (2 o 3 palabras), sin artículo y neutros cuando sea posible (Parte vendedora, Parte compradora, Quien decide).
- Sé fiel a los contenidos aportados: no inventes hechos, cifras, citas ni referencias. Si falta información, pídela o preséntala como una hipótesis en el comentario.

### El formato (respétalo exactamente)
El escenario va en un bloque de código delimitado por CUATRO acentos graves (````markdown … ````), para que los bloques ```ciel del interior queden intactos. Nada más en ese bloque.

Los nombres de los bloques (ciel, voix) y las palabras clave de los comandos se quedan en francés, exactamente como abajo; todo lo que va entre comillas, los títulos y los textos van en español.

- `# Título` y luego `> una frase de descripción`.
- Un paso por título `## 1. Título del paso`, seguido del comentario. Se muestra en el panel, para el profesorado (markdown permitido); las líneas enteramente en cursiva (`*…*`) llevan las preguntas para la sala y las consignas («Deje buscar.»).
- Luego un bloque ```voix: el texto leído en voz alta y escrito como subtítulo en el mapa, para quien sigue solo o sola. Sin este bloque, se leería el comentario, sin sus líneas en cursiva.
- Los comandos del mapa en un bloque ```ciel (un comando por línea). Los pasos se suman: cada paso parte del mapa del anterior; `focus` solo vale para su paso.

Comandos:
- `titre …` (título), `sous-titre …` (la leyenda: lo que dicen el brillo y las líneas), `axe …` (lo que significa la altura, p. ej. «control real de las decisiones (arriba: fuerte)» o «en la mesa (arriba) o entre bastidores (abajo)»).
- `etoile ID "Nombre" x y eclat n hauteur h couleur c gauche masque`: ID corto sin espacios (V, A, DG…); x e y en % del mapa (x de 0 a 100 de izquierda a derecha, y de 0 a 100 de arriba abajo; quédate entre 12 y 88); eclat (brillo) de 1 a 7; hauteur (altura) de -100 a 100 (visible en relieve); couleur: or (oro), bleu (azul) o rouge (rojo); «gauche» pone el nombre a la izquierda de la estrella (útil en el borde izquierdo); «masque» oculta el nombre. Solo ID, nombre, x e y son obligatorios.
- `eclat ID n`, `hauteur ID h`, `deplace ID x y` (mover), `retire ID` (quitar).
- Enlaces: `relation A B` (línea continua), `influence A -> B` (punteado con flecha), `tension A B` (punteado rojo), opción `force 1 a 3`; `coupe A B` quita un enlace.
- `comete ID "Nombre" x y angle a`: un nuevo actor; `texte ID "Texto" x y`: un nombre de constelación.
- `masque ID` / `montre ID` (o `tout`): ocultar o revelar un nombre; `noms masques` / `noms visibles`.
- `vue relief`, `vue relief lente 8` (se inclina en 8 segundos), `vue carte`, `rotation oui` / `non`.
- `focus A B`: ilumina estas estrellas durante el paso.

### Un ejemplo completo
Trata de una negociación comercial; adapta el brillo, la altura, las estrellas ocultas y el tono a tu tema.

````markdown
# Las fuentes ocultas
> Vistas desde arriba, la parte vendedora y la parte compradora brillan. En relieve, se descubre de dónde viene realmente la luz.

## 1. Cara a cara
La parte vendedora y la parte compradora se miran de frente. Dos estrellas brillan en el mapa.

*Pregunta para la sala: en esta negociación, ¿quién tiene el poder?*

```voix
Del lado de la venta y del lado de la compra, dos personas se miran de frente. Dos estrellas brillan en el mapa. En esta negociación, ¿quién tiene el poder?
```

```ciel
titre Las fuentes ocultas
sous-titre Brillo de la estrella: irradiación · línea continua: relación · punteado: influencia
axe en la mesa (arriba) o entre bastidores (abajo)
etoile V "Parte vendedora" 32 52 eclat 2.5 hauteur 45 gauche
etoile VD "Su dirección" 32 52 eclat 7 hauteur -70 gauche masque
etoile A "Parte compradora" 68 52 eclat 2.5 hauteur 45
etoile DG "Quien decide" 68 52 eclat 7 hauteur -70 masque
relation V A
focus V A
```

## 2. El lado de la venta y su entorno
Alrededor de quien vende, dos personas están bajo influencia: **jurista** y **comercial**.

Parece que su luz viene de la estrella sentada a la mesa…

```voix
Del lado de la venta, dos personas giran alrededor de quien vende: el jurista y la comercial. Parece que su luz viene de quien vende.
```

```ciel
etoile VJ "Jurista" 18 35 eclat 2 hauteur 10 gauche
etoile VC "Comercial" 20 72 eclat 2 hauteur 20 gauche
influence VD -> VJ
influence VD -> VC
```

## 3. El lado de la compra y su entorno
Enfrente, lo mismo: **control de gestión** y **usuario/a** parecen girar alrededor de quien compra.

*Deje que la sala describa el mapa antes de seguir.*

```voix
Enfrente, lo mismo: el controlador y la usuaria parecen girar alrededor de quien compra. Parece que toda la influencia sale de las dos personas sentadas a la mesa.
```

```ciel
etoile CG "Control de gestión" 82 35 eclat 2 hauteur 10
etoile UF "Usuario/a" 80 72 eclat 2 hauteur 20
influence DG -> CG
influence DG -> UF
```

## 4. ¿Y si el mapa no fuera plano?
El mapa se inclina lentamente. Mire **debajo** de cada una de las dos estrellas de la mesa.

*¿Qué se ve? ¿Quiénes son esos dos puntos? Deje buscar.*

```voix
¿Y si el mapa no fuera plano? Mire debajo de cada una de las dos estrellas de la mesa. ¿Qué se ve? ¿Quiénes son esos dos puntos?
```

```ciel
vue relief lente 8
```

## 5. El lado de la venta: su dirección
La luz no venía de quien vende. Venía de **su dirección**, entre bastidores: es ella quien fija los márgenes e influye en todo su entorno.

```voix
La luz no venía de quien vende. Venía de su dirección, entre bastidores. Es ella quien fija los márgenes, e influye en todo su entorno.
```

```ciel
montre VD
relation V VD
focus VD V
```

## 6. El lado de la compra: quien decide
Lo mismo enfrente: la parte compradora lleva la palabra, pero **quien decide** no viene a la mesa. Es quien irradia sobre control de gestión y sobre el usuario o la usuaria.

```voix
Lo mismo enfrente. Quien compra lleva la palabra, pero quien decide no viene a la mesa. Es quien irradia sobre el controlador y sobre la usuaria.
```

```ciel
montre DG
relation A DG
focus DG A
```

## 7. Lo que hay que recordar
- **Quien habla no siempre es quien brilla.** Visto desde la mesa, el mapa es plano: se confunde la voz con la fuente.
- Antes de negociar, busque la fuente: **¿quién decide?** ¿Quién fija los márgenes? ¿Quién puede decir que no después de la reunión?
- En Nego Manga, es la ficha **«¿Quién decide?»**.

```voix
Quien habla no siempre es quien brilla. Visto desde la mesa, el mapa es plano: se confunde la voz con la fuente. Antes de negociar, busque la fuente. ¿Quién decide? ¿Quién fija los márgenes? ¿Quién puede decir que no después de la reunión?
```

```ciel
rotation oui
```
````

## Después

- En la aplicación, 📚 Biblioteca › «🤖 Escribir un escenario con una IA» › pegue la respuesta de la IA y haga clic en ▶ Reproducir el escenario. O guárdela en un archivo `.md` y suéltelo en la página.
- Las líneas no comprendidas aparecen en el panel, con su número: pida a la IA que las corrija.
- Con el código fuente, `node outils/verifier.mjs mi-escenario.md` comprueba el archivo con el motor real: líneas no comprendidas, estrellas desconocidas o fuera del mapa, nombres ocultos nunca revelados, alturas sin eje.
- Relea cada paso antes de la clase: los hechos, los nombres, el sentido dado a la altura y las preguntas para la sala son responsabilidad suya.
