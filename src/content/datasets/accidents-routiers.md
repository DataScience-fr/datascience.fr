---
title: "Accidents corporels de la circulation routière (BAAC)"
description: "Chaque accident corporel en France depuis 2005, décrit par ses circonstances, son lieu, ses véhicules et ses usagers, en quatre fichiers à joindre. Un classique pour apprendre les jointures et la classification."
pubDate: 2026-11-07
tags: [securite-routiere, classification, jointure]
producteur: "Ministère de l’Intérieur, Observatoire national interministériel de la sécurité routière"
url: "https://www.data.gouv.fr/datasets/bases-de-donnees-annuelles-des-accidents-corporels-de-la-circulation-routiere-annees-de-2005-a-2025"
licence: "Licence Ouverte 1.0"
formats: [CSV]
themes: [securite-routiere, transport]
niveau: intermediaire
volume: "De 55 000 à 87 000 accidents par an selon l’année (environ 55 000 en 2025), en quatre fichiers par année"
draft: true
---

## Pourquoi ce jeu de données

Quatre tables liées par un identifiant d’accident : les caractéristiques (date, heure, lumière,
météo), les lieux (type de route, et vitesse maximale autorisée depuis 2019), les véhicules et
les usagers (gravité, âge, sexe, équipement de sécurité). C’est un modèle relationnel réaliste,
avec des codes à décoder et des changements de format entre années. La cible naturelle est la
gravité. Elle est renseignée pour chaque usager (`grav` : indemne, tué, blessé hospitalisé,
blessé léger) et doit être agrégée pour obtenir une gravité par accident.

## À savoir avant de charger

- Le format change en 2019. Jusqu’en 2018, le séparateur est la virgule (la tabulation pour
  `caracteristiques_2009`) et les fichiers caractéristiques sont en Latin-1. Depuis 2019, le
  séparateur est le point-virgule, les valeurs sont entre guillemets et l’encodage est UTF-8 :
  charger année par année avant de concaténer.
- La structure change aussi en 2019 : ajout de `id_vehicule` et `vma`, et la variable `secu` est
  éclatée en `secu1` à `secu3`. En 2022, la clé du fichier caractéristiques s’appelle
  `Accident_Id` et non `Num_Acc` : la renommer avant la jointure.
- Les variables sont codées (un chiffre pour la météo, un pour le type de collision) et le
  dictionnaire des codes est indispensable.
- La catégorie « blessé hospitalisé » n’est pas comparable avant et après 2018. Depuis 2021, les
  usagers en fuite sont inclus, avec un sexe, un âge et une gravité souvent manquants.
- La gravité est très déséquilibrée : les tués sont rares. Une métrique de classification naïve
  donnera un score flatteur et inutile.

## Usages typiques

Classification de la gravité, séries temporelles par heure et par jour, cartographie des zones
accidentogènes, jointure avec les données météo.
