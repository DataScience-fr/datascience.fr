# Consignes pour les agents travaillant sur ce dépôt

Site statique Astro pour datascience.fr : apprendre et pratiquer la data science en français avec
les données publiques françaises (tutoriels sur données ouvertes, comparateur de formations,
observatoire des métiers, veille). Lire `docs/charte-editoriale.md` avant de produire du contenu ;
`docs/contenu.md` donne les schémas. Les documents de stratégie ne sont pas dans ce dépôt.

- Langue du site et des contenus : français. Code et commits : français acceptés.
- Tout nouveau contenu est créé en `draft: true` sauf demande explicite ; la relecture humaine
  décide de la publication.
  Exception : la revue de veille hebdomadaire. Sa pull request la passe en `draft: false` ; la
  relecture de la PR par l'éditeur vaut validation, et la fusion publie.
- Ne jamais inventer un prix, une durée ou un diplôme : laisser le champ vide et le signaler.
  Ne jamais mettre `verifie_le` sans vérification humaine.
- Les tutoriels chargent les données depuis leur URL publique, jamais depuis un fichier local.
- Données personnelles (DVF, répertoire des élus, etc.) : ne jamais publier de ligne individuelle
  (vente avec date, prix, adresse ou identifiant), ni dans le texte ni dans une sortie de notebook.
  Afficher la structure (`dtypes`, noms de colonnes) ou des agrégats. Les conditions de la DGFiP
  interdisent toute réidentification et toute indexation des données DVF.
- Vérifier avec `npm run check` puis `npm run build` avant de pousser.
- Ne pas ajouter de dépendance sans raison : le site est volontairement sans framework CSS ni
  JavaScript côté client, hors le filtrage du comparateur.
