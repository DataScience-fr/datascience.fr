---
title: "Diagnostics de performance énergétique (DPE) des logements existants"
description: "Tous les DPE réalisés depuis juillet 2021, avec l’étiquette énergie, les consommations, la surface, l’année de construction et l’identifiant d’adresse. Une mine pour la modélisation et pour enrichir les données immobilières."
pubDate: 2026-11-07
tags: [energie, logement, jointure]
producteur: "ADEME"
url: "https://www.data.gouv.fr/datasets/dpe-logements-existants-depuis-juillet-2021"
licence: "Licence Ouverte 2.0"
formats: [CSV, API]
themes: [energie, logement]
niveau: intermediaire
volume: "Plusieurs millions de diagnostics, mis à jour en continu ; export complet lourd, API filtrable"
draft: true
---

## Pourquoi ce jeu de données

Chaque DPE décrit un logement : surface, année de construction, type de chauffage, étiquettes
énergie et climat, et depuis 2021 un identifiant d’adresse de la Base Adresse Nationale. C’est
la variable qui manque le plus aux modèles de prix construits sur DVF, et un terrain classique
de classification : prédire l’étiquette à partir des caractéristiques du bâti.

## À savoir avant de charger

- L’export complet dépasse largement la mémoire d’un ordinateur portable. L’API de l’ADEME
  permet de filtrer par département ou par commune et de ne charger que le nécessaire.
- Un logement peut avoir plusieurs DPE (vente puis location, diagnostic refait) : dédupliquer ou
  garder le plus récent.
- La jointure avec DVF se fait sur l’identifiant BAN, donc au niveau de l’adresse, pas du
  logement : dans un immeuble, il faut une règle pour choisir le bon diagnostic, par exemple la
  surface la plus proche.
- Les colonnes sont nombreuses et leur nom a changé entre versions : lire la documentation du
  schéma.

## Usages typiques

Enrichir un modèle de prix immobilier, cartographier les passoires thermiques, prédire une
étiquette, étudier le parc par année de construction.
