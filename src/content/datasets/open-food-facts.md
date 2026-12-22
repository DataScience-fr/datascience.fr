---
title: "Open Food Facts : la base collaborative des produits alimentaires"
description: "Plusieurs millions de produits avec ingrédients, valeurs nutritionnelles, labels et Nutri-Score, saisis par des contributeurs. Des données riches, incomplètes et bruitées : l’école de la qualité des données."
pubDate: 2026-11-07
tags: [alimentation, qualite-des-donnees, classification]
producteur: "Open Food Facts (association)"
url: "https://www.data.gouv.fr/datasets/open-food-facts-produits-alimentaires-ingredients-nutrition-labels"
licence: "ODbL"
formats: [CSV, Parquet, API]
themes: [alimentation, sante]
niveau: intermediaire
volume: "Plusieurs millions de produits, plus de 200 colonnes ; export complet de plusieurs Go, Parquet recommandé"
draft: true
---

## Pourquoi ce jeu de données

Open Food Facts est l’inverse des données administratives : saisi par des bénévoles, il est
immense, hétérogène et plein de trous. C’est précisément ce qui le rend formateur. Valeurs
manquantes, doublons, unités incohérentes, catégories libres : tout ce qu’on rencontre en
entreprise, sur un sujet que tout le monde comprend. Et le Nutri-Score offre une cible de
classification dont la règle de calcul est publique, donc vérifiable.

## À savoir avant de charger

- Le CSV est séparé par des tabulations et encodé en UTF-8 : `sep="\t"` avec pandas.
- Ne jamais charger le CSV complet en mémoire avec pandas sans sélectionner des colonnes ; le
  Parquet et DuckDB sont faits pour cela. Le Parquet, hébergé sur Hugging Face, est une version
  simplifiée de l’export JSONL : ses colonnes ne sont pas celles du CSV.
- La base est sous licence ODbL, qui impose de partager sous la même licence toute base dérivée
  publiée ; les contenus individuels sont sous DbCL et les photos des produits sous CC BY-SA.
- Deux versions de l’algorithme du Nutri-Score coexistent (2021 et 2023) : vérifier laquelle a
  servi à calculer `nutriscore_grade` avant d’en faire une cible de classification.
- Les champs de catégorie et de marque sont saisis librement : prévoir une normalisation.

## Usages typiques

Nettoyage à grande échelle, prédiction du Nutri-Score, analyse des ingrédients, comparaison entre
pays.
