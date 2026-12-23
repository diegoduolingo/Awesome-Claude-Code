#!/usr/bin/env python3
"""Convierte plan.json en un proyecto HyperFrames. Uso: construir.py plan.json carpeta_salida
Aplica el estilo fijo: el plan decide QUÉ aparece y CUÁNDO; aquí se decide CÓMO se ve."""
import html, json, shutil, subprocess, sys
from pathlib import Path

SKILL = Path(__file__).resolve().parent.parent
MARCA = {"fondo": "#7f101d", "claro": "#ffffff", "oscuro": "#0b0b0b"}
# Posiciones fijas medidas en la referencia (lienzo 1080x1920): x, y, ancho, alto
POS = {
    "arriba-der": (580, 130, 420, 550), "arriba-izq": (60, 130, 420, 550), "arriba-ancha": (110, 130, 860, 440),
    "pecho-izq": (50, 1240, 440, 440), "pecho-centro": (300, 1290, 440, 460), "pecho-der": (560, 1430, 400, 420),
    "placa-izq": (50, 300, 490, 640), "placa-der": (560, 760, 470, 800), "placa-abajo": (50, 1010, 470, 700),
    "placa-centro": (180, 620, 720, 800), "paso": (170, 470, 740, 1060),
    "m1": (20, 60, 480, 620), "m2": (420, 270, 480, 640), "m3": (590, 580, 470, 640),
    "m4": (440, 1000, 480, 640), "m5": (30, 1180, 480, 620),
}
FUNDIDO = 0.2
ENLACES = set("a al con cuando de del el en es la las lo los mi no o para por que se sin su te tu un una y yo".split())


def caja(t):
    x, y, w, h = t.get("caja") or POS[t["pos"]]
    return f"left:{x}px;top:{y}px;width:{w}px;height:{h}px"


def repartir(palabras, esc):
    """Palabras de cada escena. Los enlaces finales ("y", "o", "que") pasan a la escena siguiente."""
    por = [[p for p in palabras if e["inicio"] - .05 <= p["inicio"] < e["fin"] - .05] for e in esc]
    for i in range(len(esc) - 1):
        while (esc[i + 1]["tipo"] != "paso" and por[i] and por[i][-1]["texto"].lower() in ENLACES
               and esc[i]["fin"] - por[i][-1]["inicio"] <= .6):
            por[i + 1].insert(0, por[i].pop())
    return por


def subtitulos(ps, ini, fin, limite=22, maxpal=4):
    """Agrupa en frases cortas; corta en puntuación, pausas y largo."""
    grupos, g = [], []
    for i, p in enumerate(ps):
        if g and (len(g) >= maxpal or len(" ".join(x["texto"] for x in g + [p])) > limite
                  or g[-1]["texto"][-1] in ".,;:?!" or p["inicio"] - g[-1]["inicio"] > .9):
            grupos.append(g); g = []
        g.append(p)
    if g:
        grupos.append(g)
    # Una frase no termina en palabra de enlace: pasa a la siguiente
    for i in range(len(grupos) - 1):
        while len(grupos[i]) > 1 and grupos[i][-1]["texto"].lower() in ENLACES:
            grupos[i + 1].insert(0, grupos[i].pop())
    out = []
    for i, g in enumerate(grupos):
        a = max(ini, g[0]["inicio"])
        b = max(a, grupos[i + 1][0]["inicio"]) if i + 1 < len(grupos) else fin
        out.append((" ".join(x["texto"] for x in g).rstrip(".,;:"), a, b))
    return [s for s in out if s[2] - s[1] > .05]


