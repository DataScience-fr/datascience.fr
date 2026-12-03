/**
 * Flux Atom de la veille. Chaque entrée pointe vers l'article original chez sa source.
 * Abonné via Feednotice en résumé hebdomadaire, il tient lieu de lettre de veille.
 */
import type { APIRoute } from 'astro';
import { atomFeed } from '../../lib/atom';
import { SITE, WEBSUB_HUB, absolute } from '../../lib/site';
import { items } from '../../lib/veille';
import { feedHeaders } from '../../lib/feeds';

export const GET: APIRoute = async () =>
  new Response(
    atomFeed({
      title: `${SITE.name} · Veille`,
      subtitle: 'Les liens du jour en data et IA, choisis dans des sources suivies.',
      selfUrl: absolute('/veille/feed.xml'),
      siteUrl: absolute('/veille'),
      author: SITE.author,
      hub: WEBSUB_HUB || undefined,
      entries: items.slice(0, 60).map((it) => ({
        url: it.lien,
        title: `${it.titre} (${it.source})`,
        summary: it.extrait || it.titre,
        published: new Date(it.date),
        categories: it.themes,
      })),
    }),
    { headers: feedHeaders },
  );
