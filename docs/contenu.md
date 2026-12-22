# Ajouter du contenu

Tout le contenu est dans `src/content/`. Le build échoue si un fichier ne respecte pas le schéma
défini dans `src/content.config.ts` : c'est voulu, c'est la relecture automatique de la forme.

## Articles (`src/content/articles/*.md`)

```yaml
---
title: "Titre de 5 à 120 caractères"
description: "Une ou deux phrases en texte brut, 20 à 300 caractères. Sert d'extrait, de résumé dans le flux et de balise meta."
pubDate: 2026-11-06
updatedDate: 2026-12-01        # facultatif
tags: [metiers, carriere]
pilier: true                   # page de fond mise en avant sur l'accueil
draft: false                   # true tant que le contenu n'est pas relu
linkedin: "Accroche prête à poster, facultative"
---
```

Le nom du fichier est l'URL : `devenir-data-scientist.md` → `/articles/devenir-data-scientist`.

## Tutoriels (`src/content/tutoriels/*.md`)

Mêmes champs que les articles, plus :

```yaml
niveau: debutant               # debutant | intermediaire | avance
langage: python                # python | r | sql | autre
datasets: [dvf]                # identifiants de fiches de la collection datasets
notebook: notebooks/premiers-pas-dvf.ipynb   # source, facultatif
```

De préférence, écrire le tutoriel comme un notebook dans `notebooks/` (voir
`notebooks/README.md`) et le convertir avec `scripts/convert-notebooks.sh`.

## Formations (`src/content/formations/*.yaml`)

```yaml
nom: Data Science & AI Bootcamp
organisme: Le Wagon
url: https://www.lewagon.com/fr/data-science-course
type: bootcamp                 # bootcamp | master | ingenieur | mastere-specialise | licence | mooc | certification | formation-continue | alternance
modalite: hybride              # presentiel | distanciel | hybride
villes: [Paris, Lyon]
duree: 9 semaines à temps plein    # facultatif : absent si non publié par l’organisme
duree_semaines: 9              # facultatif, pour trier
prix_eur: 7900                 # facultatif ; 0 = gratuit ; absent = non communiqué
prix_mention: ttc              # facultatif : ttc | ht | exonere, tel qu’affiché par l’organisme ; absent = non précisé
tva_pct: 20                    # facultatif, seulement si l’organisme publie son taux : HT et TTC sont alors affichés tous les deux
cpf: true                      # facultatif
niveau_entree: Bases de Python
diplome: Titre RNCP de niveau 6
metiers: [data-scientist]      # data-analyst | data-scientist | data-engineer | ml-engineer | ai-engineer | data-architect | autre
resume: >-
  Deux à quatre phrases factuelles, sans superlatifs.
partenaire: false              # true seulement pour un partenariat commercial déclaré
lien_partenaire: https://...   # lien de suivi, facultatif, seulement si partenaire
verifie_le: 2026-11-06         # date de vérification par un humain
ajoute_le: 2026-11-06
```

Règles de la charte : toute formation peut être listée, le résumé est factuel, les prix sont datés.

## Jeux de données (`src/content/datasets/*.md`)

Mêmes champs que les articles, plus :

```yaml
producteur: "INSEE"
url: https://www.data.gouv.fr/datasets/...
licence: "Licence Ouverte 2.0"
formats: [CSV, Parquet]
themes: [economie, territoires]
niveau: intermediaire
volume: "Plus de 30 millions de lignes"
```

Le corps décrit pourquoi ce jeu de données est intéressant pour apprendre et les pièges avant
de le charger. Les tutoriels qui le citent dans `datasets:` sont listés automatiquement en bas.

## Flux de travail hebdomadaire

1. Produire le contenu (souvent avec un agent IA) sur une branche, en `draft: true`.
2. Relire, vérifier les faits, dater la vérification, passer `draft: false`.
3. Ouvrir une pull request : la CI vérifie les schémas et le build.
4. Merger : le site se déploie, Feednotice envoie les nouveautés, `data/linkedin-queue.json`
   contient l'accroche à poster. Une fois postée, ajouter l'identifiant à `data/linkedin-posted.txt`.

## Veille (`data/veille-sources.yaml`)

La rubrique Veille n'est pas une collection : elle est alimentée par les flux RSS ou Atom listés
dans `data/veille-sources.yaml`, lus chaque jour par `scripts/refresh-veille.mjs` qui écrit
`data/veille.json`. Ajouter une source est une décision éditoriale : la liste est versionnée.

