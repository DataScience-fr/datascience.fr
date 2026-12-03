/**
 * Rendu du glossaire : le markdown du fichier est converti ici plutôt que par le pipeline
 * standard, pour donner à chaque terme une ancre (#rag, #overfitting...) et nourrir les
 * données structurées. Sous-ensemble de markdown pris en charge : titres, paragraphes,
 * gras, liens, commentaires HTML.
 */
export function slugTerme(texte: string): string {
  return texte
    .normalize('NFD').replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/\(.*?\)/g, '')
    .replace(/[’'`]/g, ' ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function esc(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

/** Gras et liens, rien d'autre. */
export function inline(md: string): string {
  return esc(md)
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');
}

export interface Terme { nom: string; id: string; definition: string }

export interface GlossaireRendu { html: string; termes: Terme[] }

export function rendreGlossaire(body: string): GlossaireRendu {
  const blocs = body.replace(/<!--[\s\S]*?-->/g, '').split(/\n\s*\n/).map((b) => b.trim()).filter(Boolean);
  const termes: Terme[] = [];
  const vus = new Set<string>();
  const html = blocs.map((b) => {
    const titre = b.match(/^(#{2,3})\s+(.+)$/);
    if (titre) return `<h${titre[1].length}>${inline(titre[2])}</h${titre[1].length}>`;
    const terme = b.match(/^\*\*([^*]+)\*\*\.?\s*([\s\S]*)$/);
    if (terme) {
      let id = slugTerme(terme[1]);
      const base = id; let i = 2;
      while (vus.has(id)) id = `${base}-${i++}`;
      vus.add(id);
      const definition = terme[2].replace(/\s+/g, ' ').replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/\*\*/g, '').trim();
      termes.push({ nom: terme[1].replace(/\s*\(.*?\)\s*$/, '').trim(), id, definition });
      return `<p class="terme" id="${id}">${inline(b)} <a class="ancre" href="#${id}" aria-label="Lien vers la définition de ${esc(terme[1])}">#</a></p>`;
    }
    return `<p>${inline(b.replace(/\s*\n\s*/g, ' '))}</p>`;
  }).join('\n');
  return { html, termes };
}
