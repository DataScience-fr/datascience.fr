/** Libellés et utilitaires du comparateur de formations. */
export const TYPES: Record<string, string> = {
  bootcamp: 'Bootcamp',
  master: 'Master',
  ingenieur: 'Diplôme d’ingénieur',
  'mastere-specialise': 'Mastère spécialisé',
  licence: 'Licence',
  mooc: 'MOOC',
  certification: 'Certification',
  'formation-continue': 'Formation continue',
  alternance: 'Alternance',
};
export const MODALITES: Record<string, string> = {
  presentiel: 'Présentiel',
  distanciel: 'À distance',
  hybride: 'Hybride',
};
export const METIERS: Record<string, string> = {
  'data-analyst': 'Data analyst',
  'data-scientist': 'Data scientist',
  'data-engineer': 'Data engineer',
  'ml-engineer': 'ML engineer',
  'ai-engineer': 'AI engineer',
  'data-architect': 'Data architect',
  autre: 'Autre',
};
export interface Prix {
  prix_eur?: number;
  prix_mention?: 'ttc' | 'ht' | 'exonere';
  tva_pct?: number;
}

const euros = (n: number) =>
  new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(n);

/**
 * Montants HT et TTC connus. Un montant n'est calculé que si l'organisme publie la mention et,
 * pour passer de l'un à l'autre, le taux de TVA : aucun taux n'est supposé.
 */
export function montants(p: Prix): { ht?: number; ttc?: number } {
  const { prix_eur: eur, prix_mention: mention, tva_pct: tva } = p;
  if (eur === undefined) return {};
  if (eur === 0 || mention === 'exonere') return { ht: eur, ttc: eur };
  if (mention === 'ttc') return { ttc: eur, ht: tva === undefined ? undefined : Math.round(eur / (1 + tva / 100)) };
  if (mention === 'ht') return { ht: eur, ttc: tva === undefined ? undefined : Math.round(eur * (1 + tva / 100)) };
  return {};
}

/** Prix lisible, avec HT et TTC quand les deux sont connus. */
export function prix(p: Prix): string {
  const eur = p.prix_eur;
  if (eur === undefined) return 'non communiqué';
  if (eur === 0) return 'gratuit';
  const { ht, ttc } = montants(p);
  if (p.prix_mention === 'exonere') return `${euros(eur)} (exonéré de TVA, HT = TTC)`;
  if (ht !== undefined && ttc !== undefined) return `${euros(ttc)} TTC (${euros(ht)} HT)`;
  if (p.prix_mention === 'ttc') return `${euros(eur)} TTC`;
  if (p.prix_mention === 'ht') return `${euros(eur)} HT`;
  return `${euros(eur)} (HT ou TTC non précisé)`;
}
