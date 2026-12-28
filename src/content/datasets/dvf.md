---
title: "Demandes de valeurs foncières (DVF)"
description: "Toutes les ventes immobilières en France depuis 2014, avec prix, surface, type de bien et localisation. Des données réelles et abondantes pour débuter en analyse et en modélisation."
pubDate: 2026-11-06
updatedDate: 2026-11-13
tags: [immobilier, geographie]
producteur: "Direction générale des finances publiques, version géolocalisée par Etalab"
url: "https://www.data.gouv.fr/datasets/demandes-de-valeurs-foncieres-geolocalisees/"
licence: "Licence Ouverte 2.0"
formats: [CSV]
themes: [immobilier, economie]
niveau: debutant
volume: "Environ 1 million de mutations par an ; fichiers par département ou par commune"
draft: false
---

## Pourquoi ce jeu de données

Il est volumineux mais simple à comprendre, directement lié à une question que tout le monde se
pose, et il se prête aussi bien à la statistique descriptive qu’à la prédiction et à la
cartographie. La version géolocalisée d’Etalab ajoute les coordonnées de chaque bien.

## À savoir avant de charger

- Une mutation peut regrouper plusieurs lots : le prix est alors celui de l’ensemble, pas d’un bien.
- L’Alsace, la Moselle et Mayotte ne sont pas couvertes.
- Les fichiers par département et par année sont découpés et compressés, ce qui évite de charger la France entière.

## Conditions de réutilisation à respecter

Les fichiers DVF contiennent des données à caractère personnel. Les conditions générales
d’utilisation de la DGFiP, rappelées sur la page du jeu de données, imposent deux obligations :

- la réutilisation **ne doit pas permettre la réidentification** des personnes, même
  indirectement (article R112 A-3 du Livre des procédures fiscales) ;
- elle **ne doit pas permettre l’indexation des données** par les moteurs de recherche.

En pratique : publier des agrégats (médianes par commune, indicateurs), jamais une liste de ventes
avec leur adresse, leur date et leur prix. C’est la règle suivie par les tutoriels de ce site.

## Tutoriels associés

Voir en bas de page.
