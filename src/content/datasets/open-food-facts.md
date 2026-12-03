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

- Ne jamais charger le CSV complet en mémoire avec pandas sans sélectionner des colonnes ; le
  Parquet et DuckDB sont faits pour cela.
- La licence ODbL impose de partager sous la même licence toute base dérivée publiée.
- Les champs de catégorie et de marque sont saisis librement : prévoir une normalisation.

## Usages typiques

Nettoyage à grande échelle, prédiction du Nutri-Score, analyse des ingrédients, comparaison entre
pays.
