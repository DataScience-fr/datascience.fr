---
title: "Où trouver des données ouvertes en France : le guide pour la data science"
description: "Les sources de données ouvertes françaises utiles pour apprendre et pratiquer la data science : portails, producteurs, licences, API, et comment choisir un jeu de données selon son projet."
pubDate: 2026-11-06
updatedDate: 2026-11-14
tags: [open-data, sources, datasets]
pilier: true
draft: true
linkedin: "La France est l’un des pays les mieux dotés au monde en données ouvertes, et presque personne ne s’en sert pour apprendre la data science. Le guide des sources, des licences et des API, et comment choisir son premier jeu de données."
---

La France dispose d’un des écosystèmes de données ouvertes les plus riches au monde : un portail
national, un institut statistique qui publie massivement, des données géographiques, météo,
foncières, de transport et d’énergie, le plus souvent sous une licence qui autorise tous les
usages. C’est une matière première idéale pour apprendre la data science sur des cas réels et
compréhensibles. Cette page cartographie les sources principales ; le [catalogue](/datasets) du
site documente les jeux de données un par un.

## Les portails

**data.gouv.fr** est le portail national, opéré par la Direction interministérielle du numérique.
Il référence des dizaines de milliers de jeux de données publiés par l’État, les collectivités,
les opérateurs et des contributeurs. Chaque jeu de données a une page, une licence, des
ressources téléchargeables et une API de catalogue. C’est le point de départ naturel.

**Les portails thématiques et territoriaux** : transport.data.gouv.fr pour la mobilité,
[cartes.gouv.fr](https://cartes.gouv.fr/) et la Géoplateforme de l’IGN pour le géographique, les portails des régions,
départements et métropoles (Paris, Lyon, Bordeaux, Nantes, Rennes et beaucoup d’autres).

**Le portail européen** data.europa.eu agrège les portails nationaux, utile pour comparer entre
pays.

## Les producteurs incontournables

| Producteur | Ce qu’on y trouve | Pour apprendre quoi |
|---|---|---|
| **INSEE** | Population, emploi, entreprises ([Sirene](/datasets/sirene)), revenus, logement, découpages géographiques | Statistique descriptive, jointures, données territoriales |
| **DGFiP (version géolocalisée : data.gouv.fr)** | [Demandes de valeurs foncières](/datasets/dvf) | Nettoyage, agrégation, régression, cartographie |
| **IGN** | Admin Express (contours administratifs), BD TOPO, orthophotos | Géomatique, jointures spatiales |
| **Météo-France** | Observations et climatologies, ouvertes depuis 2024 | Séries temporelles |
| **Ministère de la Transition écologique, ADEME** | Énergie, émissions, diagnostics de performance énergétique | Données environnementales, classification |
| **Santé publique France, ministère de la Santé** | Indicateurs de santé, données d’urgence | Épidémiologie, séries temporelles |
| **France Travail** | Offres d’emploi (API), statistiques du marché du travail | Texte, observatoires |
| **SNCF, RATP, Île-de-France Mobilités** | Horaires, fréquentation, ponctualité | Graphes, séries temporelles |
| **Base Adresse Nationale** | Toutes les adresses de France, avec une API de géocodage désormais opérée par l’IGN sur la Géoplateforme | Géocodage, nettoyage d’adresses |
| **Open Food Facts** | Produits alimentaires, base collaborative | Classification, données incomplètes |

## Les licences, en bref

- **Licence Ouverte 2.0** (Etalab) : la licence la plus courante des administrations
  françaises. Libre réutilisation, y compris commerciale, à condition de citer la source et la
  date de dernière mise à jour.
- **ODbL** : utilisée par OpenStreetMap et certaines collectivités. Réutilisation libre, mais
  une base dérivée doit être partagée sous la même licence.
- **Licences spécifiques** : certaines données (DVF, données de santé) ont leurs propres
  conditions d’utilisation. Toujours lire la page du jeu de données.

Pour un projet d’apprentissage ou un portfolio, la Licence Ouverte ne pose aucune contrainte en
dehors de la mention de la source. Exception notable : DVF, sous Licence Ouverte, interdit la
réidentification des personnes et l’indexation des données par les moteurs de recherche ; ne
publiez pas de ventes individuelles.

## Télécharger ou interroger

La plupart des jeux de données se téléchargent en CSV, de plus en plus souvent en Parquet, un
format plus compact et plus rapide. Beaucoup ont aussi une API : Sirene (INSEE), la Base Adresse
Nationale, les offres d’emploi de France Travail, l’API « tabular » de data.gouv.fr qui permet de
filtrer un CSV sans le télécharger. Une API demande parfois une clé gratuite.

## Choisir son premier jeu de données

- **Un sujet que vous comprenez.** Immobilier, transport de votre ville, résultats électoraux de
  votre commune : la connaissance du contexte permet de repérer les erreurs.
- **Une taille maîtrisable.** Un département de DVF plutôt que la France entière, un mois plutôt
  qu’une décennie.
- **Une documentation existante.** Un jeu de données bien décrit évite des heures de devinettes.
- **Une question précise.** « Analyser les données de transport » n’est pas un projet ; « quelles
  lignes de bus sont le plus souvent en retard le lundi matin » en est un.

Le [catalogue](/datasets) du site indique, pour chaque jeu de données, un niveau, un volume et
les pièges connus.

## Pour aller plus loin

- [Construire un portfolio avec des données publiques](/articles/portfolio-data-science)
- [Premiers pas avec DVF](/tutoriels/premiers-pas-dvf)