def main():
    plan_f, out = Path(sys.argv[1]).resolve(), Path(sys.argv[2]).resolve()
    plan = json.loads(plan_f.read_text(encoding="utf-8"))
    base = plan_f.parent
    ruta = lambda p: (base / p).resolve()
    palabras = json.loads(ruta(plan["palabras"]).read_text(encoding="utf-8"))
    marca = {**MARCA, **plan.get("marca", {})}
    esc = plan["escenas"]
    dur = esc[-1]["fin"]
    (out / "medios").mkdir(parents=True, exist_ok=True)
    for f in (SKILL / "fuentes").glob("*.woff2"):
        shutil.copy(f, out / "medios" / f.name)
    gsap = out / "node_modules/gsap/dist/gsap.min.js"
    if not gsap.exists():
        sys.exit(f"Falta GSAP: ejecuta primero  bash {SKILL}/scripts/instalar.sh {out}")
    shutil.copy(gsap, out / "medios/gsap.min.js")

    # Fotogramas clave frecuentes (búsqueda exacta) y voz normalizada a -14 LUFS
    vid = out / "medios/base.mp4"
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(ruta(plan["video"])), "-t", str(dur), "-an", "-r", "30",
                    "-c:v", "libx264", "-preset", "veryfast", "-crf", "15", "-g", "15", "-pix_fmt", "yuv420p", str(vid)], check=True)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(ruta(plan["video"])), "-t", str(dur), "-vn",
                    "-af", "loudnorm=I=-14:TP=-1.5:LRA=7", "-ar", "48000", "-c:a", "aac", "-b:a", "192k",
                    str(out / "medios/voz.m4a")], check=True)

    imgs = {}

    def img(p):
        if p not in imgs:
            o = ruta(p)
            if not o.exists():
                sys.exit(f"No existe la imagen: {o}")
            imgs[p] = f"medios/img{len(imgs):02d}{o.suffix.lower()}"
            shutil.copy(o, out / imgs[p])
        return imgs[p]

    por_escena = repartir(palabras, esc)
    cuerpo, js, n = [], [], 0

    def clip(cls, ini, fin, contenido, estilo="", z=1):
        nonlocal n
        n += 1
        cuerpo.append(f'<div id="c{n}" class="clip {cls}" data-start="{ini:.3f}" data-duration="{fin - ini:.3f}" '
                      f'data-track-index="{z}" style="z-index:{z};{estilo}">{contenido}</div>')
        return f"c{n}"

    for k, e in enumerate(esc):
        a, b, tipo = e["inicio"], e["fin"], e["tipo"]
        if tipo == "hablando":
            q = e.get("encuadre", {})
            s = q.get("escala", 1)
            js.append(f'tl.set("#camara",{{scale:{s},x:{-q.get("x", 0) * s:.1f},y:{-q.get("y", 0) * s:.1f}}},{a:.3f});')
        else:
            clip("fondo", a, b, "", z=2)
        for i, t in enumerate(e.get("tarjetas", [])):
            entra = t.get("entra", a)
            cid = clip("tarjeta", entra, t.get("sale", b),
                       f'<img id="i{n + 1}" src="{img(t["imagen"])}" style="object-position:{t.get("foco", "50% 50%")}">', caja(t), 10 + i)
            # En el primer cuadro de una escena la tarjeta ya está puesta (corte seco)
            if entra > a + .02:
                js.append(f'tl.fromTo("#{cid} img",{{opacity:0}},{{opacity:1,duration:{FUNDIDO},ease:"none"}},{entra:.3f});')
        if tipo == "paso":
            x, y, w, h = POS["paso"]
            num = e.get("numero")
            clip("tarjeta", a, b, f'<img src="{img(e["imagen"])}" style="object-position:{e.get("foco", "50% 50%")}">', caja({"pos": "paso"}), 10)
            if num:
                clip("numero", a, b, f"<span>{html.escape(str(num))}°</span>", z=30)
            clip("titulo", e.get("titulo_entra", a), b, html.escape(e["titulo"]), "" if num else "top:270px;", 30)
            continue
        c = e.get("subtitulo", {})
        mosaico, placa = tipo == "mosaico", tipo == "placa"
        color = c.get("color", "blanco" if tipo != "hablando" else "negro")
        x, y, w = c.get("caja") or ((60, 940, 960) if mosaico else (560, 500, 480) if placa else (590, 800, 450))
        for txt, i0, i1 in subtitulos(por_escena[k], a, b, 28 if mosaico else 22, 5 if mosaico else 4):
            t = html.escape(txt)
            if mosaico:
                clip("sub justo", i0, i1, t, f"left:{x}px;top:{y}px;width:{w}px", 40)
            elif placa:
                clip("sub placa", i0, i1, f'<span class="nitido">{t}</span><span class="borroso" aria-hidden="true" data-layout-ignore>{t}</span>',
                     f"left:{x}px;top:{y}px;width:{w}px", 40)
            else:
                clip(f"sub {color}", i0, i1, t, f"left:{x}px;top:{y}px;width:{w}px", 40)

    caras = "".join(f'@font-face{{font-family:Inter;font-weight:{w};src:url(medios/inter-latin-{w}-normal.woff2) format("woff2")}}' for w in (400, 700, 800))
    (out / "index.html").write_text(f"""<!doctype html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=1080,height=1920">
<script src="medios/gsap.min.js"></script>
<style>{caras}
*{{box-sizing:border-box;margin:0;padding:0}}
html,body{{width:1080px;height:1920px;overflow:hidden;background:{marca['fondo']}}}
#root{{position:relative;width:1080px;height:1920px;overflow:hidden;font-family:Inter,sans-serif}}
#camara{{position:absolute;inset:0;transform-origin:0 0;z-index:1}}
#camara video{{width:1080px;height:1920px;object-fit:cover}}
.clip{{position:absolute}}
.fondo{{inset:0;background:{marca['fondo']}}}
.tarjeta{{overflow:hidden;box-shadow:0 6px 22px rgba(0,0,0,.22)}}
.tarjeta img{{width:100%;height:100%;object-fit:cover;display:block;transform:scale(1.05)}}
.numero{{top:120px;left:0;width:1080px;text-align:center;color:{marca['claro']};font-weight:800;font-size:150px;line-height:1;letter-spacing:-.05em}}
.numero span{{display:inline-block;border-bottom:7px solid {marca['claro']};padding-bottom:6px}}
.titulo{{left:130px;top:305px;width:820px;color:{marca['claro']};font-weight:800;font-size:64px;line-height:1.08;letter-spacing:-.035em;text-align:justify;text-align-last:justify}}
.sub{{font-size:52px;line-height:1.05;letter-spacing:-.045em;text-align:center;font-weight:400;text-wrap:balance}}
.negro{{color:{marca['oscuro']}}}
.blanco{{color:{marca['claro']};text-shadow:0 2px 10px rgba(0,0,0,.55)}}
.justo{{color:{marca['claro']};font-weight:700;font-size:62px;text-align:justify;text-align-last:justify;text-shadow:0 2px 14px rgba(0,0,0,.6)}}
.placa{{color:{marca['claro']};font-weight:700;font-size:56px}}
.placa span{{display:block;padding:6px 0}}
.nitido{{-webkit-mask-image:linear-gradient(90deg,transparent 8%,#000 26%,#000 74%,transparent 92%);mask-image:linear-gradient(90deg,transparent 8%,#000 26%,#000 74%,transparent 92%)}}
.borroso{{position:absolute;inset:0;filter:blur(3.5px);-webkit-mask-image:linear-gradient(90deg,#000 8%,transparent 26%,transparent 74%,#000 92%);mask-image:linear-gradient(90deg,#000 8%,transparent 26%,transparent 74%,#000 92%)}}
</style></head><body>
<div id="root" data-composition-id="root" data-start="0" data-duration="{dur}" data-width="1080" data-height="1920" data-fps="30">
<div id="camara"><video id="base" src="medios/base.mp4" muted playsinline data-start="0" data-duration="{dur}" data-track-index="0"></video></div>
<audio id="voz" src="medios/voz.m4a" data-start="0" data-duration="{dur}" data-track-index="50"></audio>
{chr(10).join(cuerpo)}
</div>
<script>
const tl=gsap.timeline({{paused:true}});
{chr(10).join(js)}
tl.set({{}},{{}},{dur});
window.__timelines=window.__timelines||{{}};window.__timelines["root"]=tl;
</script></body></html>
""", encoding="utf-8")
    print(f"Listo: {out / 'index.html'} ({dur}s, {len(esc)} escenas, {len(imgs)} imágenes)")


if __name__ == "__main__":
    main()
