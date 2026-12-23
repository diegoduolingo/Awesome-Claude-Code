#!/usr/bin/env python3
"""Tiempos por palabra en español. Uso: transcribir.py video.mp4 palabras.json [--guion guion.txt]
Con --guion conserva los tiempos pero usa el texto corregido. Requiere: pip install sherpa-onnx numpy"""
import argparse, difflib, json, re, shutil, subprocess, tarfile, unicodedata, urllib.request
from pathlib import Path

MODELO = "sherpa-onnx-nemo-fast-conformer-transducer-es-1424"
URL = f"https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/{MODELO}.tar.bz2"


def modelo():
    base = Path.home() / ".cache" / "editar-video-collage"
    d = base / MODELO
    if not d.exists():
        base.mkdir(parents=True, exist_ok=True)
        print("Descargando el modelo de voz en español (solo la primera vez)...")
        tar, tmp = base / "modelo.tar.bz2", base / "tmp"
        with urllib.request.urlopen(URL) as r, open(tar, "wb") as f:
            shutil.copyfileobj(r, f)
        shutil.rmtree(tmp, ignore_errors=True)
        with tarfile.open(tar) as t:
            t.extractall(tmp, filter="data")
        # El paquete puede traer carpetas anidadas: se usa la que contiene los .onnx
        next(tmp.rglob("encoder*.onnx")).parent.rename(d)
        shutil.rmtree(tmp, ignore_errors=True)
        tar.unlink()
    return d


def reconocer(video):
    import numpy as np, sherpa_onnx
    d = modelo()
    g = lambda n: str(sorted(d.glob(f"{n}*.onnx"))[0])
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", video, "-ac", "1", "-ar", "16000", "-f", "f32le", "-"],
                         capture_output=True, check=True).stdout
    r = sherpa_onnx.OfflineRecognizer.from_transducer(
        encoder=g("encoder"), decoder=g("decoder"), joiner=g("joiner"), tokens=str(d / "tokens.txt"),
        num_threads=4, model_type="nemo_transducer")
    s = r.create_stream()
    s.accept_waveform(16000, np.frombuffer(raw, np.float32))
    r.decode_stream(s)
    out = []
    for t, x in zip(s.result.tokens, s.result.timestamps):
        if t.startswith((" ", "▁")) or not out:
            out.append({"texto": t.strip(" ▁"), "inicio": round(x, 2)})
        else:
            out[-1]["texto"] += t
    return [p for p in out if p["texto"]]


def norma(s):
    s = unicodedata.normalize("NFD", s.lower())
    return re.sub(r"[^a-z0-9]", "", s)


def alinear(pal, guion):
    nuevas = guion.split()
    sm = difflib.SequenceMatcher(None, [norma(p["texto"]) for p in pal], [norma(w) for w in nuevas], autojunk=False)
    out = []
    for op, a, b, c, d in sm.get_opcodes():
        if c == d:
            continue
        if op == "equal":
            out += [{"texto": nuevas[c + i], "inicio": pal[a + i]["inicio"]} for i in range(d - c)]
            continue
        ini = pal[a]["inicio"] if a < len(pal) and b > a else (out[-1]["inicio"] + .15 if out else 0)
        fin = pal[b]["inicio"] if b < len(pal) else ini + .3 * (d - c)
        ini = min(ini, fin)
        out += [{"texto": nuevas[c + i], "inicio": round(ini + (fin - ini) * i / (d - c), 2)} for i in range(d - c)]
    return out


if __name__ == "__main__":
    a = argparse.ArgumentParser()
    a.add_argument("video"); a.add_argument("salida"); a.add_argument("--guion")
    a = a.parse_args()
    p = reconocer(a.video)
    if a.guion:
        p = alinear(p, Path(a.guion).read_text(encoding="utf-8"))
    Path(a.salida).write_text(json.dumps(p, ensure_ascii=False, indent=0), encoding="utf-8")
    print(" ".join(f"{x['texto']}@{x['inicio']:.2f}" for x in p))
