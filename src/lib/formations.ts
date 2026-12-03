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
export function prix(eur?: number): string {
  if (eur === undefined) return 'non communiqué';
  if (eur === 0) return 'gratuit';
  return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(eur);
}
