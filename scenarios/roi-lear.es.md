# El rey Lear: ¿quién ama de verdad?
> La tragedia de Shakespeare como mapa del cielo. Visto desde arriba, el poder pasa del rey a sus hijas; en relieve, se descubre quién le es realmente fiel.

## 1. El reparto del reino
El anciano **rey Lear** quiere librarse del poder. Repartirá su reino entre sus tres hijas, **Goneril**, **Regan** y **Cordelia**, según el amor que le declaren. El conde de **Kent** es su consejero más antiguo.

*Pregunta para la sala: Goneril y Regan compiten en halagos. Cordelia dice solamente que lo quiere como una hija debe querer a su padre. ¿Qué va a hacer Lear?*

```voix
El anciano rey Lear quiere librarse del poder. Repartirá su reino entre sus tres hijas, Goneril, Regan y Cordelia, según el amor que le declaren. El conde de Kent es su consejero más antiguo.
```

```ciel
titre El rey Lear: ¿quién ama de verdad?
sous-titre Brillo de la estrella: poder · línea continua: vínculo · punteado: influencia · rojo: conflicto
axe fidelidad sincera (arriba) o adulación y traición (abajo)
etoile LE "El rey Lear" 50 20 eclat 7 hauteur 30
etoile GO "Goneril" 24 42 eclat 3 hauteur -60 gauche
etoile RE "Regan" 76 42 eclat 3 hauteur -65
etoile CO "Cordelia" 50 50 eclat 3 hauteur 95
etoile KE "Kent" 30 22 eclat 3 hauteur 90 gauche
relation LE GO
relation LE RE
relation LE CO
relation LE KE
texte "Britania" 50 92
focus LE GO RE CO
```

## 2. Cordelia desheredada
Furioso, Lear deshereda a Cordelia y lo reparte todo entre sus dos hijas mayores: sus estrellas se encienden, la de él baja. Kent sale en defensa de Cordelia: es desterrado. El rey de Francia se casa con Cordelia sin dote y se la lleva.

*Pregunta para la sala: Lear ha dado todo su poder, pero quiere seguir siendo tratado como un rey. ¿Lo van a respetar sus hijas?*

```voix
Furioso, Lear deshereda a Cordelia, y lo reparte todo entre sus dos hijas mayores: sus estrellas se encienden, la de él baja. Kent sale en defensa de Cordelia: es desterrado. El rey de Francia se casa con Cordelia sin dote, y se la lleva.
```

```ciel
eclat LE 3
eclat GO 6
eclat RE 6
eclat CO 1
coupe LE CO
deplace CO 10 80
coupe LE KE
eclat KE 1
deplace KE 10 62
focus GO RE CO
```

## 3. Gloucester y sus hijos
Una segunda familia, la misma historia. El conde de **Gloucester** tiene dos hijos: **Edgar**, el mayor, y **Edmund**, el hijo ilegítimo. Edmund fabrica una carta falsa: Edgar querría matar a su padre. Gloucester lo cree, y Edgar tiene que huir.

*Pregunta para la sala: dos padres engañados por los hijos que halagan, en contra de los que los quieren. ¿Qué le va a pasar a Lear en casa de sus hijas?*

```voix
Una segunda familia, la misma historia. El conde de Gloucester tiene dos hijos: Edgar, el mayor, y Edmund, el hijo ilegítimo. Edmund fabrica una carta falsa: Edgar querría matar a su padre. Gloucester lo cree, y Edgar tiene que huir.
```

```ciel
etoile GL "Gloucester" 76 66 eclat 3 hauteur 60
etoile ED "Edgar" 90 82 eclat 2 hauteur 90
etoile EM "Edmund" 62 82 eclat 2 hauteur -85
relation GL EM
tension GL ED
influence EM -> GL force 2
focus GL ED EM
```

## 4. La tormenta
Goneril y Regan reducen el séquito de su padre y después le cierran la puerta. Lear sale a la tormenta, medio loco. Solo le quedan **el bufón** y **un criado** que se le ha unido, un tal Cayo.

*Pregunta para la sala: solo en la tormenta, Lear ya no tiene más que un bufón y un criado. ¿Quién sigue siendo fiel cuando se ha perdido todo?*

```voix
Goneril y Regan reducen el séquito de su padre, y después le cierran la puerta. Lear sale a la tormenta, medio loco. Solo le quedan el bufón, y un criado que se le ha unido, un tal Cayo.
```

```ciel
coupe LE GO
coupe LE RE
tension GO LE force 2
tension RE LE force 2
eclat LE 1
deplace LE 40 66
retire KE
etoile FO "El bufón" 30 76 eclat 1 hauteur 75 gauche
etoile SV "Cayo, un criado" 50 76 eclat 1 hauteur 20
etoile KD "Kent, disfrazado" 50 76 eclat 1 hauteur 92 masque
relation LE FO
relation LE SV
focus LE FO SV
```

