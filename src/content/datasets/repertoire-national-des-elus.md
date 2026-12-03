---
title: "Répertoire national des élus"
description: "La liste de tous les élus de France, du conseiller municipal au député, avec mandat, fonction, date de naissance et profession. Un jeu de données modeste pour apprendre le nettoyage de données nominatives."
pubDate: 2026-11-07
updatedDate: 2026-11-13
tags: [politique, qualite-des-donnees]
producteur: "Ministère de l’Intérieur"
url: "https://www.data.gouv.fr/datasets/repertoire-national-des-elus-1"
licence: "Licence Ouverte 2.0"
formats: [CSV]
themes: [politique, territoires]
niveau: debutant
volume: "Douze fichiers CSV par type de mandat ; celui des conseillers municipaux, le plus gros, pèse environ 65 Mo"
draft: true
---

## Pourquoi ce jeu de données

Un fichier simple en apparence : une ligne par mandat. Mais les noms sont saisis à la main, les
professions suivent une nomenclature, les dates ont des formats variés et une même personne
apparaît dans plusieurs fichiers. On y apprend à nettoyer des chaînes, à calculer des âges, à
dédupliquer et à agréger par territoire. Et les questions sont parlantes : âge moyen des maires,
parité par taille de commune, cumul des mandats.

## À savoir avant de charger

- Un fichier par type de mandat ; les colonnes diffèrent légèrement de l’un à l’autre.
- Les données sont nominatives : leur réutilisation est libre, mais le RGPD s’applique à tout
  traitement qui irait au-delà de l’analyse statistique. Dans un tutoriel publié, afficher des
  agrégats, pas des listes de personnes.
- Les codes commune et département sont présents, ce qui facilite la jointure avec les
  populations de l’INSEE.

## Usages typiques

Statistiques descriptives sur la représentation politique, nettoyage de chaînes de caractères,
jointures territoriales.
