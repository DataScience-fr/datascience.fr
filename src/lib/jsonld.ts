/**
 * Données structurées (schema.org, JSON-LD) pour les moteurs de recherche.
 * Chaque fonction renvoie un objet sérialisable, injecté par le layout Base.
 */
import { SITE, absolute } from './site';

export const organisation = {
  '@type': 'Organization',
  '@id': `${SITE.url}/#organisation`,
  name: SITE.name,
  url: SITE.url,
  logo: absolute('/favicon.svg'),
  email: 'contact@datascience.fr',
};

export const siteWeb = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE.url}/#site`,
  name: SITE.name,
  url: SITE.url,
  description: SITE.description,
  inLanguage: 'fr',
  publisher: { '@id': organisation['@id'] },
};

export function filAriane(etapes: { nom: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [{ nom: 'Accueil', path: '/' }, ...etapes].map((e, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: e.nom,
      item: absolute(e.path),
    })),
  };
}

interface ArticleInfo {
  path: string;
  title: string;
  description: string;
  pubDate: Date;
  updatedDate?: Date;
  tags?: readonly string[];
  /** TechArticle pour les tutoriels. */
  type?: 'Article' | 'TechArticle';
  proficiencyLevel?: string;
}

export function article(a: ArticleInfo) {
  return {
    '@context': 'https://schema.org',
    '@type': a.type ?? 'Article',
    headline: a.title,
    description: a.description,
    inLanguage: 'fr',
    datePublished: a.pubDate.toISOString().slice(0, 10),
    dateModified: (a.updatedDate ?? a.pubDate).toISOString().slice(0, 10),
    keywords: a.tags?.join(', ') || undefined,
    proficiencyLevel: a.proficiencyLevel,
    author: { '@id': organisation['@id'] },
    publisher: organisation,
    mainEntityOfPage: absolute(a.path),
    license: 'https://creativecommons.org/licenses/by-sa/4.0/',
  };
}

const MODES: Record<string, string> = { presentiel: 'Onsite', distanciel: 'Online', hybride: 'Blended' };

interface FormationInfo {
  path: string;
  nom: string;
  organisme: string;
  url: string;
  resume: string;
  modalite: string;
  villes: string[];
  duree?: string;
  prix_eur?: number;
  prix_mention?: 'ttc' | 'ht' | 'exonere';
  diplome?: string;
  niveau_entree?: string;
}

/** Fiche formation : schema.org/Course, le type reconnu par les résultats enrichis. */
export function formation(f: FormationInfo) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: f.nom,
    description: f.resume,
    inLanguage: 'fr',
    url: absolute(f.path),
    sameAs: f.url,
    provider: { '@type': 'Organization', name: f.organisme, sameAs: f.url },
    educationalCredentialAwarded: f.diplome,
    coursePrerequisites: f.niveau_entree,
    offers: f.prix_eur !== undefined
      ? {
          '@type': 'Offer',
          price: f.prix_eur,
          priceCurrency: 'EUR',
          category: f.prix_eur === 0 ? 'Free' : 'Paid',
          url: f.url,
          priceSpecification: f.prix_mention
            ? {
                '@type': 'PriceSpecification',
                price: f.prix_eur,
                priceCurrency: 'EUR',
                valueAddedTaxIncluded: f.prix_mention !== 'ht',
              }
            : undefined,
        }
      : undefined,
    hasCourseInstance: {
      '@type': 'CourseInstance',
      courseMode: MODES[f.modalite] ?? f.modalite,
      location: f.villes.length ? f.villes.map((v) => ({ '@type': 'Place', name: v })) : undefined,
      courseSchedule: f.duree ? { '@type': 'Schedule', repeatFrequency: f.duree } : undefined,
    },
  };
}

interface DatasetInfo {
  path: string;
  title: string;
  description: string;
  url: string;
  producteur: string;
  licence: string;
  formats: string[];
  themes: string[];
  pubDate: Date;
  updatedDate?: Date;
}

const LICENCES: Record<string, string> = {
  'Licence Ouverte 2.0': 'https://www.etalab.gouv.fr/licence-ouverte-open-licence/',
  'Licence Ouverte': 'https://www.etalab.gouv.fr/licence-ouverte-open-licence/',
  'ODbL': 'https://opendatacommons.org/licenses/odbl/1-0/',
};
const MIME: Record<string, string> = {
  CSV: 'text/csv', Parquet: 'application/vnd.apache.parquet', JSON: 'application/json',
  GeoJSON: 'application/geo+json', Shapefile: 'application/x-shapefile', XLSX: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  API: 'application/json', GTFS: 'application/zip', XML: 'application/xml',
};

/** Fiche de jeu de données : schema.org/Dataset, lu par Google Dataset Search. */
export function dataset(d: DatasetInfo) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Dataset',
    name: d.title,
    description: d.description,
    url: absolute(d.path),
    sameAs: d.url,
    inLanguage: 'fr',
    keywords: d.themes,
    license: LICENCES[d.licence] ?? d.licence,
    creator: { '@type': 'Organization', name: d.producteur },
    isAccessibleForFree: true,
    distribution: d.formats.map((f) => ({ '@type': 'DataDownload', encodingFormat: MIME[f] ?? f, contentUrl: d.url })),
    dateModified: (d.updatedDate ?? d.pubDate).toISOString().slice(0, 10),
  };
}

/** Le catalogue des formations, jeu de données produit par le site. */
export function catalogueFormations(nb: number) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Dataset',
    name: 'Catalogue des formations data en France',
    description: `${nb} formations en data science, data analyse, ingénierie des données et IA en France, comparées sur des critères publics : type, modalité, durée, prix, financement CPF, certification, métiers visés.`,
    url: absolute('/formations'),
    inLanguage: 'fr',
    license: LICENCES['Licence Ouverte 2.0'],
    creator: organisation,
    isAccessibleForFree: true,
    distribution: [{ '@type': 'DataDownload', encodingFormat: 'application/json', contentUrl: absolute('/formations/formations.json') }],
  };
}

/** Glossaire : schema.org/DefinedTermSet, un DefinedTerm par entrée, avec l'ancre de la définition. */
export function glossaire(path: string, termes: { nom: string; id: string; definition: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'DefinedTermSet',
    name: 'Glossaire de la data science',
    inLanguage: 'fr',
    url: absolute(path),
    hasDefinedTerm: termes.map((t) => ({
      '@type': 'DefinedTerm',
      name: t.nom,
      description: t.definition,
      url: absolute(`${path}#${t.id}`),
      inDefinedTermSet: absolute(path),
    })),
  };
}
