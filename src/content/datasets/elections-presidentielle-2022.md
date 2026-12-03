---
title: "Résultats de l’élection présidentielle de 2022 par commune"
description: "Les résultats définitifs des deux tours, par commune et par bureau de vote. Des données simples et connues de tous, parfaites pour s’entraîner à nettoyer un tableau large et à cartographier."
pubDate: 2026-11-07
updatedDate: 2026-11-13
tags: [elections, territoires]
producteur: "Ministère de l’Intérieur"
url: "https://www.data.gouv.fr/datasets/election-presidentielle-des-10-et-24-avril-2022-resultats-definitifs-du-1er-tour"
licence: "Non précisée sur data.gouv.fr ; données publiques du ministère de l’Intérieur"
formats: [XLSX, TXT]
themes: [politique, territoires]
niveau: debutant
volume: "Environ 35 000 lignes par tour au niveau communal, 70 000 au niveau des bureaux de vote"
draft: true
---

## Pourquoi ce jeu de données

Tout le monde comprend un résultat électoral, ce qui en fait un excellent support pour apprendre
la préparation des données : le fichier est « large », avec un bloc de colonnes répété par
candidat, qu’il faut transformer en format long avant toute analyse. Joint aux populations et aux
revenus de l’INSEE, il devient un cas d’analyse territoriale complet.

## À savoir avant de charger

- Le format large à colonnes répétées (nom, voix, pourcentage pour chaque candidat) demande une
  transformation en format long ; c’est le cœur de l’exercice.
- Les codes commune sont parfois dans deux colonnes (département et commune) à concaténer pour
  retrouver le code INSEE.
- La licence n’est pas renseignée sur la page data.gouv.fr des résultats définitifs : les
  résultats électoraux sont des données publiques, mais citer la source reste la règle.

## Usages typiques

Format long, cartes par commune, corrélation avec le revenu ou la densité, comparaison entre
scrutins.
