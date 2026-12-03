/** Construction des flux Atom à partir des collections de contenu. */
import { getCollection } from 'astro:content';
import { atomFeed, type AtomEntry } from './atom';
import { SITE, SECTIONS, WEBSUB_HUB, absolute, type SectionId } from './site';

type Publishable = 'articles' | 'tutoriels' | 'datasets';

async function entriesOf(collection: Publishable): Promise<AtomEntry[]> {
  const all = await getCollection(collection, ({ data }: { data: { draft: boolean } }) => !data.draft);
  return all.map((e: any) => ({
    url: absolute(`/${collection}/${e.id}`),
    title: e.data.title,
    summary: e.data.description,
    published: e.data.pubDate,
    updated: e.data.updatedDate,
    categories: e.data.tags,
  }));
}

/** Les formations n'ont pas de date de publication éditoriale : on annonce leur ajout. */
async function formationEntries(): Promise<AtomEntry[]> {
  const all = await getCollection('formations');
  return all.map((e: any) => ({
    url: absolute(`/formations/${e.id}`),
    title: `Nouvelle fiche : ${e.data.nom} (${e.data.organisme})`,
    summary: e.data.resume,
    published: e.data.ajoute_le,
    updated: e.data.verifie_le,
    categories: [e.data.type, ...e.data.metiers],
  }));
}

export async function sectionFeed(section: SectionId): Promise<string> {
  const s = SECTIONS.find((x) => x.id === section)!;
  const entries = section === 'formations' ? await formationEntries() : await entriesOf(section);
  return atomFeed({
    title: `${SITE.name} · ${s.label}`,
    subtitle: s.description,
    selfUrl: absolute(`${s.path}/feed.xml`),
    siteUrl: absolute(s.path),
    author: SITE.author,
    hub: WEBSUB_HUB || undefined,
    entries,
  });
}

export async function siteFeed(): Promise<string> {
  const entries = (
    await Promise.all([entriesOf('articles'), entriesOf('tutoriels'), entriesOf('datasets'), formationEntries()])
  ).flat();
  return atomFeed({
    title: SITE.name,
    subtitle: SITE.description,
    selfUrl: absolute('/feed.xml'),
    siteUrl: SITE.url,
    author: SITE.author,
    hub: WEBSUB_HUB || undefined,
    entries: entries.slice(0, 50),
  });
}

export const feedHeaders = { 'Content-Type': 'application/atom+xml; charset=utf-8' };
