#!/usr/bin/env bash
# Super Markdown - instalador para macOS / Linux (también Git Bash en Windows)
# Uso:  bash install.sh "/ruta/a/mi/vault" [--sin-ejemplo]
set -euo pipefail

ID="super-markdown"
VAULT="${1:-}"
SIN_EJEMPLO="${2:-}"
HERE="$(cd "$(dirname "$0")" && pwd)"
SRC="$HERE"

[ -n "$VAULT" ] || { echo "Uso: bash install.sh \"/ruta/a/mi/vault\""; exit 1; }
[ -d "$VAULT" ] || { echo "No existe la carpeta del vault: $VAULT"; exit 1; }
OBS="$VAULT/.obsidian"
[ -d "$OBS" ] || { echo "No encuentro $OBS. Abre esa carpeta como vault en Obsidian al menos una vez."; exit 1; }
for f in manifest.json main.js styles.css; do
  [ -f "$SRC/$f" ] || { echo "Falta $f en $SRC. Ejecuta el script desde la carpeta del pack."; exit 1; }
done

# 1. Copiar el plugin
DST="$OBS/plugins/$ID"
mkdir -p "$DST"
cp "$SRC/manifest.json" "$SRC/main.js" "$SRC/styles.css" "$DST/"
echo "[ok] Plugin copiado en $DST"

# 2. Activarlo en community-plugins.json (conserva los demás)
CFG="$OBS/community-plugins.json"
CONTENIDO="$( [ -f "$CFG" ] && tr -d '[:space:]' < "$CFG" || true )"
if [ -z "$CONTENIDO" ] || [ "$CONTENIDO" = "[]" ]; then
  printf '[\n  "%s"\n]\n' "$ID" > "$CFG"
elif ! grep -q "\"$ID\"" "$CFG"; then
  # inserta el id justo después del primer "["
  tmp="$CFG.tmp"
  awk -v id="$ID" 'BEGIN{d=0} { if(!d){ i=index($0,"["); if(i){ print substr($0,1,i); print "  \"" id "\","; rest=substr($0,i+1); if(rest ~ /[^[:space:]]/) print rest; d=1; next } } print }' "$CFG" > "$tmp"
  mv "$tmp" "$CFG"
fi
echo "[ok] Activado en $CFG"

# 3. Nota de ejemplo
if [ "$SIN_EJEMPLO" != "--sin-ejemplo" ]; then
  mkdir -p "$VAULT/Super Markdown"
  cp "$HERE/docs/ejemplo.md" "$VAULT/Super Markdown/Super Markdown - Ejemplo.md"
  echo "[ok] Ejemplo copiado en $VAULT/Super Markdown"
fi

echo
echo 'Listo. En Obsidian: Settings > Community plugins (desactiva el modo restringido si aparece)'
echo 'y recarga con Ctrl/Cmd+P > "Reload app without saving".'
