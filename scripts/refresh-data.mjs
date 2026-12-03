#!/usr/bin/env node
/**
 * Rafraîchit les données externes stockées dans data/.
 * Lancé chaque semaine par .github/workflows/refresh-data.yml, puis les changements
 * sont commités, ce qui déclenche un nouveau build.
 *
 * Pour l'instant : un indicateur simple et sans clé, le nombre de jeux de données
 * sur data.gouv.fr qui mentionnent « data science ». Les sources suivantes
 * (offres d'emploi France Travail, qui demande un identifiant d'application)
 * viendront s'ajouter ici, chacune dans sa fonction.
 */
import { mkdir, writeFile } from 'node:fs/promises';

const OUT_DIR = new URL('../data/', import.meta.url);
const UA = 'datascience.fr-refresh (https://datascience.fr)';

async function getJson(url) {
  const res = await fetch(url, { headers: { 'User-Agent': UA, Accept: 'application/json' } });
  if (!res.ok) throw new Error(`${url} → HTTP ${res.status}`);
  return res.json();
}

async function datagouvDatascience() {
  const q = encodeURIComponent('data science');
  const page = await getJson(`https://www.data.gouv.fr/api/2/datasets/search/?q=${q}&page_size=20`);
  return {
    source: "https://www.data.gouv.fr/api/2/datasets/search/",
    requete: 'data science',
    total: page.total,
    derniers: page.data.map((d) => ({
      id: d.id,
      titre: d.title,
      organisation: d.organization?.name ?? null,
      page: d.page,
      cree_le: d.created_at,
    })),
  };
}

const releve = { genere_le: new Date().toISOString(), datagouv_datascience: await datagouvDatascience() };
await mkdir(OUT_DIR, { recursive: true });
await writeFile(new URL('indicateurs.json', OUT_DIR), JSON.stringify(releve, null, 2) + '\n');
console.log(`data/indicateurs.json écrit : ${releve.datagouv_datascience.total} jeux de données data.gouv.fr`);
