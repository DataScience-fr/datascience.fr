# Notebooks sources des tutoriels

Chaque tutoriel est d'abord un notebook ici, puis converti en markdown dans
`src/content/tutoriels/` par `scripts/convert-notebooks.sh` (nbconvert).

Règles :

- La **première cellule** est de type **raw** et contient le frontmatter YAML du tutoriel
  (mêmes champs que le schéma de la collection `tutoriels` dans `src/content.config.ts`).
- Le nom du fichier est le slug de la page : `premiers-pas-dvf.ipynb` → `/tutoriels/premiers-pas-dvf`.
- Les données sont chargées depuis leur URL publique, jamais depuis un fichier local, pour que
  le notebook reste reproductible.
- Les sorties lourdes (grands tableaux, images) sont à limiter : elles finissent dans la page.

Le markdown converti est versionné : la conversion se fait en local, pas pendant le build du
site. Les notebooks sont eux aussi versionnés avec leurs sorties, pour être lisibles sur GitHub.

```bash
pip install -r notebooks/requirements.txt      # ou : uv pip install -r notebooks/requirements.txt
scripts/convert-notebooks.sh --execute          # exécute puis convertit tous les notebooks
scripts/convert-notebooks.sh notebooks/premiers-pas-dvf.ipynb   # convertit sans exécuter
```

Les graphiques produits sont déplacés dans `public/tutoriels/<nom>/` et référencés en absolu.

Notebooks existants :

- `premiers-pas-dvf.ipynb` : prix médian au m² par commune et par année (niveau débutant).
- `modeliser-prix-dvf.ipynb` : prédire le prix d'un logement avec scikit-learn, référence simple,
  régression, gradient boosting, importance des variables (niveau intermédiaire).
- `dvf-dpe-etiquette-energie.ipynb` : géocodage par lot avec la BAN, jointure DVF-DPE, décote
  des passoires thermiques, gain du modèle avec l'étiquette (niveau avancé, une dizaine de minutes).
