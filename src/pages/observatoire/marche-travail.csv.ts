/** Export CSV de l'observatoire, Licence Ouverte 2.0. Une ligne par valeur publiée. */
import type { APIRoute } from 'astro';
import { lignes, metiers, territoires, nomenclatures } from '../../lib/observatoire';

const libMetier = Object.fromEntries(metiers.map((m) => [m.code, m.libelle]));
const libTerr = Object.fromEntries(territoires.map((t) => [`${t.type}:${t.code}`, t.libelle]));
const champ = (s: string | number | null) => (s === null ? '' : /[",;\n]/.test(String(s)) ? `"${String(s).replace(/"/g, '""')}"` : String(s));

export const GET: APIRoute = () => {
  const entete = ['code_rome', 'metier', 'type_territoire', 'code_territoire', 'territoire', 'indicateur', 'nomenclature', 'libelle_nomenclature', 'periode', 'valeur'];
  const corps = lignes.map(([m, t, i, n, p, v]) => {
    const [tt, tc] = t.split(':');
    return [m, libMetier[m], tt, tc, libTerr[t], i, n, nomenclatures[`${i}:${n}`] ?? '', p, v].map(champ).join(',');
  });
  return new Response([entete.join(','), ...corps].join('\n') + '\n', { headers: { 'Content-Type': 'text/csv; charset=utf-8' } });
};
