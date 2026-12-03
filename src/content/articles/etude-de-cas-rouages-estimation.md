---
title: "Estimer un bien avec les données publiques : la méthode de Rouages, décortiquée"
description: "Comment le simulateur de Rouages estime une maison, un terrain ou un pré à partir des ventes réelles : décomposition en parts, régression robuste, voisinage adaptatif, effet de l’étiquette énergie et précision mesurée. Une étude de cas de data science appliquée."
pubDate: 2026-11-13
tags: [etude-de-cas, immobilier, open-data, regression]
draft: true
linkedin: "Estimer une maison de village avec les données publiques, c’est un vrai problème de data science : peu de ventes, des biens tous différents, et une information décisive (l’état du bâtiment) qui n’existe dans aucune base. Étude de cas d’un simulateur en production, Rouages, et des choix qui le rendent honnête."
---

> **Transparence.** Rouages est un projet de l’éditeur de datascience.fr (MayetCo SAS). Cette page
> l’analyse comme une étude de cas, selon la [charte éditoriale](/a-propos) : elle décrit la méthode
> publiée par le site, ses choix et ses limites, sans lien commercial.

[Rouages](https://rouages.fr/) est un site d’information civique : il dit, commune par commune,
quelle collectivité décide et paie quoi. Il propose aussi un simulateur qui estime la valeur d’une
maison, d’un terrain, d’un pré ou d’un bois à partir des ventes réelles. Ce simulateur pose un
problème de data science concret, et sa [méthode est publiée](https://rouages.fr/simulateurs/estimation) :
c’est l’occasion de regarder comment on passe d’un tutoriel à un outil utilisé par des particuliers.

Les données sont celles que nous utilisons dans nos tutoriels : les
[Demandes de valeurs foncières](/datasets/dvf) pour les ventes, les
[diagnostics de performance énergétique](/datasets/dpe-logements) de l’ADEME pour l’étiquette, et
[Admin Express](/datasets/admin-express) de l’IGN pour savoir quelles communes sont voisines.

## Le problème : estimer là où il n’y a presque pas de ventes

Le tutoriel [Prédire le prix d’un appartement](/tutoriels/modeliser-prix-dvf) travaille sur le
Rhône, avec des dizaines de milliers de ventes et une métropole dense. Un simulateur national doit
répondre aussi pour un village qui vend trois maisons par an, avec un pré, un bois et une grange.
Deux difficultés en découlent :

- **Trop peu de données par commune** pour estimer quoi que ce soit localement.
- **Des biens composites** : une vente DVF donne un prix global pour une maison, son jardin, ses
  terres et parfois ses bois, sans dire ce que vaut chaque morceau.

## Premier choix : un bien vaut la somme de ses parts

Plutôt qu’un modèle unique qui prédirait le prix d’un bien entier, Rouages décompose la valeur en
parts, chacune estimée séparément :

| Part | Comment elle est mesurée |
|---|---|
| Terres et bois | médiane des ventes de terrain nu d’une seule nature, à l’hectare, par classe de taille |
| Terrain constructible vendu seul | médiane au mètre carré des ventes de sol, jardin ou terrain à bâtir sans bâtiment |
| Habitable et terrain d’une maison | régression robuste sur les ventes de maisons, après avoir retiré la valeur des terres et des bois |
| Locaux d’activité, granges | non mesurables (trop peu de ventes, pas de surface) : une part de l’habitable, un quart par défaut, réglable |

Ce découpage a trois avantages. Il est **lisible** : l’utilisateur voit le prix relevé et la
valeur de chaque part. Il **exploite les ventes simples** pour estimer les parts des ventes
complexes : le prix d’un pré se mesure sur les ventes de prés seuls, puis se soustrait du prix des
maisons vendues avec un pré. Et il **assume ce qu’il ne sait pas mesurer** : pour les locaux
d’activité, il pose une hypothèse explicite que l’utilisateur peut changer, au lieu de cacher une
valeur arbitraire dans un modèle.

Un détail montre le soin apporté : les terres sont rangées par taille (moins d’un demi-hectare,
jusqu’à deux, au-delà), parce qu’un petit pré se vend plus cher à l’hectare qu’un grand. Une
moyenne unique à l’hectare surévaluerait les grandes parcelles.

## Deuxième choix : la robustesse plutôt que la moyenne

DVF contient des ventes familiales à prix symbolique, des erreurs de saisie et des biens
d’exception. Pour les parts mesurées par une valeur centrale, Rouages prend la **médiane**, que
quelques ventes aberrantes ne déplacent pas. Pour la part habitable des maisons, il utilise une
**régression robuste**, une famille de méthodes qui donne peu de poids aux observations très
éloignées de la tendance. C’est la même logique que le filtrage des 1 % extrêmes et le choix de la
médiane dans le tutoriel [Premiers pas avec DVF](/tutoriels/premiers-pas-dvf), poussée jusqu’au
modèle.

## Troisième choix : un voisinage qui s’élargit jusqu’à avoir assez de ventes

Un village vend peu. Plutôt que de répondre « pas assez de données », Rouages mesure chaque commune
**avec ses voisines, un anneau après l’autre**, jusqu’à réunir cent ventes de maisons et quinze
ventes de chaque type de terrain. Les voisines sont déterminées par les contours communaux
d’Admin Express. La page d’estimation indique combien de ventes ont servi.

C’est un arbitrage classique entre biais et variance, rendu concret. Avec trois ventes, une
estimation purement locale est instable : forte variance. En agrégeant trop loin, on mélange des
marchés différents : fort biais. Le voisinage adaptatif prend juste assez de voisins pour stabiliser
l’estimation, et pas plus. En ville, l’anneau reste petit ; à la campagne, il s’étend.

## Quatrième choix : l’étiquette énergie, mesurée et non supposée

Les ventes ne disent pas l’étiquette énergie du bien vendu. Rouages la retrouve en rapprochant
chaque vente de maison d’un DPE de l’ADEME selon une règle explicite :

- même commune, à **moins de 30 mètres** de l’adresse de la vente ;
- diagnostic établi **dans les deux ans précédant la vente** ;
- **surface proche**.

Sur les ventes ainsi appariées, il mesure ce que chaque étiquette change au prix d’une maison,
**à surface, terrain et commune égaux**, par rapport à une maison classée D, et **région par
région**, parce que le marché ne valorise pas l’énergie de la même façon partout. Enfin, l’effet
est rapporté à la répartition des étiquettes des maisons de la commune : une estimation faite sans
connaître l’étiquette vaut pour une maison ordinaire du lieu, pas pour une maison D théorique.

Notre tutoriel [Croiser DVF et les DPE](/tutoriels/dvf-dpe-etiquette-energie) fait la même
opération pour les appartements du Rhône, avec une règle plus simple (même identifiant d’adresse,
surface à 15 % près). La règle de Rouages, fondée sur la distance et la date du diagnostic, est
plus fine pour les maisons, dont l’adresse est souvent approximative à la campagne. Les deux
approches arrivent au même constat : l’étiquette pèse sur le prix, et elle se mesure.

## Cinquième choix : une précision mesurée, et dite

C’est le point le plus instructif. Rouages ne présente pas un prix, mais une **fourchette**, et
cette fourchette est mesurée :

1. les ventes de maisons sont **partagées en cinq** ;
2. chaque cinquième est **estimé par la méthode appliquée aux quatre autres**, comme si ces ventes
   étaient inconnues ;
3. on regarde l’écart entre l’estimation et le prix réel, et la fourchette affichée est **celle
   dans laquelle tombe la moitié de ces ventes**.

C’est une validation croisée en cinq blocs, la méthode décrite dans
[qu’est-ce que le machine learning](/articles/machine-learning-definition), utilisée non pas pour
choisir un modèle mais pour **dire honnêtement à l’utilisateur ce que vaut l’estimation**. La
plupart des simulateurs grand public affichent un chiffre unique, sans jamais dire que la moitié
des ventes réelles s’en écartent largement.

Et Rouages dit pourquoi l’écart reste grand : **les ventes ne disent rien de l’état d’une maison**.
Une maison refaite à neuf et une maison à rénover entièrement, de même surface dans la même rue,
ont le même profil dans DVF. C’est l’essentiel de l’erreur, et la raison d’un curseur « tel quel /
à rénover / refait à neuf » laissé au jugement de l’utilisateur. La donnée manquante n’est pas
inventée : elle est rendue à la personne qui la connaît.

## Au-delà du simulateur : raisonner sur la qualité d’un registre

Le reste de Rouages n’est pas de la modélisation, mais il contient une leçon de data science
souvent négligée. Pour dire qui exerce une compétence dans une commune, le site s’appuie sur
BANATIC, le registre des compétences transférées aux intercommunalités. Or un registre muet ne
prouve rien. La [méthode](https://rouages.fr/methode) distingue ce que le registre affirme, ce que
la loi impose malgré son silence, ce qui peut être déduit, et ce qui ne peut pas être conclu.

Deux chiffres cités par le site montrent pourquoi : seules 54 % des intercommunalités à fiscalité
propre déclarent le développement économique, que la loi leur impose pourtant à toutes depuis 2017 ;
et dans la Sarthe, 15 % des communes ont un exerçant identifié pour la concession électrique, contre
94 % en France. Conclure « la commune s’en charge » dans la Sarthe serait faux : le registre y est
incomplet. Comparer la couverture d’une source à une référence avant de l’interpréter est un
réflexe à prendre sur n’importe quel jeu de données.

## Ce qu’il faut retenir

- **Décomposer un problème** en parts mesurables rend un modèle lisible et permet d’utiliser les
  données simples pour éclairer les cas complexes.
- **La robustesse** (médianes, régression robuste) n’est pas un raffinement : avec des données
  réelles, c’est la condition pour que le résultat tienne.
- **Le voisinage adaptatif** est une réponse concrète au manque de données locales, et une
  illustration de l’arbitrage entre biais et variance.
- **Une variable manquante se cherche dans une autre source**, avec une règle d’appariement
  explicite, et son effet se mesure plutôt qu’il ne se suppose.
- **La validation croisée sert aussi à informer l’utilisateur**, pas seulement à choisir un modèle.
  Une fourchette mesurée vaut mieux qu’un chiffre précis et faux.
- **Dire ce que les données ne savent pas** (l’état du bien, un registre incomplet) fait partie du
  travail, pas de ses défauts.

## Pour aller plus loin

- Refaire une partie de la méthode avec les tutoriels du site :
  [Premiers pas avec DVF](/tutoriels/premiers-pas-dvf) pour les médianes,
  [Prédire le prix d’un appartement](/tutoriels/modeliser-prix-dvf) pour la validation,
  [Croiser DVF et les DPE](/tutoriels/dvf-dpe-etiquette-energie) pour l’étiquette.
- Exercice : remplacer, dans le tutoriel de modélisation, la prédiction ponctuelle par une
  fourchette mesurée par validation croisée, à la manière de Rouages, et comparer sa largeur entre
  Lyon et une commune rurale du Rhône.
