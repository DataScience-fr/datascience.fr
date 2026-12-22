---
title: "Apprendre Python pour la data science : par où commencer et dans quel ordre"
description: "Un parcours d’apprentissage de Python orienté données : les bases qui comptent, les bibliothèques à connaître dans l’ordre, les erreurs classiques, et des exercices sur des données publiques françaises."
pubDate: 2026-11-06
tags: [python, apprentissage, outils]
pilier: true
draft: true
linkedin: "Apprendre Python pour la data, ce n’est pas apprendre Python. C’est apprendre pandas, quelques réflexes, et travailler sur de vraies données dès la première semaine. Le parcours que nous recommandons, avec des données publiques françaises."
---

Python est le langage majoritaire de la data science, et la plupart des cours commencent par la
syntaxe générale du langage. C’est rarement le bon ordre pour quelqu’un qui veut analyser des
données : on peut être productif avec un sous-ensemble réduit de Python, à condition d’apprendre
les bonnes bibliothèques tôt et de pratiquer sur des données réelles.

## Ce qu’il faut de Python, et ce qui peut attendre

**Indispensable dès la première semaine** : variables, listes, dictionnaires, boucles, fonctions,
lecture de la documentation et des messages d’erreur. Savoir installer un paquet et lancer un
notebook.

**Utile au bout d’un mois** : compréhensions de listes, gestion des exceptions, modules et
imports, environnements virtuels, Git.

**Peut attendre** : programmation orientée objet avancée, décorateurs, asynchrone, métaclasses.
Ces notions servent, mais pas pour analyser un fichier DVF.

## Les bibliothèques, dans l’ordre

1. **pandas** : charger, filtrer, joindre, agréger. C’est l’outil du quotidien. Apprendre à lire
   un CSV, à comprendre un DataFrame, à grouper et à pivoter couvre la majorité des besoins.
2. **matplotlib** puis **seaborn** ou **plotly** : voir les données avant de calculer dessus.
3. **numpy** : les tableaux numériques sous pandas, utile dès qu’on calcule.
4. **scikit-learn** : le premier modèle, la validation croisée, les métriques. Voir
   [qu’est-ce que le machine learning](/articles/machine-learning-definition).
5. **polars** et **duckdb** : quand les fichiers dépassent la mémoire ou que SQL est plus naturel.
   Ils deviennent des standards pour les données de taille intermédiaire.

Jupyter, ou son équivalent dans VS Code, est l’environnement naturel pour apprendre. Pour gérer
les paquets, un outil comme uv ou conda évite la plupart des problèmes d’installation.

## Les erreurs classiques des débutants

- Écrire des boucles sur les lignes d’un DataFrame au lieu d’opérations vectorisées.
- Ne jamais regarder les types de colonnes : une date lue comme texte, un code postal lu comme
  nombre qui perd son zéro initial.
- Modifier des données sans garder la version brute.
- Copier du code d’un assistant IA sans le lire : l’assistant est excellent pour expliquer et
  accélérer, dangereux pour remplacer la compréhension.
- Apprendre sur des jeux de données jouets, propres et sans contexte, puis être démuni face à
  un fichier réel.

## Un parcours en huit semaines, sur des données françaises

| Semaine | Objectif | Données |
|---|---|---|
| 1 et 2 | Bases de Python, premier notebook, lire un CSV | [DVF](/datasets/dvf), un seul département |
| 3 et 4 | pandas : filtrer, grouper, joindre | DVF et les contours communaux |
| 5 | Visualiser : distributions, séries temporelles, cartes simples | Prix au m² par commune |
| 6 | Nettoyage réel : doublons, valeurs aberrantes, types | [Sirene](/datasets/sirene), un extrait |
| 7 | Premier modèle avec scikit-learn | Prédire le prix d’un logement |
| 8 | Projet complet publié sur GitHub ou GitLab | Au choix dans le [catalogue](/datasets) |

Le tutoriel [Premiers pas avec DVF](/tutoriels/premiers-pas-dvf) couvre les semaines 1 et 2 et
une partie des semaines 3 et 4 (filtrer, grouper).

## Python ou R ?

R reste excellent en statistiques, en visualisation et dans certains secteurs (santé,
recherche, statistique publique). Python domine en entreprise et en mise en production. Pour un
premier langage orienté emploi, Python ; pour un profil statisticien, les deux. SQL s’apprend en
parallèle dans tous les cas.

## Pour aller plus loin

- [Comment devenir data scientist](/articles/devenir-data-scientist)
- [Construire un portfolio avec des données publiques](/articles/portfolio-data-science)
- [Glossaire de la data science](/articles/glossaire-data-science)
