---
title: "Populations de référence des communes (INSEE)"
description: "La population officielle de chaque commune, arrondissement et département, millésimée chaque année. Le dénominateur de presque tous les indicateurs territoriaux."
pubDate: 2026-11-07
tags: [demographie, territoires]
producteur: "INSEE"
url: "https://www.data.gouv.fr/datasets/populations-de-reference"
licence: "Licence Ouverte 2.0"
formats: [CSV]
themes: [demographie, territoires]
niveau: debutant
volume: "Environ 106 000 lignes par millésime (trois mesures pour environ 35 000 communes et les autres niveaux)"
draft: true
---

## Pourquoi ce jeu de données

Un nombre de ventes, d’accidents, d’entreprises ou de médecins par commune ne veut rien dire
sans la population. Ce fichier simple est le premier à joindre pour
passer d’un compte à un taux. C’est aussi un bon exercice de jointure sur le code commune, avec
ses pièges : codes qui changent, arrondissements de Paris, Lyon et Marseille.

## À savoir avant de charger

- Le fichier CSV (dans une archive ZIP, séparateur point-virgule) est en format long : trois
  lignes par territoire, une par mesure, PMUN (population municipale), PCAP (population comptée à
  part) et PTOT (population totale). Il mêle communes, arrondissements départementaux (ARR),
  arrondissements municipaux (ARM), départements, régions et France : filtrer le niveau et
  pivoter avant la jointure.
- Pour un taux, prendre la population municipale : c’est, selon l’INSEE, la notion de population
  utilisée usuellement en statistique ; la population totale sert surtout à l’application des
  textes réglementaires.
- Paris, Lyon et Marseille figurent à la fois comme communes et par leurs 45 arrondissements
  municipaux : additionner les deux compterait leur population deux fois.
- Les populations de référence d’un millésime N (situation au 1er janvier N) sont calculées à
  partir des cinq enquêtes annuelles de recensement qui encadrent N : le millésime 2025 utilise
  les enquêtes de 2022 à 2026 et entre en vigueur au 1er janvier 2027. Depuis ce millésime, la
  date de référence a été avancée d’un an : il n’y a pas de millésime 2024. Commenter les
  évolutions sur cinq ou six ans, pas d’une année sur l’autre, et lire la note méthodologique.
- Joindre sur le code commune INSEE, jamais sur le nom ni sur le code postal.
- Les fusions de communes imposent de prendre le millésime cohérent avec les autres données.

## Usages typiques

Densités, taux pour 1 000 habitants, pondération, cartes normalisées.