## 5. Edmund asciende
Gloucester ha ayudado al rey: Regan y su marido le arrancan los ojos. Edmund, que lo ha denunciado, se queda con su título. Goneril y Regan están las dos enamoradas de él. Su estrella brilla cada vez más.

*Pregunta para la sala: Edmund brilla, Edgar ha desaparecido, Cordelia está lejos. Visto desde arriba, ¿dice el mapa quién es fiel?*

```voix
Gloucester ha ayudado al rey: Regan y su marido le arrancan los ojos. Edmund, que lo ha denunciado, se queda con su título. Goneril y Regan están las dos enamoradas de él. Su estrella brilla cada vez más.
```

```ciel
tension RE GL force 3
eclat GL 1
eclat EM 5
influence EM -> GO
influence EM -> RE
tension GO RE
focus EM GO RE
```

## 6. ¿Y si el mapa no fuera plano?
El mapa se inclina lentamente. La **altura** de cada estrella es su *fidelidad sincera*: arriba, los que quieren de verdad; abajo, los que halagan y traicionan.

Cordelia y Edgar, casi apagados, están arriba del todo. Goneril, Regan y Edmund, que brillan, están abajo del todo.

*Pregunta para la sala: debajo de Cayo, el criado, se distingue una estrella, arriba del todo. ¿Quién es ese criado tan fiel?*

```voix
¿Y si el mapa no fuera plano? La altura de cada estrella es su fidelidad sincera. Cordelia y Edgar, casi apagados, están arriba del todo. Goneril, Regan y Edmund, que brillan, están abajo del todo.
```

```ciel
vue relief lente 8
focus CO ED SV
```

## 7. Kent, y el regreso de Cordelia
Es **Kent**. Desterrado, ha vuelto disfrazado para servir al rey que lo expulsó. Y un cometa atraviesa el mapa: **el ejército de Francia** desembarca, con Cordelia. Ella se reencuentra con su padre, que le pide perdón.

*Pregunta para la sala: la fidelidad por fin está reunida. ¿Va a ganar?*

```voix
Es Kent. Desterrado, ha vuelto disfrazado para servir al rey que lo expulsó. Y un cometa atraviesa el mapa: el ejército de Francia desembarca, con Cordelia. Ella se reencuentra con su padre, que le pide perdón.
```

```ciel
montre KD
relation LE KD force 2
comete FR "El ejército de Francia" 14 12 angle -20
deplace CO 24 62
relation LE CO force 2
eclat CO 4
focus KD CO LE
```

## 8. La caída de todos
Francia es derrotada. Edgar vuelve y mata a Edmund en duelo. Goneril envenena a Regan y después se mata. Pero Cordelia ha sido ahorcada por orden de Edmund: Lear entra llevándola en brazos y muere de pena. Todas las estrellas se apagan. Solo quedan Edgar y Kent.

*Pregunta para la sala: ¿han perdido los fieles? ¿Qué queda, al final, de lo que eran?*

```voix
Francia es derrotada. Edgar vuelve, y mata a Edmund en duelo. Goneril envenena a Regan, y después se mata. Pero Cordelia ha sido ahorcada por orden de Edmund. Lear entra llevándola en brazos, y muere de pena. Todas las estrellas se apagan. Solo quedan Edgar y Kent.
```

```ciel
tension ED EM force 3
eclat EM 1
eclat GO 1
eclat RE 1
eclat CO 1
eclat LE 1
eclat ED 5
eclat KD 3
relation ED KD
focus ED KD
```

## 9. Lo que hay que recordar
- **Quien mejor habla de su amor no es quien mejor ama.** Visto desde arriba, Lear confundió el brillo de las palabras con la fidelidad.
- Las dos tramas se responden: Lear y sus hijas, Gloucester y sus hijos. **Dos padres ciegos**, y uno de ellos acaba ciego de verdad.
- Ceder el poder es también perder lo que obligaba a los demás a respetarnos.

*Pregunta para la sala: en el lugar de Cordelia, ¿habría halagado usted a su padre para conservar su parte? ¿Qué se habría perdido?*

```voix
Quien mejor habla de su amor no es quien mejor ama. Visto desde arriba, Lear confundió el brillo de las palabras con la fidelidad. Las dos tramas se responden: dos padres ciegos, y uno de ellos acaba ciego de verdad. Y ceder el poder es también perder lo que obligaba a los demás a respetarnos.
```

```ciel
rotation oui
```
