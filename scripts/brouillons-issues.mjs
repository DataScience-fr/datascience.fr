#!/usr/bin/env node
/**
 * Tient à jour une issue GitHub par brouillon à relire (`draft: true` dans src/content/).
 *
 * - Un brouillon sans issue ouverte : création d'une issue étiquetée « relecture », assignée au
 *   relecteur, avec le lien vers le fichier, les points signalés dans ses commentaires HTML et
 *   une liste de contrôle.
 * - Un fichier publié (draft: false) dont l'issue est ouverte : commentaire, puis fermeture.
 * - Un fichier supprimé dont l'issue est ouverte : fermeture comme « non planifié ».
 * - Un fichier repassé en brouillon dont l'issue est fermée : réouverture.
 *
 * L'issue est reliée au fichier par un marqueur invisible dans son corps :
 *   <!-- brouillon:src/content/articles/mon-article.md -->
 *
 * Variables : GITHUB_TOKEN (obligatoire hors simulation), GITHUB_REPOSITORY (owner/repo),
 * RELECTEUR (compte assigné, défaut fafournier). Sans GITHUB_TOKEN, le script affiche ce qu'il
 * ferait sans rien modifier.
 */
import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import YAML from 'yaml';

const ROOT = new URL('..', import.meta.url).pathname;
const CONTENT = join(ROOT, 'src/content');
const COLLECTIONS = { articles: 'Article', tutoriels: 'Tutoriel', datasets: 'Jeu de données' };
const LABEL = 'relecture';
const REPO = process.env.GITHUB_REPOSITORY ?? 'DataScience-fr/datascience.fr';
const TOKEN = process.env.GITHUB_TOKEN ?? '';
const RELECTEUR = process.env.RELECTEUR || 'fafournier';
const SIMULATION = !TOKEN;
const MARQUEUR = /<!-- brouillon:([^ ]+) -->/;

