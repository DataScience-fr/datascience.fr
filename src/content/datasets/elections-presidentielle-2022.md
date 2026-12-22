---
title: "Résultats de l’élection présidentielle de 2022 par commune"
description: "Les résultats définitifs des deux tours (un jeu distinct par tour sur data.gouv.fr), par commune et par bureau de vote. Des données simples et connues de tous, parfaites pour s’entraîner à nettoyer un tableau large et à cartographier."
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

- Chaque tour est un jeu de données distinct : le lien de cette fiche mène au 1er tour, le
  [2nd tour](https://www.data.gouv.fr/datasets/election-presidentielle-des-10-et-24-avril-2022-resultats-definitifs-du-2nd-tour)
  a sa propre page, avec les mêmes niveaux (commune, bureau de vote, etc.).
- Le format large répète, pour chaque candidat, un bloc de sept colonnes (N°Panneau, Sexe, Nom,
  Prénom, Voix, % Voix/Ins, % Voix/Exp) ; il demande une transformation en format long, c’est le
  cœur de l’exercice.
- Piège : l’en-tête ne nomme que le bloc du premier candidat. Le fichier communal du 1er tour a
  26 colonnes d’en-tête pour 103 champs par ligne (28 pour 105 au niveau des bureaux de vote) :
  il faut reconstruire les noms des colonnes suivantes avant de charger.
- Les fichiers TXT sont encodés en ISO-8859-1 (latin-1), avec le point-virgule comme séparateur
  et des fins de ligne Windows (CRLF).
- Le code commune est toujours réparti sur deux colonnes (« Code du département » et « Code de la
  commune », sur trois caractères). L’outre-mer est codé ZA, ZB, ZC, ZD, ZM, ZN, ZP, ZS, ZW et ZX,
  et les Français de l’étranger ZZ : une simple concaténation ne donne pas le code INSEE pour ces
  lignes. Paris, Lyon et Marseille n’y figurent qu’au niveau de la commune, sans arrondissements.
- La licence n’est pas renseignée sur la page data.gouv.fr des résultats définitifs : les
  résultats électoraux sont des données publiques, mais citer la source reste la règle.

## Usages typiques

Format long, cartes par commune, corrélation avec le revenu ou la densité, comparaison entre
scrutins.
