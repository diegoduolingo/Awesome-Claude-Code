---
name: editar-video-collage
description: Edita videos verticales (Reels, TikTok, Shorts) de una persona hablando con el estilo collage editorial fijo de Diego - tarjetas de arte que aparecen con cada palabra clave, placas rojo vino con pasos numerados (1°, 2°, 3°) y subtítulos pequeños sincronizados. Úsala siempre que pida editar un video, un reel o un clip, ponerle subtítulos o animaciones, o "editarlo como siempre", aunque no nombre el estilo.
---

# Editar video en estilo collage

Todos los videos salen iguales porque el diseño vive en `scripts/construir.py`. Tú solo decides **qué** aparece y **cuándo**, en un `plan.json`. No escribas HTML a mano ni cambies el diseño para un solo video: si hay que cambiar el estilo, cambia el script y así cambia para todos.

Lee `referencias/estilo.md` antes de hacer el plan. `referencias/plan-ejemplo.json` es un plan completo que funciona.

## Pasos

`S` es la carpeta `scripts` de esta skill y `P` una carpeta de trabajo nueva para el video.

1. **Pide el original.** Tiene que ser la grabación sin subtítulos ni gráficos. Si solo hay una versión ya editada, dilo antes de empezar: lo que está quemado no se puede quitar, solo tapar o recortar.
2. **Instala:** `bash $S/instalar.sh $P/hf`
3. **Transcribe:** `python3 $S/transcribir.py $P/video.mp4 $P/palabras.json`. El modelo se equivoca en algunas palabras. Corrige el texto completo en `$P/guion.txt` y repite con `--guion $P/guion.txt`, que conserva los tiempos. No copies los subtítulos de una versión anterior sin comprobarlos: pueden traer errores. Si dudas de una palabra, transcribe solo ese trozo; si sigue la duda, dilo al entregar.
4. **Mira el video** con una hoja de contacto (`ffmpeg -vf fps=2,scale=200:-1,tile=9x4`): dónde está la cara, dónde hay pared libre y si el fondo es claro u oscuro.
5. **Busca las imágenes** (una por idea, ver abajo) y ábrelas para comprobar que son lo que crees.
6. **Escribe `plan.json`** y revísalo: `python3 $S/revisar.py $P/plan.json`. Corrige todos los ERROR.
7. **Construye y comprueba:** `python3 $S/construir.py $P/plan.json $P/hf`, y dentro de `$P/hf`: `npx hyperframes check`. Los avisos `line_unread` son normales, porque los subtítulos van al ritmo de la voz. Los errores no.
8. **Mira cuadros antes de generar:** en `$P/hf`, `npx hyperframes snapshot --no-end --at 0.1,1.5,3.4...` con el inicio, la mitad y el final de cada escena. Tarda segundos y el render tarda minutos, así que los fallos de encuadre se corrigen aquí. Si la cara se mueve dentro de una escena, divídela y cambia el `encuadre`.
9. **Genera:** en `$P/hf`, `npx hyperframes render -o ../final.mp4`. Tarda varios minutos: déjalo en segundo plano y sin límite de tiempo.
10. **Revisa el resultado:** `python3 $S/revisar.py $P/plan.json $P/final.mp4 $P/hoja.jpg`. Abre la hoja y comprueba que ninguna tarjeta tape la cara, que los subtítulos se lean y que cada imagen vaya con lo que se dice. Si algo falla, corrige el plan y repite.
11. **Entrega** el `final.mp4`.

## plan.json

```json
{"video": "video.mp4", "palabras": "palabras.json",
 "escenas": [
  {"tipo": "hablando", "inicio": 0, "fin": 3.4,
   "encuadre": {"escala": 1.2, "x": 150, "y": 0},
   "tarjetas": [{"imagen": "img/a.jpg", "pos": "arriba-der"},
                {"imagen": "img/b.jpg", "pos": "pecho-izq", "entra": 1.8}]},
  {"tipo": "paso", "inicio": 3.4, "fin": 5.4, "numero": 1,
   "titulo": "Abre un conflicto", "titulo_entra": 3.8, "imagen": "img/c.jpg"}]}
```

| Tipo | Para qué | Lleva |
|---|---|---|
| `hablando` | La base: la persona a cuadro | 0 a 3 `tarjetas` |
| `paso` | Abrir cada punto numerado, o una frase de cierre | `titulo`, `imagen`, `numero` opcional |
| `placa` | La frase con más peso, sobre fondo rojo | 1 a 3 `tarjetas` |
| `mosaico` | Una enumeración rápida o prueba social | 4 a 6 `tarjetas` (`m1` a `m5`) |

- Los tiempos son segundos del video final. Cada escena empieza donde termina la anterior.
- `entra` es el `inicio` de la palabra que nombra la idea, sacado de `palabras.json`.
- `encuadre`: `x` e `y` son los píxeles que se recortan a la izquierda y arriba antes de ampliar. Sirve para llevar la cara a un lado y dejar libre el otro para el subtítulo.
- `pos` usa las posiciones fijas del estilo. `caja: [x, y, ancho, alto]` solo si la cara queda en otro sitio.
- `subtitulo`: `{"caja": [x, y, ancho], "color": "negro" | "blanco"}`. Negro en fondo claro, blanco en fondo oscuro.
- `foco`: qué parte de la imagen se ve al recortarla, por ejemplo `"25% 50%"`.
- `marca` (opcional, en la raíz): `{"fondo": "#7f101d"}` cambia el color de las placas.

## Imágenes

Una imagen por idea y **metáfora antes que literalidad**: para "oraciones sin respuesta", una figura melancólica, no un emoji de manos.

1. Las que dé el usuario (sus capturas, productos, fotos).
2. Pinturas de dominio público del Met: `bash $S/imagen_met.sh $P/img 436535 438417`. El número es el "Object ID" de la obra en metmuseum.org. Hay una lista probada en `referencias/imagenes-met.md`.
3. Generadas con Higgsfield, si está conectado. Gasta créditos: di cuánto cuesta y espera el sí.

No uses fotogramas de películas ni fotos de terceros sin avisar de que pueden traer un reclamo de derechos.
