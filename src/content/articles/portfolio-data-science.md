---
title: "Construire un portfolio data science avec des données publiques"
description: "Comment constituer un portfolio de projets data qui convainc un recruteur : choisir des sujets avec des données publiques françaises, structurer chaque projet, le publier et le présenter."
pubDate: 2026-11-06
updatedDate: 2026-11-14
tags: [portfolio, carriere, open-data]
pilier: true
draft: true
linkedin: "Un portfolio data science n’a pas besoin de dix projets. Il en faut trois, complets, sur des données que le recruteur comprend. Pourquoi les données publiques françaises sont le meilleur matériau, et comment structurer chaque projet."
---

Un diplôme ou une formation prouve que l’on a suivi un programme. Un portfolio prouve que l’on
sait faire. Pour un premier poste ou une reconversion, c’est souvent ce qui fait la différence
entre deux candidatures. Cette page explique comment en construire un qui soit lu.

## Trois projets, pas dix

Un recruteur passe quelques minutes sur un portfolio. Trois projets complets, bien présentés,
valent mieux que dix notebooks inachevés. Idéalement, les trois couvrent des compétences
différentes :

1. **Une analyse descriptive** qui répond à une question claire, avec des visualisations
   soignées. Exemple : l’évolution des prix immobiliers d’une agglomération depuis dix ans avec
   [DVF](/datasets/dvf).
2. **Un modèle prédictif** correctement évalué, comparé à une référence simple, avec ses limites
   expliquées. Exemple : prédire le prix d’un bien à partir de ses caractéristiques.
3. **Un travail de données** : collecte via une API, nettoyage difficile, jointure de plusieurs
   sources. Exemple : croiser [Sirene](/datasets/sirene) avec des données territoriales de l’INSEE
   pour décrire le tissu économique d’un département.

## Pourquoi les données publiques françaises

- Le recruteur comprend le sujet immédiatement, ce qui n’est pas le cas d’un jeu de données
  classique sur des fleurs ou des passagers d’un paquebot, vu dans tous les cours.
- Les données sont réelles, donc sales : le nettoyage que vous montrez est celui que vous ferez
  en poste.
- Elles sont librement réutilisables, y compris pour une publication en ligne.
- Elles permettent de parler d’un territoire ou d’un secteur qui vous intéresse, ce qui donne une
  histoire à raconter en entretien.

Le [guide des données ouvertes](/articles/open-data-france-guide) et le [catalogue](/datasets)
aident à choisir.

## Structurer chaque projet

Un projet lisible suit toujours le même plan :

1. **La question**, en une phrase, et pourquoi elle a un intérêt.
2. **Les données** : source, licence, période, volume, limites connues.
3. **La préparation** : les choix de nettoyage, expliqués. C’est la partie que les recruteurs
   lisent le plus attentivement.
4. **L’analyse ou le modèle**, avec la métrique et la référence de comparaison.
5. **Les résultats**, en trois graphiques maximum, lisibles sans le code.
6. **Les limites et les suites** : ce que vous feriez avec plus de temps.

Le code est dans un dépôt Git propre : un README, un fichier de dépendances, un notebook ou des
scripts ordonnés, et des données chargées depuis leur URL publique, jamais copiées dans le dépôt.

## Publier

- **GitHub** pour le code, avec un README qui tient lieu de page de projet.
- **Une page web** par projet, générée depuis le notebook, pour que le résultat soit lisible sans
  ouvrir le code. Quarto ou nbconvert le font en une commande.
- **LinkedIn** pour annoncer chaque projet avec un graphique et trois phrases. Un projet publié
  sans annonce n’est vu par personne.

## Les erreurs fréquentes

- Reproduire un tutoriel sans y ajouter une question personnelle.
- Montrer un modèle à 99 % de précision sans expliquer pourquoi ce chiffre est suspect.
- Laisser des cellules de notebook en désordre, des chemins de fichiers locaux, des mots de passe.
- Ne pas dater et ne pas mettre à jour : un portfolio vivant montre une progression.

## Pour aller plus loin

- [Comment devenir data scientist](/articles/devenir-data-scientist)
- [Apprendre Python pour la data science](/articles/apprendre-python-data-science)
- [Premiers pas avec DVF](/tutoriels/premiers-pas-dvf), un point de départ pour le premier projet
