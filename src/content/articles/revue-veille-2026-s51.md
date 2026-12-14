---
title: "Revue de veille, semaine 51 de 2026"
description: "PANAME pour auditer la mémorisation des données par les modèles d’IA, la CNIL précise les décisions automatisées et met en demeure la DGFiP, failles non corrigées dans orjson, et deux jeux de données SNCF."
pubDate: 2026-12-14
tags: [veille, revue]
draft: false
---

## Les points saillants

**PANAME, une bibliothèque ouverte pour mesurer ce qu’un modèle d’IA a retenu des données personnelles.** La CNIL, Inria, le PEReN et l’ANSSI publient la première version de PANAME, qui standardise l’audit des risques de mémorisation : connexion au modèle, préparation des jeux de données, attaque, calcul des métriques et rapport. Elle couvre l’inférence d’appartenance, la reconstruction de données et l’inférence d’attributs, sur un modèle local ou accessible par API, et a été testée auprès d’une trentaine d’industriels avant publication. La CNIL prévient qu’un audit sans résultat n’exclut pas tout risque de fuite. Voir [l’annonce de la CNIL](https://www.cnil.fr/fr/paname).

**Décisions automatisées : la CNIL explique quand l’article 22 du RGPD s’applique.** Une foire aux questions pose trois conditions cumulatives : le système prend une décision, celle-ci repose exclusivement sur un traitement automatisé, et elle produit des effets juridiques ou affecte la personne de manière significative, comme un refus de crédit ou l’éligibilité à une prestation. L’intervention humaine doit être réelle : la personne qui valide doit comprendre le résultat, avoir le temps et les informations nécessaires, et pouvoir s’en écarter. Un rappel utile pour quiconque met en production un modèle de score ou de tri. Voir [la foire aux questions de la CNIL](https://www.cnil.fr/fr/decisions-automatisees-quelles-regles).

**La CNIL met en demeure la DGFiP après deux fuites de données fiscales et cadastrales.** Au cours de l’été 2026, des attaquants ont dérobé les données de plus d’un million de particuliers et de professionnels via l’application d’échange avec les contribuables et le serveur professionnel des données cadastrales. La CNIL relève notamment l’absence d’authentification multifacteur sur les accès distants, des droits d’accès trop larges, l’absence de cloisonnement entre services locaux et une traçabilité incomplète des requêtes. Le ministère dispose de six mois pour se mettre en conformité ; il s’agit d’une mise en demeure rendue publique, pas d’une sanction. Voir [la décision de la CNIL](https://www.cnil.fr/fr/mise-en-demeure-dgfip).

**Des failles critiques non corrigées dans orjson, bibliothèque JSON très utilisée en Python.** Trail of Bits a trouvé des vulnérabilités critiques dans orjson et n’a pas obtenu de version corrigée de la part du mainteneur. Le paquet compte environ 227 millions de téléchargements mensuels et figure parmi les dépendances de vLLM, Streamlit ou DSPy. Si vous traitez du JSON venant de sources non fiables avec orjson, directement ou via une dépendance, la recommandation est de le retirer ou de passer au fork publié par Trail of Bits. Voir [le billet de Simon Willison](https://simonwillison.net/2026/Dec/11/unpatched-critical-vulnerabilities-in-orjson/).

**Deux nouveaux jeux de données ferroviaires de Train Nomade.** Après les perturbations et les ascenseurs, le site publie sous licence ODbL un [bilan quotidien des trains supprimés et en retard](https://www.data.gouv.fr/datasets/bilan-quotidien-des-trains-sncf-supprimes-retards-jours-de-greve) depuis le 22 octobre 2026, par famille de trains (TGV, Intercités, TER, Transilien et RER, international), comparé à la moyenne des 28 jours ordinaires précédents et avec un repérage des jours de grève. Il publie aussi les [horaires prévus des trains dans environ 1 090 gares sur les 14 prochains jours](https://www.data.gouv.fr/datasets/horaires-prevus-des-trains-dans-1-090-gares-sncf-sur-les-14-prochains-jours), recalculés chaque nuit à partir du GTFS de SNCF Voyageurs. Le producteur prévient que ce bilan n’est pas un chiffre officiel de ponctualité et que la règle de détection des grèves est la sienne.

## Réglementation

- [La CNIL, Inria, le PEReN et l’ANSSI publient PANAME, la librairie en source ouverte pour évaluer la confidentialité des modèles d’IA](https://www.cnil.fr/fr/paname), CNIL, 8 décembre 2026. À l’occasion de la journée Evaluation et sécurité de l’IA de l’INESIA du 7&nbsp;décembre 2026, la CNIL, Inria, le PEReN et l’ANSSI annoncent la publication de la première version de PANAME, un outil standardisé d’audit…
- [Algorithmes et décisions : comment savoir si les règles relatives aux décisions automatisées s’appliquent ?](https://www.cnil.fr/fr/decisions-automatisees-quelles-regles), CNIL, 11 décembre 2026. Vous utilisez un logiciel pour trier des candidatures, attribuer des aides ou orienter des usagers ? Le RGPD encadre les décisions prises sans intervention humaine significative lorsqu’elles ont des conséquences…
- [Cybersécurité : la CNIL met en demeure la direction générale des finances publiques (DGFIP)](https://www.cnil.fr/fr/mise-en-demeure-dgfip), CNIL, 10 décembre 2026. Faisant suite à ses investigations sur les violations de données du service des impôts et du cadastre, la CNIL met publiquement en demeure le ministère de l’action et des comptes publics d’assurer la sécurité de ses…
- [Le Data Act peut s'appliquer aux abonnements d'IA générative des entreprises](https://www.actuia.com/actualite/le-data-act-peut-sappliquer-aux-abonnements-dia-generative-des-entreprises/), ActuIA, 14 décembre 2026.
- [L'UE prépare des procédures AI Act contre OpenAI et Anthropic, selon Bloomberg](https://www.actuia.com/actualite/lue-prepare-des-procedures-ai-act-contre-openai-et-anthropic-selon-bloomberg/), ActuIA, 11 décembre 2026.

## Données ouvertes

- [Bilan quotidien des trains SNCF : supprimés, retards, jours de grève](https://www.data.gouv.fr/datasets/bilan-quotidien-des-trains-sncf-supprimes-retards-jours-de-greve), data.gouv.fr, nouveaux jeux de données, 9 décembre 2026. Pour chaque jour depuis le 22 octobre 2026 et par famille de train (TGV, Intercités, TER, Transilien et RER, international) : trains suivis, supprimés, arrêtés avant leur terminus, part en retard de 15 minutes ou plus…
- [Horaires prévus des trains dans 1 090 gares SNCF, sur les 14 prochains jours](https://www.data.gouv.fr/datasets/horaires-prevus-des-trains-dans-1-090-gares-sncf-sur-les-14-prochains-jours), data.gouv.fr, nouveaux jeux de données, 9 décembre 2026. Pour environ 1 090 gares SNCF (les plus fréquentées et les plus desservies), chaque train prévu dans les 14 prochains jours : numéro, produit, origine, terminus, heures d’arrivée et de départ en gare, jours de…
- [Part des femmes parmi les entrepreneurs individuels, par activité (NAF)](https://www.data.gouv.fr/datasets/part-des-femmes-parmi-les-entrepreneurs-individuels-par-activite-naf), data.gouv.fr, nouveaux jeux de données, 9 décembre 2026. Pour chaque sous-classe d'activité comptant au moins 5 000 entrepreneurs individuels actifs : effectif et part des femmes, d'après le sexe déclaré au répertoire Sirene. Le champ est celui des seules personnes physiques…
- [Rejets radioactifs des centrales nucléaires d'EDF SA](https://www.data.gouv.fr/datasets/rejets-radioactifs-des-centrales-nucleaires-dedf-sa), data.gouv.fr, nouveaux jeux de données, 10 décembre 2026. Pour les rejets radioactifs liquides et gazeux : - Les bilans mensuels regroupés par familles (Gaz Rares, Iodes, Autres produits de fission et d’activation hors Carbone 14) - Les bilans mensuels détaillés par…
- [CRPE 2026 : postes, inscrits, présents, admissibles et admis par académie](https://www.data.gouv.fr/datasets/crpe-2026-postes-inscrits-presents-admissibles-et-admis-par-academie), data.gouv.fr, nouveaux jeux de données, 11 décembre 2026. Chiffres de la session 2026 du concours de recrutement de professeurs des écoles (CRPE), académie par académie, réunis dans un seul fichier. Contenu : pour chacune des 30 académies, le nombre de postes (ou de contrats…
- [Arbres, les emprises (LIDAR HD 2024)](https://www.data.gouv.fr/datasets/arbres-les-emprises-lidar-hd-2024), data.gouv.fr, nouveaux jeux de données, 14 décembre 2026. Emprise des arbres constitué par traitement automatique à partir des fichiers LAS du LIDAR HD de l'IGN ( millesime 2024). commande SIG - travail réalisé par la société SIRADEL en Nov 2026 Le lidard HD ne couvre pas…

## Outils

- [Unpatched critical vulnerabilities in orjson](https://simonwillison.net/2026/Dec/11/unpatched-critical-vulnerabilities-in-orjson/), Simon Willison, carnet, 11 décembre 2026. Unpatched critical vulnerabilities in orjson Trail of Bits found critical vulnerabilities in the orjson Python/C JSON parsing library, and were unable to get the maintainer to release a patched version. If you use it…
- [shinywidgets 1.0: bring your Jupyter widgets to Shiny](https://opensource.posit.co/blog/2026-12-09_shinywidgets-1-0/), Posit, blog open source, 9 décembre 2026. I&rsquo;m excited to announce that shinywidgets 1.0 is now on PyPI! Grab it now with: pip install -U shinywidgets In principle, shinywidgets lets you use any Jupyter widget library (plotly, altair, and so on) in Shiny…
- [Third-Party Extension Repositories for DuckDB](https://duckdb.org/2026/12/08/create-extension-repository.html), DuckDB, blog, 8 décembre 2026. DuckDB 2.0 lets third parties publish custom extension repositories to provide signed extensions to DuckDB users. Users can register these repositories using CREATE EXTENSION REPOSITORY to install the extensions they…
- [datasette 1.0a48](https://simonwillison.net/2026/Dec/9/datasette/), Simon Willison, carnet, 9 décembre 2026. Release: datasette 1.0a48 Another substantial feature release for the Datasette alpha series: A new table filter form, which now includes autocomplete search against foreign keys and common values. There's a video demo…

## Intelligence artificielle

- [SPECTER3: Embeddings for scientific search and patent retrieval](https://huggingface.co/blog/allenai/specter3), Hugging Face, blog, 8 décembre 2026.
- [The Open Data Behind Nemotron Models](https://huggingface.co/blog/nvidia/open-data-behind-nemotron-models), Hugging Face, blog, 10 décembre 2026.

## Actualité

- [Le transformer antifraude de Mollie bat un LightGBM qui voyait les mêmes paiements](https://www.actuia.com/actualite/le-transformer-antifraude-de-mollie-bat-un-lightgbm-qui-voyait-les-memes-paiements/), ActuIA, 10 décembre 2026.
- [Pour évaluer les ROI de l’IA, Renault multiplie le coût du token par 10](https://www.lemagit.fr/actualites/366655812/Pour-evaluer-les-ROI-de-lIA-Renault-multiplie-le-cout-du-token-par-10), LeMagIT, 9 décembre 2026.
- [An Average of 6% of Adults in OECD Countries Use Generative AI at Work Every Day](https://joho-todai.com/en/adults-use-generative-ai-daily-work-oecd-6-percent-average/), Joho no Todai (édition anglaise), 11 décembre 2026.

Tous les liens de la semaine sont dans la [rubrique Veille](/veille). Pour recevoir cette revue par e-mail, abonnez-vous au [flux des articles](/articles/feed.xml).
