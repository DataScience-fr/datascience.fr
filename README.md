# datascience.fr

La data science en français, avec les données publiques. Site statique généré par
[Astro](https://astro.build), contenu en markdown et YAML, données rafraîchies par GitHub Actions.

- Charte éditoriale : [`docs/charte-editoriale.md`](docs/charte-editoriale.md)
- Déploiement et configuration (o2switch, Cloudflare, Umami, Feednotice) : [`docs/deploiement.md`](docs/deploiement.md)
- Ajouter du contenu : [`docs/contenu.md`](docs/contenu.md)

## Démarrer

```bash
npm install
cp .env.example .env
npm run dev
```

`npm run check` vérifie les types et les schémas de contenu, `npm run build` génère `dist/`.

## Organisation

```
src/content/       articles, tutoriels, formations (YAML), datasets
src/pages/         pages, flux Atom par rubrique, export JSON du catalogue
src/lib/           constantes du site, générateur Atom, libellés
notebooks/         sources .ipynb des tutoriels
scripts/           rafraîchissement des données et de la veille, revue hebdomadaire, file LinkedIn, conversion des notebooks
data/              données rafraîchies automatiquement, versionnées ; sources de veille (YAML)
public/            fichiers servis tels quels (.htaccess, robots.txt, vérification Feednotice)
.github/workflows/ vérification, déploiement FTPS, rafraîchissement hebdomadaire
docs/              charte, déploiement, contenu
```

Code sous licence AGPL-3.0 (voir `LICENSE`), contenus rédactionnels sous licence CC BY-SA 4.0,
données produites par le site sous Licence Ouverte 2.0.
