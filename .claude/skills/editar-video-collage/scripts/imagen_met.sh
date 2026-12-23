#!/usr/bin/env bash
# Descarga pinturas de la colección abierta del Met. Uso: imagen_met.sh carpeta ID [ID...]
set -euo pipefail
d=$1; shift; mkdir -p "$d"
printf '%s\n' "$@" | xargs -P 8 -I{} curl -sf --max-time 30 -o "$d/{}.jpg" "https://storage.googleapis.com/gcs-public-data--met/{}/0.jpg"
