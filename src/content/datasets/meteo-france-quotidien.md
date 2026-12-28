---
title: "Données climatologiques quotidiennes de Météo-France"
description: "Températures, précipitations, vent et ensoleillement mesurés chaque jour par les stations de Météo-France, parfois depuis le XIXe siècle. Des décennies de mesures quotidiennes pour pratiquer les séries temporelles."
pubDate: 2026-11-07
updatedDate: 2026-11-13
tags: [meteo, series-temporelles]
producteur: "Météo-France"
url: "https://www.data.gouv.fr/datasets/donnees-climatologiques-de-base-quotidiennes"
licence: "Licence Ouverte 2.0"
formats: [CSV]
themes: [meteo, environnement]
niveau: debutant
volume: "Plus de 600 fichiers CSV compressés, par département, par période et par groupe de paramètres"
draft: true
---

## Pourquoi ce jeu de données

Mises en ligne fin 2023 et librement réutilisables depuis le 1er janvier 2024, les données de
Météo-France sont bien documentées, longues dans le temps et
parlantes pour tout le monde. On y pratique les séries temporelles :
saisonnalité, tendance, valeurs manquantes, agrégation par mois ou par an, comparaison entre
stations.

## À savoir avant de charger

- Les fichiers sont découpés par département et par période : avant 1950 (fichiers « avant-1949 »,
  1949 inclus), de 1950 à l’année N-2 (aujourd’hui 1950-2024), puis les deux dernières années
  (2025-2026). Les mises à jour sont annuelles avant 1950, mensuelles de 1950 à N-2 et
  quotidiennes pour les deux dernières années : concaténer pour une série complète.
- Chaque période existe en général en deux fichiers : précipitations, températures et vent d’un
  côté, autres paramètres de l’autre. Avant 1950, certains départements n’ont que le premier.
- Toutes les stations n’ont pas toutes les variables ni toute la période : vérifier la
  couverture avant de comparer.
- Les variables portent des codes courts (RR pour les précipitations, TN et TX pour les
  températures minimale et maximale) décrits dans le fichier de documentation joint.

## Usages typiques

Tendance des températures sur un siècle, nombre de jours de gel ou de canicule par an,
corrélation entre météo et un autre phénomène daté (ventes, accidents, consommation).
