# Estilo collage: reglas

Medido cuadro por cuadro en el reel de referencia (97 s, @mateo.dibenedetto) y llevado a 1080x1920. Se copia la forma de editar, no sus imágenes ni sus textos.

## Ritmo
- Algo cambia en pantalla cada 1 a 3 s; nunca más de 4 s sin cambio.
- Los cambios de escena son **cortes secos**. Sin deslizamientos, giros, rebotes ni zooms animados.
- Las tarjetas aparecen con un fundido de 0,2 s en la palabra que las nombra, se **acumulan** y se van todas juntas con el corte.
- En la referencia la persona está a cuadro cerca del 80 % del tiempo. Las placas rojas son el acento, no la base.

## Estructura
1. **Gancho (0 a 3 s):** la persona hablando con 1 o 2 tarjetas ya puestas en el primer cuadro.
2. **Prueba o promesa (3 a 10 s):** un mosaico rápido o una tarjeta grande arriba.
3. **Desarrollo:** cada punto abre con un `paso` de 1 a 3 s y sigue con la persona explicándolo.
4. **Cierre:** la persona a cuadro, más tranquilo, con 1 o 2 tarjetas; o una frase final en `paso` sin número.

Si el guion no tiene puntos numerados, usa `paso` sin número solo para la idea central y el cierre.

## Composición
- La cara va a un lado y el subtítulo en el espacio libre del otro, a la altura de la barbilla.
- Si la persona queda centrada (grabación de pie, como las de Diego), funciona este montaje: `encuadre` de escala 1.2 e `y` 100; tarjeta en `arriba-der` y subtítulo debajo en `[590, 700, 420]` cuando la cara está a la izquierda, y el espejo (`arriba-izq` y `[60, 700, 420]`) cuando está a la derecha. Ajusta `x` en cada escena.
- Si el subtítulo de dos líneas roza la cabeza, baja la altura de la tarjeta a 470 y sube el subtítulo a y=600.
- Tarjeta principal arriba, en la pared libre. La segunda y la tercera a la altura del pecho y las piernas, en diagonal y solapándose un poco.
- **Nunca se tapa la cara.** Las manos y el torso sí se pueden tapar.
- Tarjetas rectangulares: sin bordes, sin esquinas redondeadas, sin inclinar, con sombra suave.
- Por debajo de y=1600 y a la derecha de x=950 está la interfaz de Instagram: ahí no va texto.

## Texto
- Inter (parecida a la Helvetica de la referencia), letras muy juntas, en minúsculas normales.
- Subtítulo sobre la persona: 52 px, peso normal, de 1 a 4 palabras, máximo 2 líneas, sin caja ni contorno.
- Subtítulo en placa: 56 px, negrita, blanco, con los extremos desenfocados.
- Paso: número de 150 px subrayado y título de 64 px justificado de lado a lado.
- El subtítulo no lleva punto ni coma al final y no termina en "que", "de" o "la".

## Color
- Placas rojo vino `#7f101d`, texto blanco. Subtítulos en negro o blanco. Ningún otro color de interfaz.
- Las imágenes ponen el color: oscuras, pictóricas, con rojos, negros y dorados.

## Audio
- Voz normalizada a -14 LUFS. Si hay música, muy por debajo de la voz.

## Prohibido
Emojis, stickers, píldoras con iconos, palabras sueltas gigantes en mayúsculas, contornos amarillos, rayos de luz, zooms constantes. Es justo lo que tenía `video_animado_v4` y lo que este estilo reemplaza.
