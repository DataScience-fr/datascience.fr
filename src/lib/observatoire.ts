/** Accès aux données de l'observatoire (data/observatoire/marche-travail.json). */
import brut from '../../data/observatoire/marche-travail.json';

interface Metier { code: string; libelle: string; famille: string; famille_libelle: string }
interface Territoire { type: string; code: string; libelle: string }
type Ligne = [string, string, string, string, string, number | null];

const d = brut as unknown as {
  source: string; licence: string; mise_a_jour_source: string; genere_le: string;
  periodes: string[]; metiers: Metier[]; territoires: Territoire[];
  nomenclatures: Record<string, string>; colonnes: string[]; lignes: Ligne[];
};

export const metiers = d.metiers;
export const territoires = d.territoires;
export const source = d.source;
export const miseAJourSource = new Date(d.mise_a_jour_source);
export const lignes = d.lignes;
export const nomenclatures = d.nomenclatures;

const index = new Map<string, number | null>();
const periodesPar: Record<string, Set<string>> = {};
for (const [m, t, i, n, p, v] of d.lignes) {
  index.set(`${m}|${t}|${i}|${n}|${p}`, v);
  (periodesPar[i] ??= new Set()).add(p);
}

/** Périodes disponibles pour un indicateur, triées. */
export function periodes(indicateur: string): string[] {
  return [...(periodesPar[indicateur] ?? [])].sort();
}
export const derniere = (indicateur: string) => periodes(indicateur).at(-1)!;

/** Valeur, ou undefined si absente (non publiée ou secret statistique). */
export function valeur(metier: string, territoire: string, indicateur: string, nomenclature: string, periode: string) {
  const v = index.get(`${metier}|${territoire}|${indicateur}|${nomenclature}|${periode}`);
  return v === null ? undefined : v;
}

/** Somme sur une liste de métiers ; null si aucune valeur. */
export function somme(codes: string[], territoire: string, indicateur: string, nomenclature: string, periode: string): number | null {
  let total = 0, vu = false;
  for (const c of codes) {
    const v = valeur(c, territoire, indicateur, nomenclature, periode);
    if (v !== undefined) { total += v; vu = true; }
  }
  return vu ? total : null;
}

/** Même trimestre un an plus tôt : 2026T2 → 2025T2. */
export function anPrecedent(periode: string): string {
  const [a, t] = periode.split('T');
  return `${Number(a) - 1}T${t}`;
}

export function libellePeriode(periode: string): string {
  const [a, t] = periode.split('T');
  return `${t === '1' ? '1er' : `${t}e`} trimestre ${a}`;
}
export const courtPeriode = (p: string) => p.replace('T', ' T');

export const nf = (n: number | null | undefined) => (n === null || n === undefined ? 'n.d.' : n.toLocaleString('fr-FR'));
/** Évolution en %, seulement si la base est assez grande pour qu'un pourcentage ait un sens. */
export const BASE_MINIMALE = 200;
export function evolution(apres: number | null, avant: number | null): string {
  if (!apres || !avant) return 'n.d.';
  if (avant < BASE_MINIMALE) return 'n.s.';
  const e = (apres / avant - 1) * 100;
  return `${e > 0 ? '+' : ''}${e.toFixed(0)} %`;
}

/** Noms officiels des régions par code INSEE (l'API les publie en majuscules, sans accents). */
const REGIONS: Record<string, string> = {
  '01': 'Guadeloupe', '02': 'Martinique', '03': 'Guyane', '04': 'La Réunion', '06': 'Mayotte',
  '11': 'Île-de-France', '24': 'Centre-Val de Loire', '27': 'Bourgogne-Franche-Comté',
  '28': 'Normandie', '32': 'Hauts-de-France', '44': 'Grand Est', '52': 'Pays de la Loire',
  '53': 'Bretagne', '75': 'Nouvelle-Aquitaine', '76': 'Occitanie', '84': 'Auvergne-Rhône-Alpes',
  '93': 'Provence-Alpes-Côte d’Azur', '94': 'Corse',
};
export function libelleTerritoire(t: Territoire): string {
  if (t.type === 'NAT') return 'France';
  return (t.type === 'REG' && REGIONS[t.code]) || t.libelle;
}

/* ------------------------------------------------------------------------------------------ */
/* Tension (data/observatoire/tension.json) : indicateur PERSP_2 de France Travail, annuel.     */

import tensionBrut from '../../data/observatoire/tension.json';

type LigneTension = [string, string, string, string, number, number | null];
const dt = tensionBrut as unknown as {
  source: string; mise_a_jour_source: string; annees: string[];
  facteurs: Record<string, string>; lignes: LigneTension[];
};
const indexTension = new Map<string, number>();
for (const [m, t, f, a, n] of dt.lignes) indexTension.set(`${m}|${t}|${f}|${a}`, n);

export const lignesTension = dt.lignes;
export const libellesFacteurs = dt.facteurs;
export const anneesTension = dt.annees;
export const anneeTension = dt.annees.at(-1)!;
export const PRINCIPAL = 'PERSPECTIVE';
/** Les sept facteurs, dans l'ordre de lecture retenu (marché, emploi, conditions, territoire). */
export const FACTEURS: [string, string][] = [
  ['INT_EMB', 'Intensité d’embauche'],
  ['MAIN_OEUVRE', 'Manque de main-d’œuvre disponible'],
  ['SPECIF_FORM_EMPL', 'Lien entre formation et métier'],
  ['ATTR_SALARIALE', 'Attractivité salariale'],
  ['COND_TRAVAIL', 'Conditions de travail'],
  ['DUR_EMPL', 'Durabilité de l’emploi'],
  ['MISMATCH_GEO', 'Inadéquation géographique'],
];
export const NIVEAUX = ['', 'très faible', 'faible', 'moyenne', 'forte', 'très forte'];
/** Rampe ordinale validée sur le fond sombre du site : niveau 1 (sombre) à 5 (clair). */
export const COULEURS_NIVEAU = ['', '#1c5cab', '#2a78d6', '#5598e7', '#86b6ef', '#cde2fb'];

/** Niveau de 1 à 5, ou undefined si France Travail ne le publie pas. */
export function tension(metier: string, territoire: string, facteur = PRINCIPAL, annee = anneeTension) {
  return indexTension.get(`${metier}|${territoire}|${facteur}|${annee}`);
}

/* ------------------------------------------------------------------------------------------ */
/* Pages par métier.                                                                          */

export function slugMetier(m: { libelle: string }): string {
  return m.libelle.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
    .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

/**
 * Métiers du comparateur de formations (champ `metiers` des fiches) qui mènent à chaque code
 * ROME. Choix éditorial : un code sans correspondance claire reste vide plutôt que forcé.
 */
export const COMPARATEUR: Record<string, string[]> = {
  M1405: ['data-scientist', 'ml-engineer'],
  M1889: ['ai-engineer', 'ml-engineer'],
  M1414: ['data-scientist'],
  K2403: [],
  M1811: ['data-engineer'],
  M1868: ['data-architect'],
  M1894: [],
  M1419: ['data-analyst'],
  M1851: ['data-analyst'],
  M1872: ['data-analyst'],
  M1824: ['data-analyst'],
  M1423: [],
};
