/**
 * Générateur de flux Atom minimal et sans dépendance.
 *
 * Choix guidés par les recommandations de Feednotice (docs/for-publishers.md) :
 * - identifiant stable et unique par entrée (l'URL canonique) ;
 * - un lien par entrée ;
 * - un résumé en texte brut, qui devient le corps de l'e-mail ;
 * - un lien rel="self" et, si configuré, un lien rel="hub" pour WebSub.
 */

export interface AtomEntry {
  /** URL canonique de la page, sert aussi d'identifiant. */
  url: string;
  title: string;
  /** Résumé en texte brut. */
  summary: string;
  published: Date;
  updated?: Date;
  categories?: readonly string[];
}

export interface AtomFeedOptions {
  title: string;
  subtitle?: string;
  /** URL absolue du flux lui-même. */
  selfUrl: string;
  /** URL absolue de la page d'accueil de la rubrique. */
  siteUrl: string;
  author: string;
  entries: AtomEntry[];
  hub?: string;
  lang?: string;
}

function esc(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function atomFeed(opts: AtomFeedOptions): string {
  const entries = [...opts.entries].sort((a, b) => b.published.getTime() - a.published.getTime());
  const updated = entries[0]?.updated ?? entries[0]?.published ?? new Date();
  const lines: string[] = [
    '<?xml version="1.0" encoding="utf-8"?>',
    `<feed xmlns="http://www.w3.org/2005/Atom" xml:lang="${opts.lang ?? 'fr'}">`,
    `  <title>${esc(opts.title)}</title>`,
  ];
  if (opts.subtitle) lines.push(`  <subtitle>${esc(opts.subtitle)}</subtitle>`);
  lines.push(
    `  <id>${esc(opts.selfUrl)}</id>`,
    `  <link rel="self" type="application/atom+xml" href="${esc(opts.selfUrl)}"/>`,
    `  <link rel="alternate" type="text/html" href="${esc(opts.siteUrl)}"/>`,
  );
  if (opts.hub) lines.push(`  <link rel="hub" href="${esc(opts.hub)}"/>`);
  lines.push(
    `  <updated>${updated.toISOString()}</updated>`,
    `  <author><name>${esc(opts.author)}</name></author>`,
  );
  for (const e of entries) {
    lines.push(
      '  <entry>',
      `    <id>${esc(e.url)}</id>`,
      `    <title>${esc(e.title)}</title>`,
      `    <link rel="alternate" type="text/html" href="${esc(e.url)}"/>`,
      `    <published>${e.published.toISOString()}</published>`,
      `    <updated>${(e.updated ?? e.published).toISOString()}</updated>`,
      `    <summary type="text">${esc(e.summary)}</summary>`,
    );
    for (const c of e.categories ?? []) lines.push(`    <category term="${esc(c)}"/>`);
    lines.push('  </entry>');
  }
  lines.push('</feed>', '');
  return lines.join('\n');
}
