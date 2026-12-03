/** Export CSV de la tension du recrutement (PERSP_2), Licence Ouverte 2.0. Une ligne par valeur publiée. */
import type { APIRoute } from 'astro';
import { lignesTension, libellesFacteurs, metiers, territoires } from '../../lib/observatoire';

const libMetier = Object.fromEntries(metiers.map((m) => [m.code, m.libelle]));
const libTerr = Object.fromEntries(territoires.map((t) => [`${t.type}:${t.code}`, t.libelle]));
const champ = (s: string | number | null) => (s === null ? '' : /[",;\n]/.test(String(s)) ? `"${String(s).replace(/"/g, '""')}"` : String(s));

export const GET: APIRoute = () => {
  const entete = ['code_rome', 'metier', 'type_territoire', 'code_territoire', 'territoire', 'facteur', 'libelle_facteur', 'annee', 'niveau', 'score'];
  const corps = lignesTension.map(([m, t, f, a, n, sc]) => {
    const [tt, tc] = t.split(':');
    return [m, libMetier[m], tt, tc, libTerr[t], f, libellesFacteurs[f] ?? '', a, n, sc].map(champ).join(',');
  });
  return new Response([entete.join(','), ...corps].join('\n') + '\n', { headers: { 'Content-Type': 'text/csv; charset=utf-8' } });
};
