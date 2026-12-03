#!/usr/bin/env node
/**
 * Prépare la revue de veille hebdomadaire : un brouillon d'article dans src/content/articles/,
 * qui liste les items des sept derniers jours groupés par thème. Le texte éditorial (les points
 * saillants) est à rédiger, avec ou sans IA, puis à relire avant de passer draft: false.
 *
 * Lancé le lundi par .github/workflows/refresh-veille.yml. Ne réécrit jamais un brouillon existant.
 */
import { writeFile, access } from 'node:fs/promises';
import { readJson, semaineIso, ITEMS_PATH, ROOT } from './veille-lib.mjs';

const THEMES = {
  'open-data': 'Données ouvertes',
  outils: 'Outils',
  ia: 'Intelligence artificielle',
  reglementation: 'Réglementation',
  metiers: 'Métiers',
  recherche: 'Recherche',
  actualite: 'Actualité',
};

const now = new Date();
const { annee, semaine } = semaineIso(now);
const slug = `revue-veille-${annee}-s${String(semaine).padStart(2, '0')}`;
const out = new URL(`src/content/articles/${slug}.md`, ROOT);

try {
  await access(out);
  console.log(`${slug}.md existe déjà, rien à faire.`);
  process.exit(0);
} catch {}

const depuis = new Date(now.getTime() - 7 * 86400000);
const { items = [] } = await readJson(ITEMS_PATH, { items: [] });
const recents = items.filter((it) => new Date(it.date) >= depuis);
if (recents.length === 0) {
  console.log('Aucun item sur sept jours, pas de revue.');
  process.exit(0);
}

const fmt = new Intl.DateTimeFormat('fr-FR', { dateStyle: 'long', timeZone: 'Europe/Paris' });
const parTheme = new Map();
for (const it of recents) {
  const t = it.themes[0] ?? 'actualite';
  if (!parTheme.has(t)) parTheme.set(t, []);
  parTheme.get(t).push(it);
}

const lignes = [];
for (const [theme, liste] of [...parTheme.entries()].sort((a, b) => b[1].length - a[1].length)) {
  lignes.push(`## ${THEMES[theme] ?? theme}`, '');
  for (const it of liste) {
    const extra = it.extrait ? ` ${it.extrait}` : '';
    lignes.push(`- [${it.titre}](${it.lien}), ${it.source}, ${fmt.format(new Date(it.date))}.${extra}`);
  }
  lignes.push('');
}

const titre = `Revue de veille, semaine ${semaine} de ${annee}`;
const md = `---
title: "${titre}"
description: "L’essentiel de la semaine en data et IA : ${recents.length} liens choisis dans nos sources de veille, données ouvertes, outils, réglementation et actualité."
pubDate: ${now.toISOString().slice(0, 10)}
tags: [veille, revue]
draft: true
---

<!-- Brouillon généré par scripts/revue-veille.mjs. À faire avant publication :
     1. rédiger ci-dessous trois à cinq points saillants, en quelques phrases chacun ;
     2. élaguer la liste des liens, garder ce qui mérite d'être lu ;
     3. passer draft: false. -->

## Les points saillants

<!-- à rédiger -->

${lignes.join('\n')}
Tous les liens de la semaine sont dans la [rubrique Veille](/veille). Pour recevoir cette revue par e-mail, abonnez-vous au [flux des articles](/articles/feed.xml).
`;

await writeFile(out, md);
console.log(`Brouillon écrit : src/content/articles/${slug}.md (${recents.length} items)`);
