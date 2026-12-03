#!/usr/bin/env node
/**
 * Génère data/linkedin-queue.json : une accroche prête à poster par contenu publié,
 * à partir du frontmatter des collections. Le champ `linkedin` du frontmatter est utilisé
 * s'il existe, sinon l'accroche est dérivée du titre et de la description.
 *
 * Les contenus déjà postés sont listés dans data/linkedin-posted.txt (un identifiant par ligne).
 */
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const ROOT = new URL('..', import.meta.url).pathname;
const SITE = 'https://datascience.fr';
const COLLECTIONS = ['articles', 'tutoriels', 'datasets'];

function frontmatter(text) {
  const m = text.match(/^---\n([\s\S]*?)\n---/);
  if (!m) return {};
  const data = {};
  for (const line of m[1].split('\n')) {
    const kv = line.match(/^([a-zA-Z_]+):\s*(.*)$/);
    if (!kv) continue;
    let v = kv[2].trim();
    if (/^".*"$/.test(v)) v = JSON.parse(v);
    data[kv[1]] = v;
  }
  return data;
}

let posted = new Set();
try {
  posted = new Set((await readFile(join(ROOT, 'data/linkedin-posted.txt'), 'utf8')).split('\n').map((s) => s.trim()).filter(Boolean));
} catch {}

const queue = [];
for (const c of COLLECTIONS) {
  const dir = join(ROOT, 'src/content', c);
  for (const f of await readdir(dir)) {
    if (!f.endsWith('.md')) continue;
    const id = f.replace(/\.md$/, '');
    const key = `${c}/${id}`;
    if (posted.has(key)) continue;
    const fm = frontmatter(await readFile(join(dir, f), 'utf8'));
    if (fm.draft === 'true') continue;
    const url = `${SITE}/${c}/${id}`;
    const texte = fm.linkedin ?? `${fm.title}\n\n${fm.description}\n\n${url}`;
    queue.push({ id: key, url, date: fm.pubDate, texte });
  }
}
queue.sort((a, b) => String(b.date).localeCompare(String(a.date)));
await writeFile(join(ROOT, 'data/linkedin-queue.json'), JSON.stringify(queue, null, 2) + '\n');
console.log(`${queue.length} accroche(s) en attente dans data/linkedin-queue.json`);
