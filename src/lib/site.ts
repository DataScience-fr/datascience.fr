/** Constantes du site, partagées par les pages, les flux et les scripts. */

export const SITE = {
  name: 'datascience.fr',
  title: 'datascience.fr · La data science en français, avec les données publiques',
  description:
    'Apprendre et pratiquer la data science avec les données ouvertes françaises : tutoriels, comparateur de formations, catalogue de jeux de données et observatoire des métiers.',
  url: 'https://datascience.fr',
  lang: 'fr',
  author: 'datascience.fr',
} as const;

/** Rubriques du site. L'ordre est celui de la navigation. */
export const SECTIONS = [
  { id: 'articles', label: 'Articles', path: '/articles', description: 'Comprendre les métiers, les méthodes et l’écosystème.' },
  { id: 'tutoriels', label: 'Tutoriels', path: '/tutoriels', description: 'Pratiquer sur de vraies données publiques françaises.' },
  { id: 'formations', label: 'Formations', path: '/formations', description: 'Comparer les formations data en France, sans parti pris.' },
  { id: 'datasets', label: 'Jeux de données', path: '/datasets', description: 'Des données ouvertes choisies pour apprendre.' },
] as const;

export type SectionId = (typeof SECTIONS)[number]['id'];

/** Rubrique alimentée par des flux externes, hors collections de contenu. */
export const VEILLE = { id: 'veille', label: 'Veille', path: '/veille', description: 'Les liens du jour en data et IA, choisis dans des sources suivies.' } as const;

/** Observatoire des métiers, alimenté par l'API Marché du travail de France Travail. */
export const OBSERVATOIRE = { id: 'observatoire', label: 'Observatoire', path: '/observatoire', description: 'Offres, demandeurs et embauches des métiers de la data, chaque trimestre.' } as const;

/** Navigation principale. */
export const NAV = [...SECTIONS, OBSERVATOIRE, VEILLE] as const;

export const FEEDNOTICE_URL = (import.meta.env.PUBLIC_FEEDNOTICE_URL ?? '').replace(/\/$/, '');
export const WEBSUB_HUB = import.meta.env.PUBLIC_WEBSUB_HUB ?? '';
export const UMAMI_SRC = import.meta.env.PUBLIC_UMAMI_SRC ?? '';
export const UMAMI_WEBSITE_ID = import.meta.env.PUBLIC_UMAMI_WEBSITE_ID ?? '';

/** URL absolue à partir d'un chemin du site. */
export function absolute(path: string): string {
  return new URL(path, SITE.url).href;
}

/** Lien d'abonnement par e-mail (Feednotice) pour un flux donné, ou null si non configuré. */
export function feednoticeLink(feedPath: string): string | null {
  if (!FEEDNOTICE_URL) return null;
  return `${FEEDNOTICE_URL}/s?feed=${encodeURIComponent(absolute(feedPath))}&lang=fr`;
}

/** Date au format français long. */
export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('fr-FR', { dateStyle: 'long', timeZone: 'Europe/Paris' }).format(date);
}
