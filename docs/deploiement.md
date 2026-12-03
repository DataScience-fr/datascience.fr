# Déploiement et configuration

## Vue d'ensemble

```mermaid
flowchart LR
    PR[Pull request] -->|CI : check + build| MERGE[Merge sur main]
    MERGE --> BUILD[GitHub Actions : npm run build]
    BUILD -->|FTPS, incrémental| O2[o2switch, dossier du site]
    BUILD -->|purge| CF[Cloudflare]
    BUILD -->|ping WebSub| HUB[Hub WebSub]
    CF --> VISITEUR[Visiteurs]
    O2 --> CF
    HUB --> FN[Feednotice]
    FN -->|e-mails| ABONNES[Abonnés]
    CRON[Cron hebdomadaire] -->|scripts/refresh-data.mjs| DATA[data/*.json commités] --> MERGE
    VEILLE[Cron quotidien] -->|scripts/refresh-veille.mjs| DATA
    OBS[Cron hebdomadaire] -->|scripts/refresh-observatoire.mjs| DATA
```

## Secrets et variables GitHub

Dans le dépôt : Settings → Secrets and variables → Actions.

| Nom | Type | Rôle |
|---|---|---|
| `FTP_SERVER` | secret | hôte FTP du compte cPanel (par exemple `ftp.example.o2switch.net`) |
| `FTP_USERNAME`, `FTP_PASSWORD` | secret | compte FTP dédié, **limité au dossier du site** |
| `FTP_SERVER_DIR` | variable | dossier cible relatif au compte, `/` si le compte pointe déjà sur le bon dossier |
| `CLOUDFLARE_ZONE_ID` | secret | identifiant de la zone datascience.fr |
| `CLOUDFLARE_API_TOKEN` | secret | jeton limité à la permission « Zone → Cache Purge » sur cette seule zone |
| `PUBLIC_UMAMI_SRC` | variable | URL du script Umami, par exemple `https://umami.example.org/script.js` |
| `PUBLIC_UMAMI_WEBSITE_ID` | variable | identifiant du site dans Umami |
| `PUBLIC_FEEDNOTICE_URL` | variable | adresse de l'instance Feednotice, sans barre oblique finale |
| `PUBLIC_WEBSUB_HUB` | variable | hub WebSub annoncé dans les flux, facultatif |
| `FRANCE_TRAVAIL_CLIENT_ID`, `FRANCE_TRAVAIL_CLIENT_SECRET` | secret | application francetravail.io de l'observatoire (API Marché du travail ; Offres d'emploi v2 en accès restreint, demandée) |

Sans les secrets Cloudflare, l'étape de purge est sautée. Sans `PUBLIC_WEBSUB_HUB`, le ping est
sauté et Feednotice lit les flux à son rythme (15 à 60 minutes).

## Côté o2switch (cPanel)

1. Créer un compte FTP dont le répertoire racine est le dossier du site (le `public_html` du
   domaine ou son sous-dossier). C'est le seul périmètre que la chaîne de build peut atteindre.
2. Le fichier `.htaccess` est généré depuis `public/.htaccess` : URL sans extension, cache,
   compression, page 404. Ne pas le modifier sur le serveur, il serait écrasé.
3. L'action FTP conserve un fichier `.ftp-deploy-sync-state.json` à la racine du site : il lui
   permet de n'envoyer que les fichiers modifiés. Le supprimer force un envoi complet.

## Côté Cloudflare

- Mode SSL « Full (strict) », comme pour les autres sites chez o2switch.
- Règle de cache conseillée : `/*.xml` et `/.well-known/*` avec un TTL court (10 minutes), le
  reste au comportement par défaut. Les ressources dans `/_astro/` portent une empreinte et
  peuvent être mises en cache un an.
- La purge totale après chaque déploiement est volontaire : le site est petit et les
  déploiements peu fréquents.

## Côté Feednotice

- Adresse de contact et d'expédition du site : `contact@datascience.fr` (transfert ou boîte créée dans
  cPanel). À reprendre dans la configuration de l'instance : `MAIL_FROM`, `REPLY_TO`, `CONTACT_EMAIL`,
  `OPS_EMAIL` selon l'usage, avec SPF et DKIM du domaine couvrant le serveur d'envoi.

- Les flux Atom : `/feed.xml` (tout le site), `/articles/feed.xml`, `/tutoriels/feed.xml`,
  `/formations/feed.xml`, `/datasets/feed.xml`, `/veille/feed.xml` (liens externes, à proposer
  en résumé hebdomadaire : c'est la lettre de veille). Chaque entrée a un identifiant stable (l'URL
  canonique), un lien et un résumé en texte brut.
- Les liens « Recevoir par e-mail » apparaissent dès que `PUBLIC_FEEDNOTICE_URL` est défini.
- Espace éditeur : remplacer le jeton dans `public/.well-known/feednotice.txt` par celui donné
  par l'espace éditeur, puis déployer. Le fichier est servi sans cache.

## Côté Umami

- Créer le site `datascience.fr` dans Umami et reporter l'identifiant dans les variables.
- Événements envoyés par le site : `formation-sortant` (avec `formation` et `partenaire`),
  `dataset-source`, `feednotice-subscribe` (avec `feed`). Ce sont les indicateurs utiles pour
  les partenariats.

## En local

```bash
npm install
cp .env.example .env
npm run dev
```

`npm run check` vérifie les types et les schémas, `npm run build` génère `dist/`.
