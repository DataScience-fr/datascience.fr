---
title: "Populations de référence des communes (INSEE)"
description: "La population officielle de chaque commune, arrondissement et département, millésimée chaque année. Le dénominateur de presque tous les indicateurs territoriaux."
pubDate: 2026-11-07
tags: [demographie, territoires]
producteur: "INSEE"
url: "https://www.data.gouv.fr/datasets/populations-de-reference"
licence: "Licence Ouverte 2.0"
formats: [CSV, XLSX]
themes: [demographie, territoires]
niveau: debutant
volume: "Environ 35 000 lignes par millésime"
draft: true
---

## Pourquoi ce jeu de données

Un nombre de ventes, d’accidents, d’entreprises ou de médecins par commune ne veut rien dire
sans la population. Ce fichier simple, une ligne par commune, est le premier à joindre pour
passer d’un compte à un taux. C’est aussi un bon exercice de jointure sur le code commune, avec
ses pièges : codes qui changent, arrondissements de Paris, Lyon et Marseille.

## À savoir avant de charger

- La population légale d’une année N est calculée sur les recensements des années précédentes :
  lire la note méthodologique avant de commenter une évolution.
- Joindre sur le code commune INSEE, jamais sur le nom ni sur le code postal.
- Les fusions de communes imposent de prendre le millésime cohérent avec les autres données.

## Usages typiques

Densités, taux pour 1 000 habitants, pondération, cartes normalisées.
