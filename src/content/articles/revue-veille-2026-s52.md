---
title: "Revue de veille, semaine 52 de 2026"
description: "TensorFlow passe en maintenance, tokenizers 1.0 chez Hugging Face, dux pour interroger DuckDB sur son poste, des modèles de fondation pour données tabulaires, et deux jeux de données sur les carburants et les minima de branche."
pubDate: 2026-12-21
tags: [veille, revue]
draft: false
---

## Les points saillants

**TensorFlow passe en mode maintenance.** D’après LeMagIT, Google ne consacrera plus à TensorFlow que la correction de bugs critiques et la mise à jour des dépendances, comme l’indique l’annonce de la version 2.22 ; le développement actif se serait arrêté avec la 2.21 en mars 2026. Google oriente ses utilisateurs vers Keras 3, JAX ou PyTorch, et LiteRT prend le relais de TensorFlow Lite pour l’embarqué. TensorFlow ne disparaît pas tout de suite, mais pour qui apprend aujourd’hui le deep learning, PyTorch est clairement l’outil à privilégier. Voir [l’article de LeMagIT](https://www.lemagit.fr/actualites/366655994/IA-la-communaute-fait-ses-adieux-a-TensorFlow).

**tokenizers, la bibliothèque de découpage de texte de Hugging Face, passe en 1.0.** Hugging Face annonce un encodage jusqu’à 50 fois plus rapide que la version 0.23, avec des identifiants de tokens identiques dans 99,99 % des cas sur un test portant sur 3 611 tokenizers du Hub ; les écarts restants concernent quelques écritures rares et des tokenizers de type BERT. La bibliothèque est plus légère, existe pour Python, Node.js et désormais WebAssembly, mais n’expose pas encore d’API d’entraînement, et la bibliothèque transformers doit encore migrer. Voir [l’annonce de Hugging Face](https://huggingface.co/blog/tokenizers-v1-release).

**dux, une application de bureau pour interroger ses fichiers avec DuckDB.** L’équipe de DuckDB présente en aperçu dux, une application pour macOS et Windows qui combine un éditeur SQL (exécution pendant la frappe, statistiques de colonnes, profil d’exécution) et un agent d’IA qui tourne en local avec un modèle Qwen via llama.cpp, sans envoyer les données ailleurs. Le plus petit modèle tient sur une machine à 8 Go de mémoire. Le projet est annoncé comme open source, sans licence précisée, et Linux n’est pas encore mentionné. Voir [l’annonce de DuckDB](https://duckdb.org/2026/12/16/dux-preview.html).

**Les modèles de fondation pour données tabulaires progressent.** NVIDIA et Kumo publient en poids ouverts le [Tabular Language Predictor](https://huggingface.co/blog/nvidia/nvidia-kumo-labs-tabular-language-prediction-model), qui transforme une table en quelques tokens injectés dans un modèle de langage pour faire de la classification à partir de quelques exemples, sans sérialiser la table en texte ; il reste limité à la classification jusqu’à dix classes. IBM Research présente [RAD-TFM](https://huggingface.co/blog/ibm-research/rad-tfm), une méthode pour adapter les données synthétiques d’entraînement de modèles comme TabPFN à un domaine précis, comme la santé ou la finance. Deux pistes à suivre pour qui travaille sur des données tabulaires, à comparer à un bon gradient boosting avant d’en tirer des conclusions.

**Deux jeux de données pour l’économie du quotidien.** Chiffrex publie les [prix moyens, minimum et maximum quotidiens des carburants depuis 2007](https://www.data.gouv.fr/datasets/prix-moyens-quotidiens-des-carburants-par-departement-france-depuis-2007), par département et pour la France entière, calculés à partir des prix publiés par les stations sur le site officiel du ministère. AdvizExperts publie les [salaires minimums du premier niveau de chaque convention collective comparés au SMIC](https://www.data.gouv.fr/datasets/salaires-minimums-des-conventions-collectives-premier-niveau-de-la-grille-compares-au-smic), à partir de la base KALI, avec l’écart en euros et en pourcentage. Les deux sont sous Licence Ouverte 2.0 et publiés par des tiers ; le second rappelle qu’il porte sur des minima de grille, pas sur les salaires versés, et que le texte publié sur Légifrance fait foi.

## Données ouvertes

- [Prix moyens quotidiens des carburants par département (France, depuis 2007)](https://www.data.gouv.fr/datasets/prix-moyens-quotidiens-des-carburants-par-departement-france-depuis-2007), data.gouv.fr, nouveaux jeux de données, 19 décembre 2026. Séries **quotidiennes** des prix moyens des carburants (gazole, SP95, SP98, E10, E85, GPLc), pour la France entière et **par département, depuis 2007**. ### Pourquoi ce jeu de données Les données officielles des prix à…
- [Salaires minimums des conventions collectives (premier niveau de la grille) comparés au SMIC](https://www.data.gouv.fr/datasets/salaires-minimums-des-conventions-collectives-premier-niveau-de-la-grille-compares-au-smic), data.gouv.fr, nouveaux jeux de données, 15 décembre 2026. Ce jeu de données donne, pour chaque convention collective française dont la grille se lit de façon sûre, le plus petit salaire minimum de la grille en vigueur, ramené à un salaire mensuel brut pour 35 heures par…
- [Décès et taux de mortalité par département, série mensuelle consolidée](https://www.data.gouv.fr/datasets/deces-et-taux-de-mortalite-par-departement-serie-mensuelle-consolidee), data.gouv.fr, nouveaux jeux de données, 18 décembre 2026. Série **consolidée et mise à jour chaque mois** des décès par département, avec le taux de mortalité et des indicateurs d'offre de soins, réunis dans des fichiers CSV simples à réutiliser. ### Pourquoi ce jeu de…
- [Pièges de citations juridiques en droit français (Légifrance, BOFiP, UE)](https://www.data.gouv.fr/datasets/pieges-de-citations-juridiques-en-droit-francais-legifrance-bofip-ue), data.gouv.fr, nouveaux jeux de données, 20 décembre 2026. 75 cas concrets pour tester si une IA invente, confond ou date mal une référence en droit français et européen (60 pièges, 15 contrôles valides : Légifrance, BOFiP, UE ; zéro donnée personnelle). Exemple : « Article…

## Outils

- [tokenizers v1.0.0: Faster. Correct. Everywhere.](https://huggingface.co/blog/tokenizers-v1-release), Hugging Face, blog, 16 décembre 2026.
- [The dux Local User Interface for DuckDB (Preview)](https://duckdb.org/2026/12/16/dux-preview.html), DuckDB, blog, 16 décembre 2026. We're previewing dux, a new native DuckDB app for macOS and Windows. It bundles DuckDB with a local AI, so you can drag in a data file and ask questions in plain language while your data never leaves your laptop. dux…
- [SQL support in Positron](https://opensource.posit.co/blog/2026-12-17_positron-sql/), Posit, blog open source, 17 décembre 2026. Note Positron is Posit&rsquo;s next-generation IDE for data science. Positron is designed to be an extensible, polyglot tool for exploring data and reproducible authoring in Python, SQL, R, and more. Positron used to…
- [A fresh look at Pointblank](https://opensource.posit.co/blog/2026-12-16_pointblank-1-4/), Posit, blog open source, 16 décembre 2026. Many data problems are found late. A column of IDs slowly fills with nulls, a quantity picks up an extra digit, or a model is trained on rows where a duration was recorded in hours rather than minutes. Nothing breaks…
- [mlfeatures and scikit-learn: pipelines, cross-validation, and tuning](https://opensource.posit.co/blog/2026-12-17_mlfeatures-with-scikit-learn/), Posit, blog open source, 17 décembre 2026. In the previous post we looked at mlfeatures on its own. How it worked and what it could do by itself. We expect that most of the time when you are using mlfeatures, you will be using it alongside other libraries. One…
- [Making Healthcare Pricing Data Accessible in the Browser](https://duckdb.org/2026/12/15/accessmrf-browser-healthcare-prices.html), DuckDB, blog, 15 décembre 2026. [Felix Haba](https://www.felixhaba.com/), an independent developer passionate about healthcare economics, transformed the US government's fragmented Transparency in Coverage dataset into AccessMRF—a browser-accessible,…

## Intelligence artificielle

- [NVIDIA Kumo-Labs Tabular Language Prediction Model Brings Tabular In-Context Learning to LLMs](https://huggingface.co/blog/nvidia/nvidia-kumo-labs-tabular-language-prediction-model), Hugging Face, blog, 15 décembre 2026.
- [Building Robust and Domain-Adapted Tabular Foundation Models](https://huggingface.co/blog/ibm-research/rad-tfm), Hugging Face, blog, 15 décembre 2026.

## Réglementation

- [Actualité du CEPD : avis sur les données d’infractions pénales et approbation des critères de certification « sous-traitant » de la CNIL](https://www.cnil.fr/fr/cepd-avis-donnees-infractions-penales), CNIL, 18 décembre 2026. Les 15 et 16 décembre 2026, le Comité européen de la protection des données (CEPD) a adopté un avis sur l’article&nbsp;10 du RGPD à la suite d’une demande adressée au CEPD par l’autorité suédoise et a approuvé les…
- [8 conseils de la CNIL et VIGINUM pour sensibiliser aux risques de manipulation en ligne](https://www.cnil.fr/fr/conseils-risques-manipulation), CNIL, 14 décembre 2026. Sur Internet, nos traces, nos habitudes et même nos émotions peuvent être utilisées pour tenter de nous manipuler. Avant de croire, cliquer ou partager, prenons le temps de vérifier. La CNIL et VIGINUM publient 8…

## Actualité

- [IA : la communauté fait ses adieux à TensorFlow](https://www.lemagit.fr/actualites/366655994/IA-la-communaute-fait-ses-adieux-a-TensorFlow), LeMagIT, 16 décembre 2026.
- [Les agents d'IA coûtent plus que prévu à trois grandes entreprises sur quatre](https://www.actuia.com/actualite/les-agents-dia-coutent-plus-que-prevu-a-trois-grandes-entreprises-sur-quatre/), ActuIA, 18 décembre 2026.
- [SOC : si l’IA prend le boulot des L1, qui forme les futurs analystes seniors ?](https://www.lemagit.fr/dessin/SOC-si-lIA-prend-le-boulot-des-L1-qui-forme-les-futurs-analystes-seniors), LeMagIT, 18 décembre 2026.

Tous les liens de la semaine sont dans la [rubrique Veille](/veille). Pour recevoir cette revue par e-mail, abonnez-vous au [flux des articles](/articles/feed.xml).
