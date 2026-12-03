/**
 * Export du catalogue des formations en JSON, sous Licence Ouverte.
 * C'est le jeu de données que le site publie et qui peut être référencé sur data.gouv.fr.
 */
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE, absolute } from '../../lib/site';

export const GET: APIRoute = async () => {
  const formations = await getCollection('formations');
  const body = {
    titre: 'Catalogue des formations data en France',
    editeur: SITE.name,
    licence: 'https://www.etalab.gouv.fr/licence-ouverte-open-licence/',
    source: absolute('/formations'),
    genere_le: new Date().toISOString(),
    formations: formations.map((f) => ({ id: f.id, page: absolute(`/formations/${f.id}`), ...f.data })),
  };
  return new Response(JSON.stringify(body, null, 2), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
};
