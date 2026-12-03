/** Fonctions partagées par les scripts de la rubrique Veille. */
import { readFile } from 'node:fs/promises';
import YAML from 'yaml';

export const ROOT = new URL('..', import.meta.url);
export const SOURCES_PATH = new URL('data/veille-sources.yaml', ROOT);
export const ITEMS_PATH = new URL('data/veille.json', ROOT);
export const ETAT_PATH = new URL('data/veille-etat.json', ROOT);

export async function readSources() {
  const doc = YAML.parse(await readFile(SOURCES_PATH, 'utf8'));
  return (doc.sources ?? []).map((s) => ({ max_items: 10, extrait: true, actif: true, themes: [], ...s }));
}

export async function readJson(url, fallback) {
  try {
    return JSON.parse(await readFile(url, 'utf8'));
  } catch {
    return fallback;
  }
}

/** HTML → texte brut, une ligne, tronqué. */
export function texteBrut(html, max = 220) {
  if (!html) return '';
  let t = String(html)
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/<(script|style)[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/\s+/g, ' ')
    .trim();
  if (t.length > max) t = t.slice(0, max - 1).replace(/\s+\S*$/, '') + '…';
  return t;
}

/** Numéro de semaine ISO et année ISO d'une date. */
export function semaineIso(d) {
  const date = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  const day = date.getUTCDay() || 7;
  date.setUTCDate(date.getUTCDate() + 4 - day);
  const yearStart = new Date(Date.UTC(date.getUTCFullYear(), 0, 1));
  const week = Math.ceil(((date - yearStart) / 86400000 + 1) / 7);
  return { annee: date.getUTCFullYear(), semaine: week };
}
