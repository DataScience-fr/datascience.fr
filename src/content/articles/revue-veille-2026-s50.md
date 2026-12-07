---
title: "Revue de veille, semaine 50 de 2026"
description: "Les nouveaux codes APE de 2027, DuckDB intégré à Amazon Athena, ty 1.0 pour vérifier les types Python, MCP Console et mlfeatures chez Posit, et deux jeux de données sur la taxe foncière et les passoires thermiques."
pubDate: 2026-12-07
tags: [veille, revue]
draft: false
---

## Les points saillants

**Les codes APE changent au 1er janvier 2027.** Ce jour-là, la nomenclature NAF 2025 remplace la NAF rév. 2 et chaque établissement du répertoire Sirene reçoit un nouveau code d’activité ; pendant 2026, Sirene porte les deux. Étude Locale publie sur data.gouv.fr le [nombre d’établissements actifs par couple ancien code et nouveau code](https://www.data.gouv.fr/datasets/nouveaux-codes-ape-2027-etablissements-par-ancien-et-nouveau-code-naf-rev-2-et-naf-2025), au 1er décembre 2026, à partir de la base Sirene et de la table de correspondance de l’Insee : 97,4 % des établissements suivent la table, 2,6 % reçoivent un autre code. Toute analyse qui croise des données d’entreprises par secteur sur plusieurs années devra gérer cette rupture de série.

**DuckDB arrive dans les services de données d’AWS.** L’équipe de DuckDB annonce qu’Amazon Athena peut désormais s’appuyer sur DuckDB comme service managé, en préversion, avec une disponibilité générale prévue en 2027, ainsi que DuckDB Scales, une extension pour répartir les requêtes sur plusieurs machines au-delà de 100 To, dont la publication en open source est prévue au premier semestre 2027. Selon LeMagIT, AWS veut faire de DuckDB le moteur commun de ses services de données, avec EMR et Redshift ensuite, et revendique des requêtes deux fois plus rapides et moitié moins chères sur Athena, des chiffres de l’éditeur sans conditions de test publiées. Voir [l’annonce de DuckDB](https://duckdb.org/2026/12/01/duckdb-scales.html) et [l’article de LeMagIT](https://www.lemagit.fr/actualites/366655732/AWS-dope-ses-services-a-DuckDB-pour-accelerer-les-requetes-IA).

**ty, le vérificateur de types Python d’Astral, passe en 1.0.** Astral, l’éditeur de uv et de Ruff, le recommande désormais pour la production. OpenAI, qui en a fait son vérificateur par défaut, rapporte une vitesse médiane multipliée par 24 et une mémoire maximale réduite de 73 % après sa migration interne. Un outil à essayer sur ses propres projets d’analyse ou de paquets Python, où les annotations de type deviennent courantes. Voir [le billet de Simon Willison](https://simonwillison.net/2026/Dec/1/ty/).

**Posit sort deux outils : un banc de travail pour agents et un portage Python de recipes.** [MCP Console](https://opensource.posit.co/blog/2026-12-04_announcing-mcp-console/) donne aux agents d’IA des sessions persistantes en R, Python et SQL (avec DuckDB), exécutées dans un bac à sable du système qui, par défaut, interdit l’écriture hors d’un espace temporaire et tout accès réseau. [mlfeatures](https://opensource.posit.co/blog/2026-12-03_mlfeatures-recipes/) adapte en Python le paquet R recipes de tidymodels : on déclare une suite d’étapes de prétraitement, on l’ajuste une fois, puis on l’applique, sur des tableaux pandas ou polars. Les deux projets sont nouveaux et n’affichent pas encore de numéro de version.

**Deux jeux de données pour travailler à l’échelle de la commune.** Le site Le prix du m² publie les [taux de taxe foncière votés par commune depuis 2021](https://www.data.gouv.fr/datasets/taxe-fonciere-par-commune-taux-votes-depuis-2021-et-hausse-pour-un-meme-logement), avec la hausse pour un même logement entre 2021 et 2025, calculée à partir des données de la DGFiP : +20,4 % pour la commune médiane, dont 17 points de revalorisation légale des bases. Il publie aussi la [part des logements diagnostiqués F ou G par commune](https://www.data.gouv.fr/datasets/passoires-thermiques-et-zones-tendues-part-des-logements-diagnostiques-f-ou-g-par-commune), croisée avec le zonage en zone tendue et la part de locataires du privé, à partir de la base des DPE de l’Ademe. Les deux fichiers sont sous Licence Ouverte 2.0 et documentent leurs limites : il s’agit de calculs d’un tiers, et seuls les logements diagnostiqués sont comptés, pas tout le parc.

## Données ouvertes

- [Nouveaux codes APE 2027, établissements par ancien et nouveau code (NAF rév. 2 et NAF 2025)](https://www.data.gouv.fr/datasets/nouveaux-codes-ape-2027-etablissements-par-ancien-et-nouveau-code-naf-rev-2-et-naf-2025), data.gouv.fr, nouveaux jeux de données, 4 décembre 2026. Le 1er janvier 2027, la NAF 2025 remplace la NAF rév. 2 et chaque établissement du répertoire Sirene reçoit un nouveau code APE. Pendant l'année 2026, le fichier Sirene porte les deux codes. Ce fichier compte, pour…
- [Taxe foncière par commune : taux votés depuis 2021 et hausse pour un même logement](https://www.data.gouv.fr/datasets/taxe-fonciere-par-commune-taux-votes-depuis-2021-et-hausse-pour-un-meme-logement), data.gouv.fr, nouveaux jeux de données, 1 décembre 2026. Pour chaque commune de France, les taux de taxe foncière votés chaque année depuis 2021, le montant moyen d’un avis, et l’évolution de la taxe d’un **même logement** entre 2021 et 2025. ## Ce que calcule le fichier…
- [Passoires thermiques et zones tendues : part des logements diagnostiqués F ou G par commune](https://www.data.gouv.fr/datasets/passoires-thermiques-et-zones-tendues-part-des-logements-diagnostiques-f-ou-g-par-commune), data.gouv.fr, nouveaux jeux de données, 1 décembre 2026. Pour chaque commune comptant au moins 200 diagnostics de performance énergétique depuis juillet 2021, la part des logements classés F ou G, croisée avec le classement en zone tendue et la part de locataires du parc…
- [Historique du tarif réglementé : Base, HP/HC et Tempo](https://www.data.gouv.fr/datasets/historique-du-tarif-reglemente-base-hp-hc-et-tempo), data.gouv.fr, nouveaux jeux de données, 4 décembre 2026. Une seule table rassemble les grilles Base, heures pleines / heures creuses et Tempo. Chaque ligne conserve la puissance, les dates d’application, les prix séparés par poste, le fichier CRE et la date du relevé. Les…

## Outils

- [DuckDB Scales and DuckDB in Amazon Athena](https://duckdb.org/2026/12/01/duckdb-scales.html), DuckDB, blog, 1 décembre 2026. DuckDB is now available as a managed service in Amazon Athena, and DuckDB Scales lets DuckDB scale out horizontally for workloads beyond 100 TB.
- [AWS dope ses services à DuckDB pour accélérer les requêtes IA](https://www.lemagit.fr/actualites/366655732/AWS-dope-ses-services-a-DuckDB-pour-accelerer-les-requetes-IA), LeMagIT, 3 décembre 2026.
- [How Atlan Moved Its Data Platform from Spark and StarRocks to DuckDB on S3](https://duckdb.org/2026/12/01/atlan-metadata-platform-duckdb.html), DuckDB, blog, 1 décembre 2026. Atlan, the context layer for AI, processes metadata for some of the world's largest companies, on busy days billions of rows. It moved that work off Spark onto DuckDB running in-process on Parquet files and Iceberg…
- [ty 1.0](https://simonwillison.net/2026/Dec/1/ty/), Simon Willison, carnet, 1 décembre 2026. ty 1.0 Astral's fast type checker for Python has hit 1.0, and they now "recommend it for production use". ty is now the default and most widely-deployed type checker at OpenAI, providing coverage for many millions of…
- [Announcing MCP Console](https://opensource.posit.co/blog/2026-12-04_announcing-mcp-console/), Posit, blog open source, 4 décembre 2026. What tools does an agent need to work with data? How can we give agents those tools safely? Decades of effort have gone into building rich interactive environments for people who work with data in R, Python, and SQL.…
- [mlfeatures: feature engineering with recipes](https://opensource.posit.co/blog/2026-12-03_mlfeatures-recipes/), Posit, blog open source, 3 décembre 2026. You have probably written this code before: a pile of preprocessing that imputes here, scales there, one-hot encodes a hand-typed list of columns, and quietly breaks the day someone adds a column to the source table.…
- [haven 2.6.0](https://opensource.posit.co/blog/2026-12-02_haven-2-6-0/), Posit, blog open source, 2 décembre 2026. We&rsquo;re pleased to announce the release of haven 2.6.0. haven lets you read and write SAS, SPSS, and Stata files from R. You can install it from CRAN with: install.packages ( "haven" ) The big news in this release…
- [Large CSV imports in Datasette (Datasette Advent Day 1)](https://simonwillison.net/2026/Dec/1/large-csv-imports-in-datasette-datasette-advent-day-1/), Simon Willison, carnet, 2 décembre 2026. Large CSV imports in Datasette (Datasette Advent Day 1) My open source project Datasette has accumulated a lot of new features this year that I haven't done a great job in explaining. I've decided to fix that this…

## Intelligence artificielle

- [State of Open Source on Hugging Face: Fall 2026](https://huggingface.co/blog/huggingface/state-of-os-hf-fall-2026), Hugging Face, blog, 30 novembre 2026.

## Actualité

- [RPA ou agent IA ? Quelle technologie choisir pour automatiser quelle tâche ?](https://www.lemagit.fr/conseil/RPA-ou-agent-IA-Quelle-technologie-choisir-pour-automatiser-quelle-tache), LeMagIT, 1 décembre 2026.

Tous les liens de la semaine sont dans la [rubrique Veille](/veille). Pour recevoir cette revue par e-mail, abonnez-vous au [flux des articles](/articles/feed.xml).
