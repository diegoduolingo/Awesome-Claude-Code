#!/usr/bin/env bash
# Prepara una carpeta de proyecto. Uso: instalar.sh carpeta
set -euo pipefail
for c in ffmpeg ffprobe node python3; do command -v "$c" >/dev/null || { echo "Falta $c"; exit 1; }; done
mkdir -p "$1"; cd "$1"
[ -f package.json ] || echo '{"private":true}' > package.json
npm i --no-audit --no-fund hyperframes@0.10.65 gsap@3
python3 -c "import sherpa_onnx, numpy" 2>/dev/null || python3 -m pip install -q sherpa-onnx numpy
