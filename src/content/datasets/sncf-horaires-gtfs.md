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
volume: "Une archive zip d’environ 5 Mo (environ 77 Mo décompressée), huit fichiers liés dont stop_times.txt (environ 62 Mo) ; renouvelée régulièrement"
draft: true
---

## Pourquoi ce jeu de données

GTFS est le format mondial des horaires de transport public : une archive de fichiers CSV liés
entre eux (arrêts, lignes, services, voyages, horaires). Le lire, c’est apprendre un modèle
relationnel réel ; l’exploiter, c’est construire un graphe et calculer des accessibilités.
Presque tous les horaires de transport public collectif publiés sur transport.data.gouv.fr sont
au format GTFS, donc ce que l’on apprend ici sert pour la plupart des réseaux.

## À savoir avant de charger

- Les horaires sont théoriques : la ponctualité réelle est un autre jeu de données, par exemple
  la [régularité mensuelle TGV](https://www.data.gouv.fr/datasets/regularite-mensuelle-tgv-globale).
- Les calendriers (jours de circulation, exceptions) sont la partie la plus piégeuse du format.
  Dans cette archive, il n’y a pas de fichier calendar.txt : chaque jour de circulation est listé
  dans calendar_dates.txt.
- Le fichier routes.txt contient aussi des lignes d’autocar (route_type 3) et quelques
  tram-trains (route_type 0) : filtrer sur route_type 2 pour ne garder que les trains.
- L’archive couvre les 151 jours à venir et est remplacée à chaque mise à jour : dater son
  téléchargement pour la reproductibilité. Les mêmes horaires existent au format européen NeTEx, et
  des flux temps réel (GTFS-RT, SIRI Lite) sont publiés sur la même page.

## Usages typiques

Temps de trajet entre villes, carte des dessertes, fréquence par gare, graphe du réseau et
centralité.
