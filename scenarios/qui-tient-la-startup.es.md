# ¿Quién controla realmente la start-up?
> Una start-up prepara su próxima ronda de financiación. Vista desde arriba, la tabla de capitalización; en relieve, quién controla realmente las decisiones.

## 1. Los fundadores
**La fundadora**, presidenta, y **su cofundador**, director técnico, poseen juntos el 60 % del capital. Sus estrellas son las más brillantes del mapa.

*Pregunta para la sala: con el 60 % del capital, ¿los fundadores lo deciden todo?*

```voix
La fundadora, presidenta, y su cofundador, director técnico, poseen juntos el sesenta por ciento del capital. Sus estrellas son las más brillantes del mapa.
```

```ciel
titre ¿Quién controla realmente la start-up?
sous-titre Brillo de la estrella: parte del capital · línea continua: relación · punteado: influencia · rojo: tensión
axe control real de las decisiones: derechos de voto, veto (arriba: fuerte)
etoile F1 "Fundadora (presidenta)" 36 44 eclat 6 hauteur 60 gauche
etoile F2 "Cofundador (técnico)" 48 60 eclat 5 hauteur 35
relation F1 F2 force 2
texte "Los fundadores: 60 %" 40 74
focus F1 F2
```

## 2. Los primeros inversores
Al principio de todo, **unos business angels** pusieron dinero cuando nadie creía en el proyecto: un pequeño porcentaje del capital, y muchos consejos.

*Pregunta para la sala: para crecer, la start-up necesita mucho más dinero. ¿Qué pide a cambio quien pone mucho?*

```voix
Al principio de todo, unos business angels pusieron dinero cuando nadie creía en el proyecto. Un pequeño porcentaje del capital, y muchos consejos.
```

```ciel
etoile BA "Business angels" 18 22 eclat 2 hauteur 10 gauche
etoile BAV "Business angel con veto" 18 22 eclat 2 hauteur 90 gauche masque
relation BA F1
focus BA
```

## 3. El fondo de capital riesgo
En la primera ronda, **un fondo de capital riesgo** entró con el 15 % del capital. Su estrella sigue siendo mediana: es minoritario.

*Pregunta para la sala: el 15 % es poco. Pero ¿qué más ha podido negociar, aparte de acciones?*

```voix
En la primera ronda, un fondo de capital riesgo entró con el quince por ciento del capital. Su estrella sigue siendo mediana: es minoritario.
```

```ciel
etoile VC "Fondo de capital riesgo" 72 28 eclat 3 hauteur 85
relation VC F1
influence VC -> F2
focus VC
```

## 4. Los financiadores sin acciones
**Bpifrance**, el banco público de inversión, concedió un anticipo reembolsable, y **el banco**, un préstamo. No tienen acciones, pero sus contratos incluyen condiciones.

*Pregunta para la sala: y quienes trabajan en la empresa, ¿tienen su parte del pastel?*

```voix
Bpifrance, el banco público de inversión, concedió un anticipo reembolsable, y el banco, un préstamo. No tienen acciones, pero sus contratos incluyen condiciones.
```

```ciel
etoile BPI "Bpifrance" 84 56 eclat 1.5 hauteur -15
etoile BQ "Banco" 72 74 eclat 1 hauteur -35
relation BPI F1
relation BQ F1
focus BPI BQ
```

## 5. La plantilla
**La plantilla** ha recibido opciones sobre acciones (BSPCE): si se quedan, se convertirán en accionistas. Por ahora, su estrella es la más débil.

*Pregunta para la sala: vista desde arriba, el mapa sigue la tabla de capitalización. Pero ¿el capital dice quién puede bloquear una decisión?*

```voix
La plantilla ha recibido opciones sobre acciones: si se quedan, se convertirán en accionistas. Por ahora, su estrella es la más débil.
```

```ciel
etoile SAL "Plantilla (BSPCE)" 30 84 eclat 1 hauteur -60 gauche
relation SAL F2
focus SAL
```

## 6. ¿Y si el mapa no fuera plano?
El mapa se inclina lentamente. La **altura** de cada estrella es su *control real de las decisiones*, tal como lo fija **el pacto de socios**: derechos de voto, puesto en el consejo, derecho de veto.

El fondo de capital riesgo sube muy por encima de su 15 %.

*Pregunta para la sala: entre los business angels, se distingue una estrella arriba del todo. ¿Por qué, con tan poco capital?*

```voix
¿Y si el mapa no fuera plano? La altura de cada estrella es su control real de las decisiones, tal como lo fija el pacto de socios. El fondo de capital riesgo sube muy por encima de su quince por ciento.
```

```ciel
vue relief lente 8
focus VC BA
```

## 7. El veto
Es **un business angel** aparte: antiguo emprendedor, negoció al principio de todo **acciones preferentes** con derecho de veto sobre la venta de la empresa. Un dos por ciento del capital, y el poder de decir que no a una compra.

*Pregunta para la sala: ¿qué pasa cuando llega un nuevo inversor, con sus propias condiciones?*

```voix
Es un business angel aparte. Antiguo emprendedor, negoció al principio de todo acciones preferentes, con derecho de veto sobre la venta de la empresa. Un dos por ciento del capital, y el poder de decir que no a una compra.
```

```ciel
montre BAV
influence BAV -> F1 force 2
focus BAV
```

## 8. La próxima ronda
Un cometa atraviesa el mapa: **un nuevo fondo**, inversor principal de la próxima ronda, propone invertir mucho, a condición de obtener un puesto en el consejo y su propio veto. Los fundadores se diluyen: su brillo baja, y su control también. El business angel con veto rechaza esas condiciones.

*Pregunta para la sala: en la próxima ronda, ¿quién podrá todavía decir que no? ¿Y qué deben negociar los fundadores para no perder el control?*

```voix
Un cometa atraviesa el mapa: un nuevo fondo propone invertir mucho, a condición de obtener un puesto en el consejo, y su propio veto. Los fundadores se diluyen: su brillo baja, y su control también. El business angel con veto rechaza esas condiciones.
```

```ciel
comete LEAD "Nuevo fondo, inversor principal" 58 8 angle -25
eclat F1 5
eclat F2 4
hauteur F1 40
hauteur F2 15
tension BAV VC
focus F1 F2 BAV
```

## 9. Lo que hay que recordar
- **El capital no es el poder.** La tabla de capitalización se lee desde arriba; el pacto de socios se lee en relieve.
- Las cláusulas que cuentan: **veto**, puesto en el consejo, acciones preferentes, liquidación preferente.
- Cada ronda de financiación es una **negociación sobre el control**, no solo sobre el precio.

*Pregunta para la sala: en el lugar de la fundadora, ¿qué cláusula se negaría a firmar en la próxima ronda?*

```voix
El capital no es el poder. La tabla de capitalización se lee desde arriba, el pacto de socios se lee en relieve. Cada ronda de financiación es una negociación sobre el control, no solo sobre el precio.
```

```ciel
rotation oui
```
