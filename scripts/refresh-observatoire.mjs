#!/usr/bin/env node
/**
 * Observatoire des métiers de la data : collecte trimestrielle via l'API Marché du travail de
 * France Travail. Pour chaque métier de data/observatoire-metiers.yaml, en France et dans chaque
 * région : offres d'emploi (OFF_1), demandeurs d'emploi (DE_1) et embauches (EMB_1).
 *
 * Indicateurs de tension (PERSP_2, annuels) : niveau de 1 à 5 de l'indicateur principal et de ses
 * sept facteurs, par métier, en France et dans chaque région.
 *
 * Écrit data/observatoire/marche-travail.json et data/observatoire/tension.json. Ne conserve que des agrégats publiés par France
 * Travail (aucune offre ni personne). Une valeur masquée par France Travail pour cause de secret
 * statistique est conservée comme null, jamais comme zéro.
 *
 * Secrets : FRANCE_TRAVAIL_CLIENT_ID, FRANCE_TRAVAIL_CLIENT_SECRET.
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import YAML from 'yaml';
import { jeton } from './france-travail.mjs';

const ROOT = new URL('..', import.meta.url);
const SORTIE = new URL('data/observatoire/marche-travail.json', ROOT);
const SORTIE_TENSION = new URL('data/observatoire/tension.json', ROOT);
const API = 'https://api.francetravail.io/partenaire/stats-offres-demandes-emploi/v1';
const UA = 'datascience.fr-observatoire (+https://datascience.fr/observatoire)';
const PAUSE_MS = 150; // l'API autorise 10 appels par seconde

// Indicateur → [chemin, nomenclature demandée, nomenclatures conservées]
const INDICATEURS = {
  offres: ['stat-offres', 'ORIGINEOFF', ['TOFF', 'TOFF-CUMUL12MOIS', 'PE', 'PE-CUMUL12MOIS']],
  demandeurs: ['stat-demandeurs', 'CATCAND', ['A', 'ABC']],
  embauches: ['stat-embauches', 'CATCANDxDUREEEMP', ['TOUT-TOUTE', 'TOUT-SUP1M']],
};

const { metiers, familles } = YAML.parse(await readFile(new URL('data/observatoire-metiers.yaml', ROOT), 'utf8'));
const { token } = await jeton('api_stats-offres-demandes-emploiv1 offresetdemandesemploi');
const pause = (ms) => new Promise((r) => setTimeout(r, ms));

async function appel(methode, chemin, corps, essais = 4) {
  for (let i = 0; ; i++) {
    const res = await fetch(`${API}${chemin}`, {
      method: methode,
      headers: { Authorization: `Bearer ${token}`, Accept: 'application/json', 'User-Agent': UA, ...(corps ? { 'Content-Type': 'application/json' } : {}) },
      body: corps ? JSON.stringify(corps) : undefined,
    });
    if ((res.status === 429 || res.status >= 500) && i < essais) { await pause(1000 * (i + 1)); continue; }
    const texte = await res.text();
    let json = null; try { json = JSON.parse(texte); } catch {}
    return { status: res.status, json };
  }
}

// Territoires : France et régions.
const ter = await appel('GET', '/referentiel/territoires');
const regions = (ter.json?.territoires ?? []).filter((t) => t.codeTypeTerritoire === 'REG')
  .map((t) => ({ type: 'REG', code: t.codeTerritoire, libelle: t.libelleTerritoire }));
const territoires = [{ type: 'NAT', code: 'FR', libelle: 'France' }, ...regions];
console.log(`${metiers.length} métiers × ${territoires.length} territoires × ${Object.keys(INDICATEURS).length} indicateurs`);

const valeurs = [];
const libellesNomenclature = {};
let appels = 0, absents = 0, erreurs = 0, datMaj = null;
for (const m of metiers) {
  for (const t of territoires) {
    for (const [indicateur, [chemin, nomenclature, gardees]] of Object.entries(INDICATEURS)) {
      const r = await appel('POST', `/indicateur/${chemin}`, {
        codeTypeTerritoire: t.type, codeTerritoire: t.code,
        codeTypeActivite: 'ROME', codeActivite: m.code,
        codeTypePeriode: 'TRIMESTRE', codeTypeNomenclature: nomenclature,
      });
      appels++;
      await pause(PAUSE_MS);
      if (r.status === 404 || r.status === 204) { absents++; continue; }
      if (r.status !== 200) { erreurs++; console.log(`  ! ${m.code} ${t.code} ${indicateur} → HTTP ${r.status}`); continue; }
      if (r.json?.datMaj && (!datMaj || r.json.datMaj > datMaj)) datMaj = r.json.datMaj;
      for (const v of r.json?.listeValeursParPeriode ?? []) {
        if (!gardees.includes(v.codeNomenclature)) continue;
        libellesNomenclature[`${indicateur}:${v.codeNomenclature}`] = v.libNomenclature;
        const masque = v.valeurPrincipaleNombre === undefined || v.valeurPrincipaleNombre === null;
        valeurs.push({
          metier: m.code, territoire: `${t.type}:${t.code}`, indicateur,
          nomenclature: v.codeNomenclature, periode: v.codePeriode,
          valeur: masque ? null : v.valeurPrincipaleNombre,
        });
      }
    }
  }
  console.log(`  ✓ ${m.code} ${m.libelle}`);
}

valeurs.sort((a, b) => `${a.metier}${a.territoire}${a.indicateur}${a.nomenclature}${a.periode}`.localeCompare(`${b.metier}${b.territoire}${b.indicateur}${b.nomenclature}${b.periode}`));
const periodes = [...new Set(valeurs.map((v) => v.periode))].sort();
const COLONNES = ['metier', 'territoire', 'indicateur', 'nomenclature', 'periode', 'valeur'];
const sortie = {
  source: 'France Travail, API Marché du travail (indicateurs OFF_1, DE_1, EMB_1)',
  licence: 'Licence Ouverte 2.0',
  mise_a_jour_source: datMaj,
  genere_le: new Date().toISOString(),
  periodes,
  metiers: metiers.map((m) => ({ ...m, famille_libelle: familles[m.famille] })),
  territoires,
  nomenclatures: libellesNomenclature,
  colonnes: COLONNES,
};
// Format compact, une ligne de données par ligne de fichier : léger, et des différences lisibles
// dans Git d'un trimestre à l'autre.
const entete = JSON.stringify(sortie, null, 1).replace(/\n}$/, '');
const lignes = valeurs.map((v) => JSON.stringify(COLONNES.map((c) => v[c])));
await mkdir(new URL('data/observatoire/', ROOT), { recursive: true });
await writeFile(SORTIE, `${entete},\n "lignes": [\n${lignes.join(',\n')}\n ]\n}\n`);
console.log(`${appels} appels, ${absents} sans donnée, ${erreurs} erreur(s) ; ${valeurs.length} valeurs ; périodes ${periodes[0]} à ${periodes.at(-1)}`);

// Tension (PERSP_2) : annuelle, une réponse contient toutes les années et tous les facteurs.
const tension = [];
const facteurs = {};
let appelsT = 0, erreursT = 0, datMajT = null;
for (const m of metiers) {
  for (const t of territoires) {
    const r = await appel('POST', '/indicateur/stat-perspective-employeur', {
      codeTypeTerritoire: t.type, codeTerritoire: t.code,
      codeTypeActivite: 'ROME', codeActivite: m.code,
      codeTypePeriode: 'ANNEE', codeTypeNomenclature: 'TYPE_TENSION',
    });
    appelsT++;
    await pause(PAUSE_MS);
    if (r.status === 404 || r.status === 204) continue;
    if (r.status !== 200) { erreursT++; console.log(`  ! tension ${m.code} ${t.code} → HTTP ${r.status}`); continue; }
    if (r.json?.datMaj && (!datMajT || r.json.datMaj > datMajT)) datMajT = r.json.datMaj;
    for (const v of r.json?.listeValeursParPeriode ?? []) {
      if (v.valeurPrincipaleNombre === undefined || v.valeurPrincipaleNombre === null) continue;
      facteurs[v.codeNomenclature] = v.libNomenclature;
      tension.push([m.code, `${t.type}:${t.code}`, v.codeNomenclature, v.codePeriode, v.valeurPrincipaleNombre, v.valeurPrincipaleDecimale ?? null]);
    }
  }
}
tension.sort((a, b) => a.slice(0, 4).join('|').localeCompare(b.slice(0, 4).join('|')));
const enteteT = JSON.stringify({
  source: 'France Travail, API Marché du travail (indicateur PERSP_2, tension)',
  licence: 'Licence Ouverte 2.0',
  mise_a_jour_source: datMajT,
  genere_le: new Date().toISOString(),
  annees: [...new Set(tension.map((l) => l[3]))].sort(),
  facteurs,
  colonnes: ['metier', 'territoire', 'facteur', 'annee', 'niveau', 'score'],
}, null, 1).replace(/\n}$/, '');
await writeFile(SORTIE_TENSION, `${enteteT},\n "lignes": [\n${tension.map((l) => JSON.stringify(l)).join(',\n')}\n ]\n}\n`);
console.log(`Tension : ${appelsT} appels, ${erreursT} erreur(s) ; ${tension.length} valeurs`);

if (erreurs > appels / 10 || erreursT > appelsT / 10) { console.log('Trop d’erreurs : échec.'); process.exit(1); }
