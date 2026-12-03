/**
 * Une image de partage par page : /og/index.png, /og/articles.png, /og/articles/<id>.png, etc.
 * Le layout Base référence l'image correspondant à la page dans og:image.
 */
import type { APIRoute, GetStaticPaths } from 'astro';
import { getCollection } from 'astro:content';
import { ogPng, type OgInfo } from '../../lib/og';
import { SITE, SECTIONS, VEILLE } from '../../lib/site';
import { TYPES } from '../../lib/formations';

const NIVEAUX: Record<string, string> = { debutant: 'Débutant', intermediaire: 'Intermédiaire', avance: 'Avancé' };

export const getStaticPaths: GetStaticPaths = async () => {
  const pages: { path: string; info: OgInfo }[] = [
    { path: 'index', info: { title: 'La data science en français, avec les données publiques' } },
    { path: 'a-propos', info: { title: 'À propos et charte éditoriale', rubrique: SITE.name } },
    { path: 'observatoire', info: { title: 'Les métiers de la data, mesurés chaque trimestre', rubrique: 'Observatoire', sousTitre: 'Offres, demandeurs et embauches, d’après France Travail' } },
    { path: VEILLE.id, info: { title: 'Veille data et IA : les liens du jour', rubrique: 'Veille', sousTitre: VEILLE.description } },
    ...SECTIONS.map((s) => ({ path: s.id, info: { title: s.label, rubrique: SITE.name, sousTitre: s.description } })),
  ];
  for (const a of await getCollection('articles', ({ data }) => !data.draft)) {
    pages.push({ path: `articles/${a.id}`, info: { title: a.data.title, rubrique: 'Article' } });
  }
  for (const t of await getCollection('tutoriels', ({ data }) => !data.draft)) {
    pages.push({ path: `tutoriels/${t.id}`, info: { title: t.data.title, rubrique: 'Tutoriel', sousTitre: `Niveau ${NIVEAUX[t.data.niveau]} · ${t.data.langage}` } });
  }
  for (const d of await getCollection('datasets', ({ data }) => !data.draft)) {
    pages.push({ path: `datasets/${d.id}`, info: { title: d.data.title, rubrique: 'Jeu de données', sousTitre: d.data.producteur } });
  }
  for (const f of await getCollection('formations')) {
    pages.push({ path: `formations/${f.id}`, info: { title: f.data.nom, rubrique: `Formation · ${TYPES[f.data.type]}`, sousTitre: f.data.organisme } });
  }
  return pages.map((p) => ({ params: { path: p.path }, props: { info: p.info } }));
};

export const GET: APIRoute = async ({ props }) =>
  new Response(new Uint8Array(await ogPng((props as { info: OgInfo }).info)), {
    headers: { 'Content-Type': 'image/png', 'Cache-Control': 'public, max-age=86400' },
  });
