---
title: "Qu’est-ce que le machine learning ? Définition et exemples concrets"
description: "Le machine learning expliqué sans jargon : ce que c’est, ce que ce n’est pas, les grandes familles de méthodes, comment on évalue un modèle, et des exemples sur des données publiques françaises."
pubDate: 2026-11-06
updatedDate: 2026-11-14
tags: [definition, machine-learning]
pilier: true
draft: true
linkedin: "Le machine learning, ce n’est pas de la magie et ce n’est pas que des réseaux de neurones. C’est une méthode pour laisser les données écrire les règles, et surtout une discipline pour vérifier que ces règles tiennent. Explication sans jargon, avec un exemple sur DVF."
---

## Une définition

Le machine learning, ou apprentissage automatique, consiste à construire un programme dont le
comportement est déterminé par des exemples plutôt que par des règles écrites à la main. On
fournit des données et, pour chaque exemple, le résultat attendu ; un algorithme ajuste un
modèle pour que ses prédictions s’approchent de ces résultats ; on vérifie ensuite que le modèle
fonctionne sur des exemples qu’il n’a jamais vus.

Le mot important est le dernier : un modèle qui ne fonctionne que sur ses données
d’entraînement n’a rien appris, il a mémorisé.

## Un exemple concret

Les [Demandes de valeurs foncières](/datasets/dvf) donnent le prix, la surface, le type et la
commune de chaque bien vendu en France, hors Alsace, Moselle et Mayotte. Pour estimer le prix
d’un logement, on pourrait écrire des règles : tant par mètre carré à Lyon, tant à Villeurbanne,
une majoration pour les grandes surfaces. Ce serait long, fragile et vite dépassé.

En machine learning, on donne au modèle des dizaines de milliers de ventes passées avec leur
prix. Le modèle apprend les relations entre surface, nombre de pièces, commune, localisation,
type de bien, mois de la vente et prix. On teste ensuite sur des ventes mises de côté : si l’erreur médiane est de 14 %, on sait ce que vaut
le modèle. Le tutoriel [Premiers pas avec DVF](/tutoriels/premiers-pas-dvf) prépare les données, et
[Prédire le prix d’un appartement](/tutoriels/modeliser-prix-dvf) construit ce modèle : son
erreur relative médiane est d’environ 14 % sur les ventes de 2025 du Rhône.

## Les grandes familles

**Apprentissage supervisé.** Les exemples sont étiquetés avec la réponse attendue. Deux cas :
la **régression** prédit une quantité (un prix, une consommation), la **classification** prédit
une catégorie (un client qui résilie ou non, un e-mail indésirable ou non). C’est la famille la
plus utilisée en entreprise.

**Apprentissage non supervisé.** Pas d’étiquette : on cherche une structure dans les données.
Le **regroupement** (clustering) rassemble des profils similaires, la **réduction de dimension**
résume des données complexes, la **détection d’anomalies** repère ce qui sort du lot.

**Apprentissage par renforcement.** Un agent apprend par essais et récompenses. Important en
robotique et dans les jeux, encore rare dans les usages courants d’entreprise.

**Apprentissage profond (deep learning).** Des réseaux de neurones à nombreuses couches, qui
excellent sur les images, le son et le texte. Les grands modèles de langage en sont issus. Pour
des données tabulaires, comme la plupart des données d’entreprise, des méthodes plus simples
(forêts aléatoires, gradient boosting) restent souvent meilleures et bien plus faciles à expliquer.

## Comment on évalue un modèle

1. **Séparer les données** en un jeu d’entraînement et un jeu de test, avant toute chose.
2. **Choisir une métrique** qui reflète le coût réel des erreurs. Prédire qu’aucun client ne
   résilie donne 95 % de bonnes réponses si 5 % résilient ; c’est un modèle inutile.
3. **Comparer à une référence simple** : la moyenne, la valeur de l’an dernier, une règle
   métier. Un modèle doit battre cette référence pour justifier sa complexité.
4. **Surveiller dans le temps** : les données changent, les modèles vieillissent.

## Ce que le machine learning n’est pas

- Ce n’est pas de l’intelligence au sens courant : un modèle ne comprend rien, il généralise des
  régularités.
- Ce n’est pas neutre : il reproduit les biais des données d’entraînement, y compris les
  discriminations passées.
- Ce n’est pas toujours nécessaire : une bonne analyse descriptive répond à beaucoup de
  questions, pour moins cher et plus clairement.

## Pour aller plus loin

- [Qu’est-ce que la data science ?](/articles/qu-est-ce-que-la-data-science)
- [Apprendre Python pour la data science](/articles/apprendre-python-data-science)
- [Glossaire](/articles/glossaire-data-science)
