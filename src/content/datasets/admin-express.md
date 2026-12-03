---
title: "Admin Express : les contours administratifs de la France"
description: "Les limites des communes, EPCI, départements et régions produites par l’IGN, prêtes pour la cartographie et les jointures spatiales. Le fond de carte de référence pour tout résultat agrégé par territoire."
pubDate: 2026-11-07
updatedDate: 2026-11-13
tags: [geographie, cartographie]
producteur: "Institut national de l’information géographique et forestière (IGN)"
url: "https://www.data.gouv.fr/datasets/admin-express-admin-express-cog-admin-express-cog-carto-admin-express-cog-carto-pe-admin-express-cog-carto-plus-pe"
licence: "Licence Ouverte 2.0"
formats: [Shapefile, WMS]
themes: [geographie, territoires]
niveau: intermediaire
volume: "Quelques centaines de Mo par millésime ; environ 35 000 communes"
draft: true
---

## Pourquoi ce jeu de données

Dès qu’un résultat est agrégé par commune ou par département, il faut le dessiner, et pour cela
il faut les contours. Admin Express est la référence : il suit le Code officiel géographique de
l’INSEE, ce qui garantit que les codes commune correspondent à ceux des autres jeux de données
publics, DVF et Sirene compris.

## À savoir avant de charger

- Plusieurs déclinaisons existent : la version « COG CARTO » est simplifiée et suffit pour des
  cartes à l’échelle nationale ou régionale ; la version complète est lourde.
- Les communes changent chaque année (fusions) : prendre le millésime correspondant à l’année
  des données à cartographier, sinon des codes ne correspondront plus.
- En métropole, les fichiers sont en projection Lambert 93 ; penser à reprojeter en WGS 84 pour les
  cartes web. GeoPandas lit les fichiers Shapefile directement. Des flux WMS permettent aussi
  d’afficher les contours sans téléchargement.

## Usages typiques

Cartes choroplèthes, jointures spatiales (dans quelle commune tombe ce point), calcul de
surfaces et de densités.
