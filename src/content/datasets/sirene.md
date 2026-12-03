---
title: "Base Sirene des entreprises et de leurs établissements"
description: "Le répertoire officiel de toutes les entreprises et établissements français, mis à jour chaque mois. Indispensable pour la jointure, le géocodage et l’analyse économique territoriale."
pubDate: 2026-11-06
tags: [entreprises, economie]
producteur: "INSEE"
url: "https://www.data.gouv.fr/datasets/base-sirene-des-entreprises-et-de-leurs-etablissements-siren-siret/"
licence: "Licence Ouverte 2.0"
formats: [CSV, Parquet, API]
themes: [economie, territoires]
niveau: intermediaire
volume: "Plus de 30 millions d’établissements ; fichier stock mensuel de plusieurs Go"
draft: false
---

## Pourquoi ce jeu de données

Sirene est la colonne vertébrale de l’économie française en données : tout autre jeu de données
qui parle d’entreprises peut lui être joint par le numéro SIREN ou SIRET. C’est un excellent
terrain pour apprendre les jointures, le traitement de gros fichiers et le géocodage.

## À savoir avant de charger

- Le fichier stock est lourd : préférer la version Parquet ou un chargement par morceaux.
- L’API Sirene de l’INSEE permet d’interroger sans télécharger, avec une clé gratuite.
- Les établissements fermés sont conservés : filtrer sur l’état administratif.
