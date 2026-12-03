# Charte éditoriale de datascience.fr

Cette charte est publique, versionnée avec le code du site, et résumée sur la page « À propos ».
Toute modification est visible dans l'historique du dépôt.

## 1. Mission

Aider à apprendre, pratiquer et s'orienter en data science, en français, avec des contenus
utiles, vérifiables et construits autant que possible sur des données publiques.

## 2. Indépendance et partenariats

- Toute formation data en France peut être listée dans le comparateur, partenaire ou non. Les
  critères d'inclusion sont : une formation identifiable, un organisme identifiable, une page
  publique décrivant le programme.
- Un partenariat commercial est déclaré dans la fiche (`partenaire: true`) et affiché comme tel
  sur la fiche et dans le comparateur. Les liens rémunérés portent `rel="sponsored"`.
- Un partenariat n'influence ni l'ordre du comparateur (alphabétique ou choisi par le lecteur),
  ni le contenu rédactionnel, ni la présence ou l'absence d'un concurrent.
- Un contenu sponsorisé est signalé en tête de page. Il n'est jamais mélangé aux tutoriels ni aux
  fiches de jeux de données.
- Pas de publicité programmatique.
- Les projets de l'éditeur (par exemple Rouages, édité par MayetCo SAS) peuvent être cités ou
  analysés lorsqu'ils sont pertinents, avec une mention « projet de l'éditeur » visible en tête de
  la page qui en parle. Ils ne bénéficient d'aucun traitement de faveur dans le comparateur, le
  catalogue ou la veille.

## 3. Données ouvertes

- Le catalogue des formations (`/formations/formations.json`), l'index des jeux de données et les
  indicateurs de l'observatoire sont publiés sous Licence Ouverte 2.0.
- Ces jeux de données sont référencés sur data.gouv.fr dès qu'ils ont une taille utile.
- Les contenus rédactionnels sont sous licence CC BY-SA 4.0 : réutilisation libre, y compris
  commerciale, avec attribution, et les œuvres dérivées restent sous la même licence. Le code du
  site est publié sous licence AGPL-3.0.

## 4. Fabrication des contenus

- Les contenus sont rédigés avec l'aide d'outils d'intelligence artificielle, puis relus et
  vérifiés par un humain avant publication. Un contenu non relu reste en brouillon (`draft: true`).
- Chaque fiche formation porte une date de vérification (`verifie_le`). Une fiche jamais vérifiée
  l'affiche. Une fiche dont la vérification a plus d'un an est à revoir en priorité.
- Les prix sont indicatifs, datés, et renvoient vers l'organisme pour confirmation.
- Les tutoriels chargent les données depuis leur source publique, jamais depuis une copie
  locale, pour rester reproductibles.
- Les erreurs signalées sont corrigées dans le dépôt, avec l'historique visible.

## 5. Respect des lecteurs

- Pas de cookies, pas de traceurs tiers. La mesure d'audience est anonyme et auto-hébergée.
- Les abonnements par e-mail passent par un service de l'éditeur, en double consentement, sans
  compte ni mot de passe, avec désinscription en un clic. Aucune adresse n'est stockée sur le site.
- Pas de formulaire de capture de contacts déguisé en contenu.

## 6. Contact et corrections

Les corrections se proposent par ticket ou pull request sur le dépôt du site. Chaque fiche
formation a un lien direct vers son fichier source.
