---
title: "Base Adresse Nationale (BAN)"
description: "Toutes les adresses de France avec leurs coordonnées, et une API de géocodage gratuite. Le pivot pour joindre n’importe quel fichier qui contient une adresse à n’importe quel autre."
pubDate: 2026-11-07
updatedDate: 2026-11-13
tags: [adresses, geographie, jointure]
producteur: "Base Adresse Nationale (DINUM, IGN, La Poste, collectivités)"
url: "https://www.data.gouv.fr/datasets/base-adresse-nationale"
licence: "Licence Ouverte 2.0"
formats: [CSV, API]
themes: [geographie, adresses]
niveau: intermediaire
volume: "Plus de vingt millions d’adresses ; fichiers par département ; API de géocodage sans clé"
draft: true
---

## Pourquoi ce jeu de données

La BAN est l’infrastructure invisible de la plupart des jointures en France. Un fichier de ventes
immobilières, de diagnostics énergétiques, d’établissements ou d’accidents contient une adresse ;
la BAN la transforme en coordonnées et en identifiant stable, l’identifiant BAN, que d’autres
jeux de données reprennent directement. C’est aussi l’exemple parfait pour apprendre à
géocoder proprement : adresses mal écrites, numéros absents, homonymies.

## À savoir avant de charger

- L’API de géocodage accepte une adresse à la fois ou un fichier CSV entier, sans clé, avec une
  limite de débit par adresse IP. Le mode CSV est le bon choix dès quelques centaines de lignes.
- Chaque résultat porte un score de confiance : toujours le regarder avant de faire confiance à
  une jointure.
- Les fichiers départementaux contiennent une ligne par adresse, pas par logement : un immeuble
  de trente appartements est une seule adresse.

## Usages typiques

Géocoder un fichier d’adresses, relier DVF et les diagnostics de performance énergétique, calculer
des distances à un équipement, cartographier.
