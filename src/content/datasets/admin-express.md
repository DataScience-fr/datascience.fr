---
title: "Admin Express : les contours administratifs de la France"
description: "Les limites des communes, EPCI, départements et régions produites par l’IGN, prêtes pour la cartographie et les jointures spatiales. Le fond de carte de référence pour tout résultat agrégé par territoire."
pubDate: 2026-11-07
updatedDate: 2026-11-13
tags: [geographie, cartographie]
producteur: "Institut national de l’information géographique et forestière (IGN)"
url: "https://www.data.gouv.fr/datasets/admin-express-admin-express-cog-admin-express-cog-carto-admin-express-cog-carto-pe-admin-express-cog-carto-plus-pe"
licence: "Licence Ouverte 2.0"
formats: [GeoPackage, GeoParquet, Shapefile, WMS, WFS]
themes: [geographie, territoires]
niveau: intermediaire
volume: "Quelques centaines de Mo par millésime ; environ 35 000 communes"
draft: true
---

## Pourquoi ce jeu de données

Dès qu’un résultat est agrégé par commune ou par département, il faut le dessiner, et pour cela
il faut les contours. Admin Express est la référence. Ses déclinaisons COG et COG CARTO suivent
le Code officiel géographique de l’INSEE au 1er janvier, ce qui garantit que les codes commune
correspondent à ceux des autres jeux de données publics, DVF et Sirene compris. L’édition
ADMIN EXPRESS simple, mensuelle, reflète l’état à la date d’extraction.

## À savoir avant de charger

- Plusieurs déclinaisons existent : la version « COG CARTO » est simplifiée et suffit pour des
  cartes à l’échelle nationale ou régionale ; la version complète est lourde.
- Les communes changent chaque année (fusions) : prendre le millésime correspondant à l’année
  des données à cartographier, sinon des codes ne correspondront plus.
- En métropole, les fichiers sont en projection Lambert 93, et en projections UTM locales outre-mer.
  Pour les cartes web, reprojeter en WGS 84 ou télécharger directement l’édition WGS 84 qui
  couvre toute la France.
- Depuis le millésime 2025, les fichiers sont livrés en GeoPackage, et aussi en GeoParquet pour
  l’édition WGS 84 de 2026. Le Shapefile s’arrête au millésime 2024. Les archives sont au
  format .7z : les décompresser avant lecture (par exemple avec py7zr). GeoPandas lit ensuite
  directement les GeoPackage et GeoParquet.
- Des flux WMS permettent d’afficher les contours sans téléchargement, et des flux WFS
  d’interroger les géométries.

## Usages typiques

Cartes choroplèthes, jointures spatiales (dans quelle commune tombe ce point), calcul de
surfaces et de densités.
