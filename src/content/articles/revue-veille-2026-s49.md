---
title: "Revue de veille, semaine 49 de 2026"
description: "La CNIL et la HAS publient un guide sur l’IA dans les soins, des données SNCF sur les perturbations et les ascenseurs en gare, Airbus passe ses données au temps réel, et SAP envisagerait 10 000 suppressions de postes."
pubDate: 2026-11-30
tags: [veille, revue]
draft: false
---

## Les points saillants

**Un guide CNIL et HAS pour bien utiliser l’IA dans les soins.** Publié le 27 novembre 2026, le guide « IA en contexte de soins : accompagner le bon usage » s’adresse aux professionnels et organisations de santé qui déploient ou utilisent des systèmes d’IA. Il est organisé en onze fiches qui suivent tout le cycle de vie d’un outil : gouvernance interne, achat et contrat, formation, information et droits des patients, supervision humaine, traçabilité, vigilances et fin d’utilisation. Les établissements de santé peuvent s’en servir pour les critères liés à l’IA de leur certification par la HAS. Voir [la présentation du guide par la CNIL](https://www.cnil.fr/fr/ia-en-soins-guide-has-cnil).

**Deux historiques quotidiens tirés des données ouvertes de la SNCF.** Le site Train Nomade republie sur data.gouv.fr, sous licence ODbL, un [fichier par jour des alertes et perturbations](https://www.data.gouv.fr/datasets/alertes-et-perturbations-sncf-jour-par-jour-texte-cause-trains-et-gares-concernes) relevées toutes les cinq minutes dans le flux temps réel de SNCF Voyageurs, avec la cause, les effets, les trains et les gares concernés, depuis le 21 novembre 2026. Il publie aussi [l’historique des changements d’état des ascenseurs et escaliers mécaniques](https://www.data.gouv.fr/datasets/ascenseurs-et-escaliers-mecaniques-des-gares-sncf-historique-des-changements-detat) d’environ 600 gares, lu chaque heure dans le jeu de la SNCF. L’intérêt est de transformer des flux instantanés en séries qu’on peut analyser ; les limites sont documentées : cause et effets déduits du texte par des règles fixes, changements de moins d’une heure parfois invisibles, état « inconnu » qui ne veut pas dire hors service.

**Airbus ajoute le temps réel à sa plateforme de données.** LeMagIT rapporte le témoignage de deux ingénieurs d’Airbus au salon Big Data & AI Paris : à côté de sa plateforme analytique historique, qui revendique 60 000 utilisateurs actifs par mois et plus de 300 produits de données, Airbus monte une plateforme événementielle autour d’Apache Kafka, de Spark Structured Streaming et d’Apache Iceberg sur AWS. Le cas d’usage cité est la détection, à partir d’événements en vol, des avions qui auront besoin d’une intervention au sol, pour réduire leur immobilisation. Un exemple concret de l’architecture que l’on attend aujourd’hui d’un data engineer. Voir [l’article de LeMagIT](https://www.lemagit.fr/etude/Airbus-branche-ses-donnees-sur-le-temps-reel).

**SAP envisagerait au moins 10 000 suppressions de postes.** Selon Bloomberg, cité par LeMagIT, l’éditeur allemand préparerait la suppression d’au moins 9 % de ses 110 000 salariés, surtout dans la vente et l’ingénierie produit, au nom de la « transition vers l’IA ». SAP n’a fait aucune annonce officielle et l’article ne donne pas de calendrier précis. Il rappelle qu’en 2024 SAP avait supprimé un nombre de postes comparable tout en recrutant d’autres compétences. Voir [l’article de LeMagIT](https://www.lemagit.fr/actualites/366655442/SAP-envisage-de-se-separer-de-9-de-ses-employes).

## Réglementation

- [IA en contexte de soins : accompagner le bon usage avec le guide CNIL et HAS](https://www.cnil.fr/fr/ia-en-soins-guide-has-cnil), CNIL, 27 novembre 2026. Avec la publication du guide «&nbsp;IA en contexte de soins&nbsp;: accompagner le bon usage&nbsp;» qu’elles ont conjointement élaboré, la Haute Autorité de santé (HAS) et la CNIL se mobilisent pour accompagner les…
- [Acteurs du secteur de la livraison : comment définir les responsabilités au regard du RGPD ?](https://www.cnil.fr/fr/acteurs-secteur-livraison-responsabilites), CNIL, 24 novembre 2026. Dans le cadre de leurs activités, les professionnels de la livraison sont amenés à traiter des données personnelles. Dans la plupart des cas, la CNIL considère que le transporteur est responsable de traitement, mais ce…
- [Contrôles de la CNIL : une charte pour tout comprendre](https://www.cnil.fr/fr/controles-de-la-cnil-une-charte-pour-tout-comprendre), CNIL, 23 novembre 2026. La CNIL peut effectuer des contrôles auprès de l’ensemble des organismes qui traitent des données personnelles. Afin d’assurer une plus grande transparence sur cette activité et favoriser le bon déroulement des…

## Données ouvertes

- [Alertes et perturbations SNCF, jour par jour : texte, cause, trains et gares concernés](https://www.data.gouv.fr/datasets/alertes-et-perturbations-sncf-jour-par-jour-texte-cause-trains-et-gares-concernes), data.gouv.fr, nouveaux jeux de données, 26 novembre 2026. Chaque alerte publiée par la SNCF dans son flux temps réel (travaux, panne, grève, météo, affluence…), vue un jour donné depuis le 21 novembre 2026 : texte, émetteur, période annoncée, cause et effets déduits du texte,…
- [Ascenseurs et escaliers mécaniques des gares SNCF : historique des changements d'état](https://www.data.gouv.fr/datasets/ascenseurs-et-escaliers-mecaniques-des-gares-sncf-historique-des-changements-detat), data.gouv.fr, nouveaux jeux de données, 26 novembre 2026. Pour environ 600 gares et 2 500 ascenseurs, escaliers mécaniques et trottoirs roulants : l'état de chaque équipement au premier relevé du jour (en service, signalé hors service, inconnu), puis chacun de ses changements…
- [Bilan énergétique de la France - Séries longues annuelles](https://www.data.gouv.fr/datasets/bilan-energetique-de-la-france-series-longues-annuelles), data.gouv.fr, nouveaux jeux de données, 24 novembre 2026. Les séries longues associées au bilan énergétique de la France sont mises à jour deux fois par an : - printemps : bilan provisoire physique pour l'année N-1 - fin d'année : bilan définitif physique et monétaire pour…
- [Carreaux INSPIRE France Entière](https://www.data.gouv.fr/datasets/carreaux-inspire-france-entiere), data.gouv.fr, nouveaux jeux de données, 28 novembre 2026. Ce jeu de données représente la France Métropolitaine et une partie des outre-mer (Guyane, Martinique, Guadeloupe, La Réunion, Mayotte) carroyés suivant une maille de 200m, selon la directive européenne INSPIRE. Ce…
- [Gestionnaire du réseau d’électricité de chaque commune](https://www.data.gouv.fr/datasets/gestionnaire-du-reseau-delectricite-de-chaque-commune), data.gouv.fr, nouveaux jeux de données, 28 novembre 2026. Relevé du registre « Distributeurs d’énergie par commune » de l’Agence ORE (Licence Ouverte 2.0), partie électricité. Une ligne par commune et par gestionnaire ; une commune partagée entre deux réseaux figure sur deux…

## Outils

- [datasette-charts 0.2a0](https://simonwillison.net/2026/Nov/24/datasette-charts/), Simon Willison, carnet, 24 novembre 2026. Release: datasette-charts 0.2a0 I introduced this new charting plugin for Datasette yesterday . Today it's gained integration with Datasette Agent , so now you can ask chat for a chart and it will create one for you…
- [sqlite-utils 4.2.2](https://simonwillison.net/2026/Nov/29/sqlite-utils/), Simon Willison, carnet, 29 novembre 2026. Release: sqlite-utils 4.2.2 A pretty sizable bugfix release for sqlite-utils , featuring contributions from Sanidhya Saluja, Caldera, Ilya Khalafi, Syed Ahnaf Raza, Pengyi Peng, Agustin Saiz, Yewan Moon, Zihan Dai,…
- [sqlite3_rsync: Database Remote-Copy Tool For SQLite](https://simonwillison.net/2026/Nov/26/sqlite3-rsync/), Simon Willison, carnet, 26 novembre 2026. sqlite3_rsync: Database Remote-Copy Tool For SQLite This additional SQLite tool has been around for a while now - it was added as "experimental" in SQLite 3.47.0 in October 2024 and enhanced in SQLite 3.50.0 in May…
- [I Don’t Want a Lesson in Computer Science!](https://duckdb.org/2026/11/25/star-trek-queries-duckdb.html), DuckDB, blog, 25 novembre 2026. For seven seasons, the crew of the Enterprise talked to the ship’s computer and solved hard data problems. We gave Claude a DuckDB database and the crew’s actual lines to see whether we have the Enterprise computer now.
- [How SproutMe Cut Integration Test Time by 92.9% with DuckDB](https://duckdb.org/2026/11/24/sproutme-faster-pipeline-testing.html), DuckDB, blog, 24 novembre 2026. At [SproutMe](https://sproutme.ai/), a fast-moving, early-stage AI marketing startup, data engineer [Archit Dukhande](https://www.linkedin.com/in/archit-dukhande/) added DuckDB to their local development and CI…

## Intelligence artificielle

- [Where scientists draw the line on AI agents](https://huggingface.co/blog/allenai/where-scientists-draw-the-line-on-ai-agents), Hugging Face, blog, 25 novembre 2026.
- [Swarms, Flocks, Gangs: How to build, train, and evaluate multi-agent systems](https://huggingface.co/blog/training-swarms), Hugging Face, blog, 26 novembre 2026.

## Actualité

- [Airbus branche ses données sur le temps réel](https://www.lemagit.fr/etude/Airbus-branche-ses-donnees-sur-le-temps-reel), LeMagIT, 26 novembre 2026.
- [SAP envisage de se séparer de 9 % de ses employés](https://www.lemagit.fr/actualites/366655442/SAP-envisage-de-se-separer-de-9-de-ses-employes), LeMagIT, 27 novembre 2026.
- [De la stratégie aux usages métiers : quelles compétences pour piloter et déployer l’intelligence artificielle ?](https://www.actuia.com/actualite/de-la-strategie-aux-usages-metiers-quelles-competences-pour-piloter-et-deployer-lintelligence-artificielle-1/), ActuIA, 24 novembre 2026.
- [La résolution mondiale sur l'IA à l'école vise d'abord les éditeurs](https://www.actuia.com/actualite/la-resolution-mondiale-sur-lia-a-lecole-vise-dabord-les-editeurs/), ActuIA, 23 novembre 2026.

Tous les liens de la semaine sont dans la [rubrique Veille](/veille). Pour recevoir cette revue par e-mail, abonnez-vous au [flux des articles](/articles/feed.xml).
