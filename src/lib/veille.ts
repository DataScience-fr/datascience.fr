/** Accès typé aux données de la rubrique Veille (data/veille.json, data/veille-sources.yaml). */
import veilleJson from '../../data/veille.json';
import { parse } from 'yaml';
import sourcesYaml from '../../data/veille-sources.yaml?raw';

export interface VeilleItem {
  titre: string;
  lien: string;
  date: string;
  extrait: string;
  source_id: string;
  source: string;
  themes: string[];
  langue: string;
  vu_le: string;
}
export interface VeilleSource {
  id: string;
  nom: string;
  url: string;
  site?: string;
  themes: string[];
  langue?: string;
  actif?: boolean;
}

export const THEMES: Record<string, string> = {
  'open-data': 'Données ouvertes',
  outils: 'Outils',
  ia: 'Intelligence artificielle',
  reglementation: 'Réglementation',
  metiers: 'Métiers',
  recherche: 'Recherche',
  actualite: 'Actualité',
};

export const items: VeilleItem[] = (veilleJson as { items: VeilleItem[] }).items;
export const genereLe = new Date((veilleJson as { genere_le: string }).genere_le);

export const sources: VeilleSource[] = (parse(sourcesYaml).sources as VeilleSource[]).filter((s) => s.actif !== false);

/** Clé de regroupement par jour (Europe/Paris). */
export function jourDe(iso: string): string {
  return new Intl.DateTimeFormat('fr-CA', { timeZone: 'Europe/Paris', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date(iso));
}
export function jourLisible(cle: string): string {
  const [y, m, d] = cle.split('-').map(Number);
  return new Intl.DateTimeFormat('fr-FR', { dateStyle: 'full' }).format(new Date(Date.UTC(y, m - 1, d, 12)));
}