Chaque source a un identifiant, un nom, l'URL du flux, des thèmes (`open-data`, `outils`, `ia`,
`reglementation`, `metiers`, `recherche`, `actualite`), une langue, un plafond d'items par
passage, et en option une liste de mots-clés (seuls les items qui en contiennent un sont retenus)
et `extrait: false` pour n'afficher que le titre (sources de presse). `actif: false` suspend une
source sans la supprimer.

Le site n'affiche que le titre, la source, la date et au plus une phrase d'extrait, et renvoie
vers l'article original : pas de reprise de contenu.

Chaque lundi, `scripts/revue-veille.mjs` dépose un brouillon `revue-veille-AAAA-sNN.md` dans les
articles, avec les liens des sept derniers jours groupés par thème. Il reste à rédiger les points
saillants, élaguer, puis passer `draft: false`. La revue publiée part dans le flux des articles,
donc dans le résumé Feednotice et dans la file LinkedIn.

`data/veille-etat.json` garde, par source, la date du dernier succès et le nombre d'échecs
consécutifs ; à partir de sept, le journal du workflow signale un flux probablement mort.

### Rédaction automatique des points saillants

Une tâche planifiée côté Claude démarre une session neuve chaque lundi à 8 h 23 (heure de
Paris), après le passage du workflow de veille. Elle rédige les points saillants du brouillon de
la semaine à partir des seuls items de `data/veille.json`, élague la liste des liens, passe
`draft: false`, et ouvre une pull request « Revue de veille, semaine NN » sur une branche
`veille/revue-AAAA-sNN`. La relecture de la pull request vaut validation : l'éditeur corrige au
besoin et fusionne, sans autre retouche du fichier. C'est la fusion qui publie la revue, l'envoie
aux abonnés et l'ajoute à la file LinkedIn. Si la tâche ne trouve aucun item sur sept jours, elle
n'ouvre pas de pull request. Décision du 7 novembre 2026, revue le 30 novembre 2026 (`draft: false`
dès la pull request).

Le squelette déposé sur `main` le lundi matin par le workflow reste en `draft: true` : il ne
contient pas encore de texte et ne doit pas être publié tel quel.

## Suivi des brouillons

Le workflow « Issues de relecture des brouillons » (`.github/workflows/brouillons.yml`) tient à jour
une issue par contenu en `draft: true`, étiquetée `relecture` et assignée au relecteur (variable
GitHub `RELECTEUR`, défaut `fafournier`). L'issue reprend le lien vers le fichier, les points
signalés dans ses commentaires HTML et une liste de contrôle. Elle se ferme automatiquement quand
le fichier passe en `draft: false` sur `main`, et se rouvre s'il redevient brouillon. Le workflow
tourne à chaque modification du contenu sur `main`, chaque lundi, et à la demande. En local,
`GITHUB_TOKEN= node scripts/brouillons-issues.mjs` affiche ce qu'il ferait sans rien modifier.

## Observatoire (`data/observatoire-metiers.yaml`)

La page `/observatoire` est alimentée par `scripts/refresh-observatoire.mjs`, lancé chaque mardi
par le workflow « Observatoire des métiers de la data ». Il interroge l'API Marché du travail de
France Travail pour chaque métier de `data/observatoire-metiers.yaml` (codes ROME 4.0), en France et
par région : offres (OFF_1), demandeurs d'emploi (DE_1) et embauches (EMB_1), trimestriels. Le
résultat va dans `data/observatoire/marche-travail.json` et est exporté en CSV sous Licence Ouverte
à `/observatoire/marche-travail.csv`. Ajouter un métier est une décision éditoriale : vérifier son
code dans l'API ROME 4.0 (`node scripts/france-travail.mjs --sonde` liste les métiers de la data).

Le même script collecte la tension du recrutement (PERSP_2, annuelle, niveau de 1 à 5 et sept
facteurs) dans `data/observatoire/tension.json`, exportée à `/observatoire/tension.csv`. L'indicateur
de salaires en poste (SAL_3) existe dans l'API mais ne renvoie aucune valeur pour ces codes ROME.

Chaque métier a sa page `/observatoire/<slug>` (slug tiré du libellé) : courbe offres et demandeurs,
carte de la tension par région, facteurs de tension, formations du comparateur. La correspondance
entre code ROME et champ `metiers` des fiches formation est la table `COMPARATEUR` de
`src/lib/observatoire.ts`, à compléter quand un métier est ajouté. Les contours des régions
(`src/data/geo/regions-metropole.ts`) viennent d'IGN Admin Express via france-geojson.
