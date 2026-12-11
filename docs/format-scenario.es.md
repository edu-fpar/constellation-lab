# Constellation Lab: formato de un escenario

Un escenario es un archivo de texto markdown (`.md`): se abre o se pega en la aplicación (📚 Biblioteca), que lo reproduce paso a paso. Para que lo escriba una IA, véase [instructions-ia.es.md](instructions-ia.es.md).

Los nombres de los bloques (ciel, voix) y las palabras clave de los comandos se quedan en francés, exactamente como abajo; todo lo que va entre comillas, los títulos y los textos van en español.

## Estructura

- `# Título` y luego `> una frase de descripción`.
- Un paso por título `## 1. Título del paso`, seguido del comentario. Se muestra en el panel, para el profesorado (markdown permitido); las líneas enteramente en cursiva (`*…*`) llevan las preguntas para la sala y las consignas («Deje buscar.»).
- Luego un bloque ```voix: el texto leído en voz alta y escrito como subtítulo en el mapa, para quien sigue solo o sola. Sin este bloque, se leería el comentario, sin sus líneas en cursiva.
- Los comandos del mapa en un bloque ```ciel (un comando por línea). Los pasos se suman: cada paso parte del mapa del anterior; `focus` solo vale para su paso.

## Comandos

- `titre …` (título), `sous-titre …` (la leyenda: lo que dicen el brillo y las líneas), `axe …` (lo que significa la altura, p. ej. «control real de las decisiones (arriba: fuerte)» o «en la mesa (arriba) o entre bastidores (abajo)»).
- `etoile ID "Nombre" x y eclat n hauteur h couleur c gauche masque`: ID corto sin espacios (V, A, DG…); x e y en % del mapa (x de 0 a 100 de izquierda a derecha, y de 0 a 100 de arriba abajo; quédate entre 12 y 88); eclat (brillo) de 1 a 7; hauteur (altura) de -100 a 100 (visible en relieve); couleur: or (oro), bleu (azul) o rouge (rojo); «gauche» pone el nombre a la izquierda de la estrella (útil en el borde izquierdo); «masque» oculta el nombre. Solo ID, nombre, x e y son obligatorios.
- `eclat ID n`, `hauteur ID h`, `deplace ID x y` (mover), `retire ID` (quitar).
- Enlaces: `relation A B` (línea continua), `influence A -> B` (punteado con flecha), `tension A B` (punteado rojo), opción `force 1 a 3`; `coupe A B` quita un enlace.
- `comete ID "Nombre" x y angle a`: un nuevo actor; `texte ID "Texto" x y`: un nombre de constelación.
- `masque ID` / `montre ID` (o `tout`): ocultar o revelar un nombre; `noms masques` / `noms visibles`.
- `vue relief`, `vue relief lente 8` (se inclina en 8 segundos), `vue carte`, `rotation oui` / `non`.
- `focus A B`: ilumina estas estrellas durante el paso.

## Un ejemplo completo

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

Comprobar un archivo: `node outils/verifier.mjs mi-escenario.md`.
