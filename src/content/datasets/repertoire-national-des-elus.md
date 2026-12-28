---
title: "Répertoire national des élus"
description: "La liste de tous les élus de France, du conseiller municipal au député, avec mandat, fonction, date de naissance et catégorie socio-professionnelle. Un jeu de données modeste pour apprendre à agréger des données nominatives sans exposer les personnes."
pubDate: 2026-11-07
updatedDate: 2026-11-13
tags: [politique, qualite-des-donnees]
producteur: "Ministère de l’Intérieur"
url: "https://www.data.gouv.fr/datasets/repertoire-national-des-elus-1"
licence: "Licence Ouverte 2.0"
formats: [CSV]
themes: [politique, territoires]
niveau: debutant
volume: "Douze fichiers CSV, un par type de mandat (séparateur point-virgule, UTF-8) ; celui des conseillers municipaux, le plus gros, pèse environ 65 Mo"
draft: true
---

## Pourquoi ce jeu de données

Un fichier simple en apparence : une ligne par mandat et par fonction (un élu qui cumule deux
fonctions apparaît deux fois dans le même fichier). Les catégories socio-professionnelles
suivent une nomenclature (la PCS 2003 de l’INSEE, sur déclaration de l’élu) et les dates sont au
format ISO (AAAA-MM-JJ) depuis la mise à jour du 20 novembre 2026. On y apprend à calculer des
âges, à lire une nomenclature et à agréger par territoire, en restant dans un seul fichier à la
fois : rapprocher les personnes d’un fichier à l’autre n’est pas nécessaire. Les questions sont
parlantes : parité selon la fonction ou la taille de la commune, âge moyen des maires ou des
conseillers selon la fonction, catégories socio-professionnelles les plus représentées.

## À savoir avant de charger

- Un fichier par type de mandat ; les colonnes diffèrent sensiblement de l’un à l’autre, de 7
  pour les représentants au Parlement européen à 19 pour les membres des assemblées. Les
  fichiers sont mis à jour chaque trimestre.
- Les données sont nominatives : la Licence Ouverte en permet la réutilisation à condition de
  respecter le cadre légal de protection des données personnelles, et le RGPD s’applique à toute
  réutilisation, y compris à des fins statistiques. Dans un tutoriel publié, afficher des
  agrégats, pas des listes de personnes.
- Aucun fichier ne contient d’identifiant de personne : relier des lignes ou des fichiers suppose
  de rapprocher noms et dates de naissance, ce qui est un traitement de données personnelles à
  éviter dans un projet d’apprentissage.
- Le code commune (code INSEE à cinq caractères, qui permet la jointure avec les populations de
  l’INSEE) ne figure que dans les fichiers des maires, des conseillers municipaux, des conseillers
  d’arrondissement et des conseillers communautaires (commune de rattachement). Les conseillers
  régionaux ont un code région ; les fichiers du Parlement européen et de l’Assemblée des
  Français de l’étranger n’ont aucun code territorial.
- Le fichier des conseillers municipaux comporte aussi une colonne « Code nationalité ».

## Usages typiques

Statistiques descriptives sur la représentation politique, nettoyage de chaînes de caractères,
jointures territoriales.
