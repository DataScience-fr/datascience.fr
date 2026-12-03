---
title: "Horaires SNCF au format GTFS"
description: "Les horaires théoriques des trains SNCF (TGV, Intercités, TER) pour les 151 jours à venir, au format standard GTFS : arrêts, lignes, voyages et horaires. L’entrée naturelle vers les graphes et les données de transport."
pubDate: 2026-11-07
updatedDate: 2026-11-13
tags: [transport, graphes]
producteur: "SNCF"
url: "https://www.data.gouv.fr/datasets/horaires-sncf"
licence: "ODbL"
formats: [GTFS]
themes: [transport, mobilite]
niveau: avance
volume: "Une archive de quelques dizaines de Mo, plusieurs fichiers liés ; renouvelée régulièrement"
draft: true
---

## Pourquoi ce jeu de données

GTFS est le format mondial des horaires de transport public : une archive de fichiers CSV liés
entre eux (arrêts, lignes, services, voyages, horaires). Le lire, c’est apprendre un modèle
relationnel réel ; l’exploiter, c’est construire un graphe et calculer des accessibilités. Toutes
les données de transport de transport.data.gouv.fr suivent le même format, donc ce que l’on
apprend ici sert partout.

## À savoir avant de charger

- Les horaires sont théoriques : la ponctualité réelle est un autre jeu de données.
- Les calendriers (jours de circulation, exceptions) sont la partie la plus piégeuse du format.
- L’archive couvre les 151 jours à venir et est remplacée à chaque mise à jour : dater son
  téléchargement pour la reproductibilité. Les mêmes horaires existent au format européen NeTEx, et
  des flux temps réel (GTFS-RT, SIRI Lite) sont publiés sur la même page.

## Usages typiques

Temps de trajet entre villes, carte des dessertes, fréquence par gare, graphe du réseau et
centralité.