async function gh(method, path, body) {
  const res = await fetch(`https://api.github.com${path}`, {
    method,
    headers: {
      Authorization: `Bearer ${TOKEN}`,
      Accept: 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
      'User-Agent': 'datascience.fr-brouillons',
      ...(body ? { 'Content-Type': 'application/json' } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!res.ok && res.status !== 422) throw new Error(`${method} ${path} → HTTP ${res.status} ${await res.text()}`);
  return res.status === 204 ? null : res.json();
}

/** Lit le frontmatter et les commentaires HTML d'un fichier markdown. */
function analyse(texte) {
  const m = texte.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!m) return null;
  const data = YAML.parse(m[1]) ?? {};
  const commentaires = [...m[2].matchAll(/<!--([\s\S]*?)-->/g)]
    .map((c) => c[1].replace(/\s+/g, ' ').trim())
    .filter((c) => c && !/^à rédiger$/i.test(c));
  return { data, commentaires };
}

async function lireContenus() {
  const contenus = new Map();
  for (const [dossier, nature] of Object.entries(COLLECTIONS)) {
    for (const f of (await readdir(join(CONTENT, dossier))).filter((f) => f.endsWith('.md'))) {
      const chemin = `src/content/${dossier}/${f}`;
      const a = analyse(await readFile(join(ROOT, chemin), 'utf8'));
      if (!a) continue;
      contenus.set(chemin, {
        chemin,
        nature,
        slug: f.replace(/\.md$/, ''),
        dossier,
        titre: a.data.title ?? f,
        description: a.data.description ?? '',
        brouillon: a.data.draft === true,
        commentaires: a.commentaires,
      });
    }
  }
  return contenus;
}

function corps(c) {
  const fichier = `https://github.com/${REPO}/blob/main/${c.chemin}`;
  const edition = `https://github.com/${REPO}/edit/main/${c.chemin}`;
  const lignes = [
    `**${c.nature}** en brouillon : ${c.titre}`,
    '',
    c.description ? `> ${c.description}` : '',
    '',
    `- Fichier : [\`${c.chemin}\`](${fichier}) · [modifier en ligne](${edition})`,
    `- Adresse une fois publié : \`/${c.dossier}/${c.slug}\``,
    '',
  ];
  if (c.commentaires.length) {
    lignes.push('**Points signalés dans le fichier**', '');
    for (const p of c.commentaires) lignes.push(`- ${p}`);
    lignes.push('');
  }
  lignes.push(
    '**Relecture**',
    '',
    '- [ ] Faits, chiffres et liens vérifiés (rien d’inventé, sources citées)',
    '- [ ] Ton et contenu conformes à la charte éditoriale',
    '- [ ] Commentaires de consigne retirés du fichier',
    '- [ ] `draft: false` dans le frontmatter, puis fusion sur `main`',
    '',
    'Cette issue se ferme automatiquement quand le fichier est publié sur `main`.',
    '',
    `<!-- brouillon:${c.chemin} -->`,
  );
  return lignes.filter((l, i, t) => !(l === '' && t[i - 1] === '')).join('\n');
}

async function listerIssues() {
  const issues = [];
  for (let page = 1; ; page++) {
    const lot = await gh('GET', `/repos/${REPO}/issues?labels=${LABEL}&state=all&per_page=100&page=${page}`);
    issues.push(...lot.filter((i) => !i.pull_request));
    if (lot.length < 100) break;
  }
  const parChemin = new Map();
  for (const i of issues) {
    const m = (i.body ?? '').match(MARQUEUR);
    if (!m) continue;
    const deja = parChemin.get(m[1]);
    if (!deja || (deja.state === 'closed' && i.state === 'open')) parChemin.set(m[1], i);
  }
  return parChemin;
}

const contenus = await lireContenus();
const brouillons = [...contenus.values()].filter((c) => c.brouillon);
console.log(`${brouillons.length} brouillon(s) dans src/content/`);

if (SIMULATION) {
  console.log('Simulation (pas de GITHUB_TOKEN) : issues qui seraient tenues à jour :');
  for (const c of brouillons) console.log(`  - [Relecture] ${c.nature} : ${c.titre}${c.commentaires.length ? ` (${c.commentaires.length} point(s) signalé(s))` : ''}`);
  process.exit(0);
}

await gh('POST', `/repos/${REPO}/labels`, { name: LABEL, color: '00b8d4', description: 'Contenu en brouillon à relire avant publication' });
const issues = await listerIssues();
let crees = 0, fermees = 0, rouvertes = 0, maj = 0;

for (const c of brouillons) {
  const titre = `[Relecture] ${c.nature} : ${c.titre}`;
  const issue = issues.get(c.chemin);
  if (!issue) {
    const r = await gh('POST', `/repos/${REPO}/issues`, { title: titre, body: corps(c), labels: [LABEL], assignees: [RELECTEUR] });
    console.log(`+ #${r.number} ${titre}`);
    crees++;
  } else if (issue.state === 'closed') {
    await gh('PATCH', `/repos/${REPO}/issues/${issue.number}`, { state: 'open', title: titre, body: corps(c) });
    await gh('POST', `/repos/${REPO}/issues/${issue.number}/comments`, { body: 'Le fichier est repassé en brouillon : issue rouverte.' });
    console.log(`↺ #${issue.number} ${titre}`);
    rouvertes++;
  } else if (issue.title !== titre || issue.body !== corps(c)) {
    await gh('PATCH', `/repos/${REPO}/issues/${issue.number}`, { title: titre, body: corps(c) });
    console.log(`~ #${issue.number} ${titre}`);
    maj++;
  }
}

for (const [chemin, issue] of issues) {
  if (issue.state !== 'open') continue;
  const c = contenus.get(chemin);
  if (c?.brouillon) continue;
  if (c) {
    await gh('POST', `/repos/${REPO}/issues/${issue.number}/comments`, { body: `Publié : le fichier n’est plus en brouillon. Page : https://datascience.fr/${c.dossier}/${c.slug}` });
    await gh('PATCH', `/repos/${REPO}/issues/${issue.number}`, { state: 'closed', state_reason: 'completed' });
  } else {
    await gh('POST', `/repos/${REPO}/issues/${issue.number}/comments`, { body: 'Le fichier a été supprimé ou renommé : issue fermée.' });
    await gh('PATCH', `/repos/${REPO}/issues/${issue.number}`, { state: 'closed', state_reason: 'not_planned' });
  }
  console.log(`✓ #${issue.number} fermée (${chemin})`);
  fermees++;
}

console.log(`Bilan : ${crees} créée(s), ${maj} mise(s) à jour, ${rouvertes} rouverte(s), ${fermees} fermée(s).`);
