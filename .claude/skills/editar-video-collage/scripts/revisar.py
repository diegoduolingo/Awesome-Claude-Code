#!/usr/bin/env python3
"""Reglas del estilo. Uso: revisar.py plan.json [video_final.mp4 hoja.jpg]
Sin video revisa el plan; con video revisa también el archivo y crea una hoja de contacto."""
import json, re, subprocess, sys
from pathlib import Path

plan_f = Path(sys.argv[1]); plan = json.loads(plan_f.read_text(encoding="utf-8")); E = plan["escenas"]
err, av = [], []
eventos, usadas = [], {}
if abs(E[0]["inicio"]) > .01: err.append("La primera escena debe empezar en 0")
for i, e in enumerate(E):
    n, d = f"escena {i + 1} ({e['tipo']}, {e['inicio']}s)", e["fin"] - e["inicio"]
    if e["tipo"] not in ("hablando", "paso", "placa", "mosaico"): err.append(f"{n}: tipo desconocido")
    if d <= 0: err.append(f"{n}: duración no válida")
    if i and abs(E[i - 1]["fin"] - e["inicio"]) > .01: err.append(f"{n}: hay hueco o solape con la anterior")
    T = e.get("tarjetas", [])
    if e["tipo"] == "hablando" and len(T) > 3: err.append(f"{n}: máximo 3 tarjetas sobre la persona")
    if e["tipo"] == "mosaico" and len(T) < 4: err.append(f"{n}: un mosaico lleva de 4 a 6 imágenes")
    if e["tipo"] == "placa" and not 1 <= len(T) <= 3: err.append(f"{n}: una placa lleva de 1 a 3 imágenes")
    if e["tipo"] == "paso" and len(e["titulo"].split()) > 9: err.append(f"{n}: título de más de 9 palabras")
    if e["tipo"] == "paso" and not 1 <= d <= 3: av.append(f"{n}: un paso dura de 1 a 3 s (dura {d:.1f})")
    eventos.append(e["inicio"])
    for t in T:
        x = t.get("entra", e["inicio"]); eventos.append(x)
        if not e["inicio"] <= x < e["fin"]: err.append(f"{n}: una tarjeta entra fuera de la escena ({x}s)")
    for im in [t["imagen"] for t in T] + ([e["imagen"]] if "imagen" in e else []):
        if not (plan_f.parent / im).exists(): err.append(f"{n}: falta la imagen {im}")
        if im in usadas: av.append(f"{n}: la imagen {im} ya se usó en la {usadas[im]}")
        usadas[im] = f"escena {i + 1}"
ev = sorted(set(eventos)) + [E[-1]["fin"]]
for a, b in zip(ev, ev[1:]):
    if b - a > 4: err.append(f"{b - a:.1f}s sin ningún cambio visual a partir de {a}s (máximo 4)")
    elif b - a > 3: av.append(f"{b - a:.1f}s sin cambio visual a partir de {a}s (ideal 3 o menos)")
if len(sys.argv) > 2:
    v = sys.argv[2]
    p = json.loads(subprocess.run(["ffprobe", "-v", "error", "-show_streams", "-show_format", "-of", "json", v], capture_output=True, text=True, check=True).stdout)
    s = next(x for x in p["streams"] if x["codec_type"] == "video")
    if (s["width"], s["height"]) != (1080, 1920): err.append(f"Tamaño {s['width']}x{s['height']}, debe ser 1080x1920")
    if abs(float(p["format"]["duration"]) - E[-1]["fin"]) > .15: err.append(f"Duración {p['format']['duration']}s, el plan dice {E[-1]['fin']}s")
    if not any(x["codec_type"] == "audio" for x in p["streams"]): err.append("El video no tiene audio")
    else:
        r = subprocess.run(["ffmpeg", "-hide_banner", "-i", v, "-vn", "-af", "loudnorm=print_format=json", "-f", "null", "-"], capture_output=True, text=True).stderr
        lufs = float(re.search(r'"input_i" : "([-\d.]+)"', r).group(1))
        print(f"Volumen: {lufs} LUFS")
        if not -16 <= lufs <= -12: err.append(f"Volumen {lufs} LUFS (debe estar entre -16 y -12)")
    if len(sys.argv) > 3:
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", v, "-vf", f"fps=1,scale=216:-1,tile=9x{-(-int(E[-1]['fin'] + 1) // 9)}", "-frames:v", "1", sys.argv[3]], check=True)
        print("Hoja de contacto:", sys.argv[3])
for x in av: print("AVISO ", x)
for x in err: print("ERROR ", x)
print("Aprobado" if not err else f"{len(err)} errores por corregir")
sys.exit(bool(err))
