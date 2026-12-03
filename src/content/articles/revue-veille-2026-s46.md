---
title: "Revue de veille, semaine 46 de 2026"
description: "Un relevé des services d’IA disponibles en France, deux jeux de données pour s’exercer, l’élagage des projets IA peu rentables et une extension SQLite comparée en C et en Rust."
pubDate: 2026-11-09
tags: [veille, revue]
---

## Les points saillants

**Quels services d’IA grand public sont disponibles en France ?** Le magazine Le Latent a publié sur data.gouv.fr un relevé de seize services ou fonctionnalités d’IA grand public, chacun marqué disponible, non disponible ou partiel en France. Chaque ligne cite la page officielle de l’éditeur (OpenAI, Anthropic, Google, Microsoft, Apple, Meta, Mistral AI), avec la date de consultation et la restriction annoncée (pays, forfait ou plateforme). Le relevé est daté du 6 novembre 2026, en CSV et en JSON sous licence CC BY : un petit fichier, mais bien sourcé, à dater soi-même avant toute réutilisation. Voir [le jeu de données](https://www.data.gouv.fr/datasets/disponibilite-en-france-des-services-et-fonctionnalites-dia-grand-public).

**Deux jeux de données compacts pour s’exercer.** Le [baromètre mensuel des prix de la recharge rapide](https://www.data.gouv.fr/datasets/barometre-mensuel-des-prix-de-la-recharge-rapide-en-france), relevé par le planificateur Kargit, donne chaque mois le nombre de bornes, le prix médian et les premier et neuvième déciles en euros par kWh, pour la France entière, sur et hors autoroute, par puissance et par opérateur ; les bornes viennent de la Base nationale des IRVE et la méthode est documentée. La [liste des communes « grand cru » et « premier cru » de l’AOC Champagne](https://www.data.gouv.fr/datasets/communes-grand-cru-et-premier-cru-de-laoc-champagne-cahier-des-charges-2025-et-correspondance-au-code-officiel-geographique) recense 59 communes de la Marne d’après le cahier des charges de 2025, avec les codes INSEE actuels et anciens rapprochés du code officiel géographique : un bon support pour apprendre à joindre une liste réglementaire à des données communales. Le premier est sous Licence Ouverte 2.0, le second sous CC BY.

**Les entreprises élaguent leurs projets d’IA peu rentables.** LeMagIT rapporte une étude de l’éditeur Ocient menée auprès de 500 entreprises aux États-Unis : 38 % constatent un retour sur investissement, les trois quarts voient le coût de leurs projets augmenter et un quart des décideurs disent avoir arrêté ou mis en pause des projets jugés non rentables. Les critères retenus pour trier les projets sont la cybersécurité, le retour financier, la pertinence des résultats et le coût du passage à l’échelle. Pour qui travaille dans la data, c’est un rappel que la qualité des données, la gouvernance et le suivi des coûts pèsent autant que le modèle. Voir [l’article de LeMagIT](https://www.lemagit.fr/actualites/366653918/Lheure-est-lelagage-des-projets-IA-peu-fructueux).

**Une fonction SQLite écrite en C et en Rust, puis comparée.** Simon Willison a fait écrire par un assistant IA une extension SQLite `parse_number()`, qui transforme des textes comme « 1,234 $ » ou « 12 % » en nombres sommables et triables, en C puis en Rust. L’extension C pèse 14 Ko contre environ 300 Ko pour les versions Rust ; une version C optimisée est la plus rapide, environ deux fois plus que Rust, et toutes les versions donnent les mêmes résultats sur 8 millions de tests aléatoires. Une lecture utile pour qui nettoie des colonnes numériques mal typées directement en SQL. Voir [le compte rendu](https://simonwillison.net/2026/Nov/8/sqlite-parse-number-c-vs-rust/).

## Données ouvertes

- [Disponibilité en France des services et fonctionnalités d'IA grand public](https://www.data.gouv.fr/datasets/disponibilite-en-france-des-services-et-fonctionnalites-dia-grand-public), data.gouv.fr, nouveaux jeux de données, 6 novembre 2026. Ce jeu de données indique, pour 16 services ou fonctionnalités d'IA grand public, s'ils sont disponibles pour les utilisateurs en France (oui / non / partiel). Chaque ligne s'appuie sur la page officielle de l'éditeur…
- [Baromètre mensuel des prix de la recharge rapide en France](https://www.data.gouv.fr/datasets/barometre-mensuel-des-prix-de-la-recharge-rapide-en-france), data.gouv.fr, nouveaux jeux de données, 7 novembre 2026. Prix médian au kWh de la recharge rapide en France, chaque mois, relevé par **Kargit**, planificateur de trajets électriques ([kargit.fr](https://kargit.fr)). Pour chaque série : nombre de bornes, prix médian, 1er et…
- [Communes « grand cru » et « premier cru » de l'AOC Champagne (cahier des charges 2025) et correspondance au code officiel géographique](https://www.data.gouv.fr/datasets/communes-grand-cru-et-premier-cru-de-laoc-champagne-cahier-des-charges-2025-et-correspondance-au-code-officiel-geographique), data.gouv.fr, nouveaux jeux de données, 8 novembre 2026. Liste des 59 communes de la Marne dont les vins peuvent porter les mentions « grand cru » (17 communes, qui peuvent aussi porter la mention « premier cru ») ou « premier cru » seule (42 communes), selon le cahier des…

## Outils

- [parse_number() as a SQLite extension: C vs Rust](https://simonwillison.net/2026/Nov/8/sqlite-parse-number-c-vs-rust/), Simon Willison, carnet, 8 novembre 2026. Research: parse_number() as a SQLite extension: C vs Rust I was out walking the dog when I got curious about how easy/difficult it would be to write a SQLite C extension that adds a parse_number() function for turning…
- [How to monitor costs with Posit Assistant](https://opensource.posit.co/blog/2026-11-06_ai-newsletter/), Posit, blog open source, 6 novembre 2026. Tip Our (Sara and Simon&rsquo;s) writing is published as an RSS feed at https://opensource.posit.co/tags/ai-newsletter/index.xml . If you&rsquo;d like to get emails when we post , paste the feed URL into a free…

## Intelligence artificielle

- [Egyptian and Nigerian English join the Open ASR Leaderboard](https://huggingface.co/blog/open-asr-leaderboard-liva), Hugging Face, blog, 6 novembre 2026.
- [ToyBlocks: A controlled world for robot learning and evaluation](https://huggingface.co/blog/allenai/toyblocks), Hugging Face, blog, 6 novembre 2026.

## Actualité

- [L’heure est l’élagage des projets IA peu fructueux](https://www.lemagit.fr/actualites/366653918/Lheure-est-lelagage-des-projets-IA-peu-fructueux), LeMagIT, 6 novembre 2026.

Tous les liens de la semaine sont dans la [rubrique Veille](/veille). Pour recevoir cette revue par e-mail, abonnez-vous au [flux des articles](/articles/feed.xml).
