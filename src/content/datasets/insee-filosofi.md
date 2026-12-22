---
title: "Revenus localisés sociaux et fiscaux (Filosofi, INSEE, 2012-2021)"
description: "Niveau de vie médian, déciles, taux de pauvreté et structure des revenus par commune, IRIS, quartier prioritaire et carreau, pour les millésimes 2012 à 2021. La variable socio-économique à joindre à une analyse territoriale."
pubDate: 2026-11-07
tags: [revenus, territoires, jointure]
producteur: "INSEE"
url: "https://www.insee.fr/fr/statistiques/7756729"
licence: "Licence Ouverte 2.0"
formats: [CSV, XLSX, XLS]
themes: [economie, territoires]
niveau: intermediaire
volume: "Millésime 2021 : environ 833 000 lignes en format long pour quelque 35 000 communes ; environ 16 000 IRIS"
draft: true
---

## Pourquoi ce jeu de données

Filosofi répond à la question qui vient toujours après une carte : est-ce lié au revenu ? Pour
les millésimes de revenus 2012 à 2021, le dispositif donne le niveau de vie médian, les déciles,
le taux de pauvreté et la structure du revenu disponible (part des pensions, retraites et rentes,
part des prestations sociales, etc.), du niveau national jusqu’à l’IRIS et au carreau. Joint à
DVF, à Sirene ou aux résultats électoraux, il ouvre les analyses explicatives.

## Où trouver les fichiers

- Communes et niveaux supra-communaux, millésime 2021 :
  [indicateurs aux niveaux national et local](https://www.insee.fr/fr/statistiques/7756729), en CSV
  ou XLSX dans une archive ZIP (géographie au 1er janvier 2025, versions 2024 et 2023 en
  historique). La Guadeloupe, la Guyane et Mayotte ne sont pas couvertes.
- IRIS, millésime 2021 : [revenus déclarés et revenus disponibles](https://www.insee.fr/fr/statistiques/8229323),
  pour les IRIS des communes d’au moins 5 000 habitants (10 000 jusqu’au millésime 2019).
- Quartiers prioritaires de la politique de la ville :
  [millésime 2021, quartiers 2024](https://www.insee.fr/fr/statistiques/8243167).
- Carreaux de 200 m et de 1 km : [données carroyées 2021](https://www.insee.fr/fr/statistiques/8735103) ;
  les millésimes carroyés antérieurs sont 2019, 2017 et 2015.
- Millésimes 2015 à 2018 (XLS, XLSX ou CSV selon l’année) : liens regroupés sur la
  [page data.gouv.fr](https://www.data.gouv.fr/datasets/revenus-et-pauvrete-des-menages-aux-niveaux-national-et-local-revenus-localises-sociaux-et-fiscaux).
  La documentation de chaque millésime est rassemblée sur la
  [page de la série](https://www.insee.fr/fr/metadonnees/source/serie/s1172).

## À savoir avant de charger

- Le fichier communal 2021 est en format long : une ligne par territoire et par indicateur
  (20 indicateurs, environ 833 000 lignes), séparateur point-virgule, valeur absente laissée
  vide. Le fichier IRIS est en format large, une ligne par IRIS, avec la virgule comme
  séparateur décimal.
- Le secret statistique vide beaucoup de cases. Règles du millésime 2021 : rien n’est diffusé
  pour les zones de moins de 50 ménages et de moins de 100 personnes ; au-delà, seuls les
  effectifs (ménages, personnes, unités de consommation) et les médianes du revenu déclaré et du
  revenu disponible par unité de consommation sont diffusés ; les autres indicateurs, hors
  centiles, demandent plus de 1 000 ménages ou 2 000 personnes ; le taux de pauvreté exige en
  outre au moins 11 ménages pauvres et 11 non pauvres, et une valeur trop proche de 0 % ou de
  100 % est remplacée par 5 % ou 95 %. Dans le fichier communal 2021, la médiane est renseignée
  pour environ 31 200 communes, les déciles et les parts pour environ 5 300, le taux de pauvreté
  pour environ 4 350 : ne pas remplacer les cases vides par zéro.
- Les indicateurs de distribution sont des quantiles du niveau de vie (médiane, quartiles,
  déciles D1 à D9 à l’IRIS ; D1 et D9 seulement dans le fichier communal 2021), pas des
  moyennes. Ils ne s’additionnent pas : la médiane d’un département ne se calcule pas à partir
  de celles de ses communes, il faut prendre la ligne du département.
- Les parts (pensions, retraites et rentes ; prestations sociales) sont des parts du revenu
  disponible, en %, pas des parts de personnes.
- Même entre 2012 et 2021, comparer deux années demande de la prudence : l’INSEE signale une
  amélioration du géoréférencement des ménages à partir du millésime 2019 et une couverture
  insuffisante des heures supplémentaires dans les sources fiscales de 2019 et 2020.
- Un millésime paraît plus de deux ans après l’année des revenus : les principaux résultats de
  2021 sont parus en janvier 2024.

## Usages typiques

Expliquer des écarts de prix immobiliers, de résultats électoraux ou de santé par le revenu ;
cartes à l’échelle des IRIS ou des carreaux.

## Quand la source change

Vous cherchez Filosofi 2022 ? Il n’existe pas. L’INSEE n’a pas pu le produire, faute d’une
qualité suffisante des sources fiscales : la taxe d’habitation sur les résidences principales,
qui servait à rattacher chaque foyer fiscal à un logement, a été supprimée
([avertissement de l’INSEE](https://www.insee.fr/fr/statistiques/7756859)).

Le millésime 2023, paru le 6 août 2026, sort d’un nouveau dispositif, Filosofi 2
([indicateurs 2023](https://www.insee.fr/fr/statistiques/8984752)). L’INSEE est sans ambiguïté :
« toute analyse sur les évolutions de revenus cherchant à comparer les données de Filosofi et
celles de Filosofi 2 est à proscrire ». La diffusion est aussi plus maigre : plus rien sous la
commune (ni IRIS, ni quartiers prioritaires, ni carreaux), deux indicateurs seulement sous le
niveau départemental (taux de pauvreté et niveau de vie médian), et aucune statistique pour la
Guadeloupe, la Guyane, la Martinique et Mayotte
([note d’accompagnement](https://www.insee.fr/fr/metadonnees/source/fichier/Note_accompagnement_Filosofi_2023.pdf)).

La leçon vaut pour toutes les données publiques : une série statistique peut se rompre du jour
au lendemain, parce que la source administrative qui l’alimente a changé. Avant de tracer une
courbe sur dix ans, on lit les notes méthodologiques de chaque millésime. C’est moins
spectaculaire qu’un modèle, mais c’est souvent là que se joue la justesse d’une analyse.
