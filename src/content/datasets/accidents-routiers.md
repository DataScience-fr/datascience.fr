---
title: "Accidents corporels de la circulation routière (BAAC)"
description: "Chaque accident corporel en France depuis 2005, décrit par ses circonstances, son lieu, ses véhicules et ses usagers, en quatre fichiers à joindre. Un classique pour apprendre les jointures et la classification."
pubDate: 2026-11-07
tags: [securite-routiere, classification, jointure]
producteur: "Ministère de l’Intérieur, Observatoire national interministériel de la sécurité routière"
url: "https://www.data.gouv.fr/datasets/bases-de-donnees-annuelles-des-accidents-corporels-de-la-circulation-routiere-annees-de-2005-a-2025"
licence: "Licence Ouverte"
formats: [CSV]
themes: [securite-routiere, transport]
niveau: intermediaire
volume: "Environ 50 000 accidents par an, répartis en quatre fichiers par année"
draft: true
---

## Pourquoi ce jeu de données

Quatre tables liées par un identifiant d’accident : les caractéristiques (date, heure, lumière,
météo), les lieux (type de route, vitesse), les véhicules et les usagers (gravité, âge, sexe,
équipement de sécurité). C’est un modèle relationnel réaliste, avec des codes à décoder et des
changements de format entre années, et une cible naturelle : la gravité de l’accident.

## À savoir avant de charger

- Les fichiers de 2019 et après utilisent un séparateur et des encodages différents des
  précédents : charger année par année avant de concaténer.
- Les variables sont codées (un chiffre pour la météo, un pour le type de collision) et le
  dictionnaire des codes est indispensable.
- La gravité est très déséquilibrée : les tués sont rares. Une métrique de classification naïve
  donnera un score flatteur et inutile.

## Usages typiques

Classification de la gravité, séries temporelles par heure et par jour, cartographie des zones
accidentogènes, jointure avec les données météo.
