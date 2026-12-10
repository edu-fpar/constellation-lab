# ¿Quién frena realmente?
> Una pyme cambia de software de gestión. Visto desde arriba, el proyecto parece bien respaldado. En relieve, se descubre quién está a favor, quién en contra y quién crea opinión.

## 1. El proyecto
La dirección general lanza el proyecto: un nuevo software de gestión (ERP) para toda la empresa. Nombra a **una jefa de proyecto**, convencida y motivada.

*Pregunta para la sala: un proyecto que quiere la dirección general, ¿basta con eso para que salga bien? ¿A quién más hay que convencer?*

```voix
La dirección general lanza un proyecto: un nuevo software de gestión para toda la empresa. Nombra a una jefa de proyecto, convencida y motivada.
```

```ciel
titre ¿Quién frena realmente?
sous-titre Brillo de la estrella: poder sobre el proyecto · línea continua: relación · punteado: influencia · rojo: tensión
axe adhesión al cambio (arriba: a favor · abajo: en contra)
etoile DG "Director general" 50 18 eclat 6 hauteur 70
etoile CP "Jefa de proyecto" 50 36 eclat 3 hauteur 90
relation DG CP
focus DG CP
```

## 2. Los mandos intermedios
Entre la dirección y los equipos, dos mandos. **La directora de operaciones** brilla: forma parte del comité de dirección del proyecto y se la cree ganada para la causa. **El responsable de logística** tiene menos peso.

*Pregunta para la sala: ¿los mandos se limitan a transmitir las decisiones? ¿Qué pueden perder ellos con una herramienta nueva?*

```voix
Entre la dirección y los equipos, hay dos mandos. La directora de operaciones brilla: forma parte del comité de dirección del proyecto, y se la cree ganada para la causa. El responsable de logística tiene menos peso.
```

```ciel
etoile DO "Directora de operaciones" 28 34 eclat 5 hauteur -45 gauche
etoile RL "Responsable de logística" 72 34 eclat 3 hauteur 35
relation DG DO
relation DG RL
relation CP DO
relation CP RL
focus DO RL
```

## 3. Los equipos
Quienes usarán el software todos los días: **contabilidad**, **logística** y **el equipo comercial**. Cada equipo tiene su cultura, sus costumbres y sus herramientas caseras.

*Pregunta para la sala: no todos los equipos recibirán el proyecto de la misma manera. ¿De dónde suele venir la opinión de un equipo?*

```voix
Estas son las personas que usarán el software todos los días: contabilidad, logística y el equipo comercial. Cada equipo tiene su cultura, sus costumbres y sus herramientas caseras.
```

```ciel
etoile EC "Equipo contable" 20 64 eclat 2 hauteur -20 gauche
etoile CC "Jefa de contabilidad" 20 64 eclat 5 hauteur -90 gauche masque
etoile EL "Equipo de logística" 76 66 eclat 2 hauteur 25
etoile ES "Equipo comercial" 48 76 eclat 2 hauteur 45
relation DO EC
relation DO ES
relation RL EL
influence CC -> EC force 2
texte "Los equipos" 48 90
focus EC EL ES
```

## 4. Una tensión abierta
**El comité de empresa (CSE)** pide ser consultado: ¿carga de trabajo, formación, supresión de puestos? La tensión con la dirección es declarada.

*Pregunta para la sala: una oposición abierta se ve y se le puede responder. Pero ¿puede una resistencia ser silenciosa?*

```voix
El comité de empresa pide ser consultado: carga de trabajo, formación, supresión de puestos. La tensión con la dirección es declarada.
```

```ciel
etoile CSE "Comité de empresa" 86 48 eclat 3 hauteur -30 couleur rouge
tension CSE DG
influence EL -> CSE
focus CSE
```

## 5. Una fecha límite
Un cometa atraviesa el mapa: **el proveedor del software antiguo** anuncia el fin de su soporte dentro de dieciocho meses. El proyecto se vuelve urgente y la jefa de proyecto gana peso.

*Pregunta para la sala: con una fecha límite, el tiempo se convierte en un actor. Pero ¿todo el mundo tiene las mismas ganas de llegar?*

```voix
Un cometa atraviesa el mapa: el proveedor del software antiguo anuncia el fin de su soporte dentro de dieciocho meses. El proyecto se vuelve urgente, y la jefa de proyecto gana peso.
```

```ciel
comete ED "Fin del soporte del software antiguo" 62 10 angle -25
eclat CP 4
focus CP
```

## 6. ¿Y si el mapa no fuera plano?
El mapa se inclina lentamente. La **altura** de cada estrella es su *adhesión al cambio*. Mire a la directora de operaciones… y luego mire **debajo** del equipo contable.

*Deje que la sala describa lo que ve.*

*Pregunta para la sala: debajo del equipo contable se distingue una estrella brillante, muy abajo. ¿Quién puede ser?*

```voix
¿Y si el mapa no fuera plano? La altura de cada estrella es su adhesión al cambio. Mire a la directora de operaciones. Y luego mire debajo del equipo contable.
```

```ciel
vue relief lente 8
focus DO EC
```

## 7. La fuente de la opinión
Es **la jefa de contabilidad**: veinticinco años en la casa, construyó las hojas de cálculo que el nuevo software va a sustituir. No tiene ningún poder sobre el proyecto, pero todo su equipo piensa como ella, y la directora de operaciones la escucha.

La directora de operaciones, por su parte, no está por encima del plano: aprueba en las reuniones y frena en los hechos. Es una **resistencia pasiva**.

*Pregunta para la sala: para salvar el proyecto, ¿hay que convencer primero a la directora de operaciones o a la jefa de contabilidad?*

```voix
Es la jefa de contabilidad. Veinticinco años en la casa, construyó las hojas de cálculo que el nuevo software va a sustituir. No tiene ningún poder sobre el proyecto, pero todo su equipo piensa como ella, y la directora de operaciones la escucha. La directora, por su parte, aprueba en las reuniones, pero frena en los hechos.
```

```ciel
montre CC
influence CC -> DO
focus CC DO
```

## 8. Lo que hay que recordar
- **El poder formal no dice nada de la adhesión.** Una estrella brillante puede frenar, una estrella modesta puede crear opinión.
- Cruzar los dos ejes es la **matriz poder / actitud**: ¿quién puede hacer que el proyecto salga bien o fracase, y en qué sentido empuja?
- Convencer a la **fuente**, no a la voz: implicar a la jefa de contabilidad en el proyecto, por ejemplo como usuaria clave.

*Pregunta para la sala: en su organización, ¿quién crearía opinión ante un cambio? ¿Es la persona que pondría primero en el mapa?*

```voix
El poder formal no dice nada de la adhesión. Una estrella brillante puede frenar, una estrella modesta puede crear opinión. Cruzar las dos cosas es la matriz poder y actitud. Para que el cambio salga bien, convenza a la fuente, no a la voz: implique a la jefa de contabilidad en el proyecto.
```

```ciel
rotation oui
```
