#!/usr/bin/env bash
# Convertit les notebooks de notebooks/ en markdown dans src/content/tutoriels/.
#
# Un notebook est publié si sa première cellule est une cellule « raw » contenant
# le frontmatter YAML du tutoriel (title, description, pubDate, niveau, ...).
# nbconvert recopie une cellule raw telle quelle, ce qui donne un fichier markdown
# directement valide pour la collection.
#
# Les images produites (graphiques) sont déplacées dans public/tutoriels/<nom>/ et
# référencées par leur URL absolue, pour rester hors de la collection de contenu.
#
# Usage : scripts/convert-notebooks.sh [--execute] [notebook.ipynb ...]
#   --execute  exécute les notebooks avant conversion (nécessite notebooks/requirements.txt).
#   Sans argument, tous les notebooks de notebooks/ sont convertis.
set -euo pipefail
cd "$(dirname "$0")/.."

EXEC=()
if [[ "${1:-}" == "--execute" ]]; then EXEC=(--execute --ExecutePreprocessor.timeout=1200); shift; fi

shopt -s nullglob
NBS=("$@")
if [[ ${#NBS[@]} -eq 0 ]]; then NBS=(notebooks/*.ipynb); fi

for nb in "${NBS[@]}"; do
  name="$(basename "$nb" .ipynb)"
  python3 -m nbconvert --to markdown "${EXEC[@]}" --log-level WARN \
    --output-dir src/content/tutoriels --output "$name" "$nb"
  md="src/content/tutoriels/$name.md"
  # nbconvert ajoute un saut de ligne avant le frontmatter : on le retire.
  sed -i '1{/^$/d}' "$md"
  # Images : vers public/tutoriels/<nom>/, chemins réécrits en absolu.
  if [[ -d "src/content/tutoriels/${name}_files" ]]; then
    rm -rf "public/tutoriels/$name"
    mkdir -p "public/tutoriels"
    mv "src/content/tutoriels/${name}_files" "public/tutoriels/$name"
    sed -i "s#(${name}_files/#(/tutoriels/${name}/#g" "$md"
  fi
  echo "→ $md"
done
