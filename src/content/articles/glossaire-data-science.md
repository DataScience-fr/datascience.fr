---
title: "Glossaire de la data science : les termes à connaître, expliqués en français"
description: "Les termes essentiels de la data science et du machine learning définis simplement, en français, avec l’équivalent anglais usuel : de l’apprentissage supervisé au surapprentissage, de l’ETL au RAG."
pubDate: 2026-11-06
updatedDate: 2026-11-14
tags: [definition, glossaire]
pilier: true
draft: true
linkedin: "Un glossaire de la data science en français, sans jargon inutile, avec l’anglais usuel entre parenthèses. Pour lire une offre d’emploi, suivre une formation ou comprendre une réunion."
---

Les définitions sont courtes et volontairement non techniques. L’équivalent anglais, souvent
employé tel quel en France, est indiqué entre parenthèses. Les termes sont classés par ordre
alphabétique.

## A à D

**Apprentissage automatique** (machine learning). Méthodes qui construisent un modèle à partir
d’exemples plutôt que de règles écrites à la main. Voir
[qu’est-ce que le machine learning](/articles/machine-learning-definition).

**Apprentissage profond** (deep learning). Apprentissage automatique fondé sur des réseaux de
neurones à nombreuses couches. Dominant pour l’image, le son et le texte.

**Apprentissage supervisé / non supervisé** (supervised / unsupervised learning). Supervisé :
les exemples sont accompagnés de la réponse attendue. Non supervisé : on cherche une structure
sans réponse fournie.

**Agent (IA)**. Programme qui enchaîne des appels à un modèle de langage et à des outils (recherche,
base de données, code) pour accomplir une tâche en plusieurs étapes, avec une part d'autonomie.

**AI engineer**. Ingénieur qui construit des applications à base de modèles d'IA, souvent des
grands modèles de langage : intégration, orchestration, RAG, évaluation, mise en production.
En tête du classement LinkedIn 2026 des métiers qui progressent le plus en France.

**API** (application programming interface). Interface qui permet à un programme d’interroger un
service, par exemple pour récupérer des données sans les télécharger en bloc.

**Biais**. Erreur systématique d’un modèle ou d’un jeu de données. Un modèle entraîné sur des
données qui reflètent des discriminations passées les reproduit.

**Classification**. Prédire une catégorie : un client résilie ou non, un e-mail est indésirable
ou non.

**Clustering** (regroupement). Rassembler des observations similaires sans étiquette préalable.

**Corrélation**. Deux variables évoluent ensemble. Ne signifie pas que l’une cause l’autre.

**Data analyst, data scientist, data engineer**. Voir
[les trois métiers comparés](/articles/data-analyst-data-scientist-data-engineer).

**Data architect**. Conçoit l'organisation des données d'une entreprise : sources, stockage,
flux, règles de qualité et de sécurité. Intitulé en forte progression, à la frontière de
l'ingénierie des données et de l'architecture logicielle.

**Data lake, data warehouse** (lac et entrepôt de données). Le lac stocke les données brutes
dans leur format d’origine ; l’entrepôt stocke des données structurées et nettoyées pour
l’analyse.

**DataFrame**. Table de données en mémoire, la structure centrale de pandas, polars et R.

**Donnée ouverte** (open data). Donnée librement accessible et réutilisable, sous une licence
qui le permet. Voir le [guide des données ouvertes en France](/articles/open-data-france-guide).

## E à M

**ETL, ELT** (extract, transform, load). Chaîne qui extrait des données de leurs sources, les
transforme et les charge dans un entrepôt. En ELT, la transformation a lieu après le chargement.

**Feature** (variable explicative, caractéristique). Une colonne utilisée en entrée d’un modèle.
Le **feature engineering** consiste à construire de bonnes variables à partir des données brutes.

**Gradient boosting**. Famille de modèles qui combinent de nombreux petits arbres de décision.
Souvent la meilleure méthode sur des données tabulaires.

**Hyperparamètre**. Réglage d’un algorithme fixé avant l’entraînement, par exemple la profondeur
d’un arbre.

**Jointure** (join). Combiner deux tables sur une clé commune, par exemple un code commune.

**Jeu d’entraînement, de validation, de test** (train, validation, test set). Trois sous-ensembles
des données : le premier pour ajuster le modèle, le deuxième pour le régler, le troisième,
jamais vu avant la fin, pour mesurer sa performance réelle.

**LLM** (large language model, grand modèle de langage). Modèle d’apprentissage profond
entraîné sur de grands volumes de texte, capable de générer et de transformer du langage.

**Métrique**. Mesure de la performance d’un modèle : erreur moyenne, précision, rappel, aire sous
la courbe. Le choix de la métrique dépend du coût des erreurs.

**MLOps**. Pratiques pour mettre des modèles en production et les surveiller, à la frontière du
développement logiciel et de la data science.

## N à Z

**Notebook**. Document interactif mêlant code, résultats et texte. Jupyter est le plus répandu.

**Overfitting** (surapprentissage). Un modèle qui mémorise ses données d’entraînement et
généralise mal. Se détecte en comparant la performance sur l’entraînement et sur le test.

**Pipeline**. Enchaînement automatisé d’étapes de traitement, de la collecte à la mise à
disposition.

**Précision, rappel** (precision, recall). En classification, la précision est la part de
prédictions positives qui sont correctes ; le rappel est la part des cas positifs réels que le
modèle retrouve.

**RAG** (retrieval-augmented generation, génération augmentée par recherche). Technique qui fournit
à un modèle de langage des documents pertinents retrouvés dans une base avant qu'il réponde, pour
ancrer ses réponses dans des sources précises et à jour.

**Régression**. Prédire une quantité : un prix, une consommation, une durée. La régression
linéaire en est la forme la plus simple.

**RGPD**. Règlement général sur la protection des données. Encadre tout traitement de données
personnelles en Europe ; s’applique dès qu’un jeu de données permet d’identifier une personne.

**Série temporelle**. Suite de valeurs datées : températures, ventes, trafic.

**SQL**. Langage de requête des bases de données relationnelles. Compétence commune à tous les
métiers de la data.

**Validation croisée** (cross-validation). Répéter l’entraînement et le test sur plusieurs
découpages des données pour obtenir une mesure de performance plus fiable.

**Variance**. Dispersion des valeurs autour de leur moyenne. Pour un modèle, sensibilité
excessive aux données d’entraînement.

**Vibe coding, assistants de code**. Usage d'un modèle de langage pour écrire ou modifier du code
en langage naturel. Accélère la production ; ne dispense pas de lire, tester et comprendre.

**Visualisation**. Représentation graphique des données. Première étape de toute analyse, avant
le calcul.

Un terme manque ? Proposez-le sur le [dépôt du site](https://github.com/DataScience-fr/datascience.fr/issues).
