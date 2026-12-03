#!/usr/bin/env node
/**
 * Rafraîchit la rubrique Veille : lit les flux listés dans data/veille-sources.yaml,
 * retient les items récents, les fusionne avec data/veille.json, et tient data/veille-etat.json
 * (dernier succès, erreurs consécutives) pour repérer les flux morts.
 *
 * Lancé chaque jour par .github/workflows/refresh-veille.yml.
 */
import { writeFile } from 'node:fs/promises';
import { XMLParser } from 'fast-xml-parser';
import { readSources, readJson, texteBrut, ITEMS_PATH, ETAT_PATH } from './veille-lib.mjs';

const UA = 'datascience.fr-veille/1.0 (+https://datascience.fr/veille)';
const MAX_AGE_DAYS = 90;
const MAX_ITEMS = 600;
const ERREURS_AVANT_ALERTE = 7;

const parser = new XMLParser({ ignoreAttributes: false, attributeNamePrefix: '@_', trimValues: true });

function textOf(v) {
  if (v == null) return '';
  if (typeof v === 'string' || typeof v === 'number') return String(v);
  if (Array.isArray(v)) return textOf(v[0]);
  if (typeof v === 'object') return textOf(v['#text'] ?? v['@_href'] ?? '');
  return '';
}

function linkOf(v) {
  if (v == null) return '';
  if (typeof v === 'string') return v.trim();
  if (Array.isArray(v)) {
    const alt = v.find((l) => typeof l === 'object' && (!l['@_rel'] || l['@_rel'] === 'alternate'));
    return linkOf(alt ?? v[0]);
  }
  if (typeof v === 'object') return String(v['@_href'] ?? v['#text'] ?? '').trim();
  return '';
}

function dateOf(e) {
  const raw = textOf(e.pubDate ?? e.published ?? e.updated ?? e['dc:date'] ?? e.date);
  const d = raw ? new Date(raw) : null;
  return d && !Number.isNaN(d.getTime()) ? d : null;
}

/** Normalise RSS 2.0, Atom et RSS 1.0 en une liste d'entrées { titre, lien, date, extrait }. */
function entriesOf(xml) {
  const doc = parser.parse(xml);
  let list = [];
  if (doc.rss?.channel) list = [].concat(doc.rss.channel.item ?? []);
  else if (doc.feed) list = [].concat(doc.feed.entry ?? []);
  else if (doc['rdf:RDF']) list = [].concat(doc['rdf:RDF'].item ?? []);
  return list.map((e) => ({
    titre: texteBrut(textOf(e.title), 200),
    lien: linkOf(e.link) || textOf(e.guid) || textOf(e.id),
    date: dateOf(e),
    extrait: texteBrut(textOf(e.summary ?? e.description ?? e['content:encoded'] ?? e.content), 220),
  }));
}

async function fetchFeed(url) {
  const res = await fetch(url, {
    headers: { 'User-Agent': UA, Accept: 'application/atom+xml, application/rss+xml, application/xml;q=0.9, */*;q=0.8' },
    signal: AbortSignal.timeout(20000),
    redirect: 'follow',
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const text = await res.text();
  if (!/<(rss|feed|rdf:RDF)[\s>]/.test(text.slice(0, 2000))) throw new Error('réponse sans flux RSS ou Atom');
  return text;
}

const sources = await readSources();
const existing = await readJson(ITEMS_PATH, { items: [] });
const etat = await readJson(ETAT_PATH, {});
const now = new Date();
const byLink = new Map(existing.items.map((it) => [it.lien, it]));
let ajoutes = 0;

for (const s of sources) {
  if (!s.actif) continue;
  const st = (etat[s.id] ??= { erreurs_consecutives: 0 });
  try {
    const xml = await fetchFeed(s.url);
    let entries = entriesOf(xml).filter((e) => e.titre && e.lien);
    if (s.mots_cles?.length) {
      // Mot entier, pluriel en « s » accepté : « IA » ne doit pas retenir « via » ni « média ».
      const echappe = (k) => String(k).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const kws = s.mots_cles.map((k) => new RegExp(`(?<![\\p{L}\\p{N}])${echappe(k)}s?(?![\\p{L}\\p{N}])`, 'iu'));
      entries = entries.filter((e) => {
        const t = `${e.titre} ${e.extrait}`;
        return kws.some((k) => k.test(t));
      });
    }
    entries.sort((a, b) => (b.date?.getTime() ?? 0) - (a.date?.getTime() ?? 0));
    for (const e of entries.slice(0, s.max_items)) {
      const date = e.date ?? now;
      if ((now - date) / 86400000 > MAX_AGE_DAYS) continue;
      if (byLink.has(e.lien)) continue;
      byLink.set(e.lien, {
        titre: e.titre,
        lien: e.lien,
        date: date.toISOString(),
        extrait: s.extrait ? e.extrait : '',
        source_id: s.id,
        source: s.nom,
        themes: s.themes,
        langue: s.langue ?? 'fr',
        vu_le: now.toISOString(),
      });
      ajoutes++;
    }
    st.erreurs_consecutives = 0;
    st.dernier_succes = now.toISOString();
    st.dernier_message = `${entries.length} entrées lues`;
    console.log(`✓ ${s.nom} : ${entries.length} entrées`);
  } catch (err) {
    st.erreurs_consecutives += 1;
    st.derniere_erreur = now.toISOString();
    st.dernier_message = String(err.message ?? err);
    const alerte = st.erreurs_consecutives >= ERREURS_AVANT_ALERTE ? ' ⚠ flux probablement mort' : '';
    console.log(`✗ ${s.nom} : ${st.dernier_message} (${st.erreurs_consecutives} échec(s) consécutif(s))${alerte}`);
  }
}

const items = [...byLink.values()]
  .filter((it) => (now - new Date(it.date)) / 86400000 <= MAX_AGE_DAYS)
  .sort((a, b) => b.date.localeCompare(a.date))
  .slice(0, MAX_ITEMS);

await writeFile(ITEMS_PATH, JSON.stringify({ genere_le: now.toISOString(), items }, null, 2) + '\n');
await writeFile(ETAT_PATH, JSON.stringify(etat, null, 2) + '\n');
console.log(`${ajoutes} nouvel(s) item(s), ${items.length} au total dans data/veille.json`);
