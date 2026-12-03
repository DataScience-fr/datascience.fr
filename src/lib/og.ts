/**
 * Images de partage (Open Graph), 1200 × 630, générées au build depuis un SVG
 * rasterisé par sharp. Police : DejaVu Sans, présente sur les runners GitHub et
 * sur la plupart des systèmes ; le rendu reste lisible si une autre police est substituée.
 */
import sharp from 'sharp';

export interface OgInfo {
  title: string;
  /** Libellé de rubrique affiché au-dessus du titre, par exemple « Tutoriel ». */
  rubrique?: string;
  /** Ligne secondaire sous le titre, par exemple l'organisme ou le niveau. */
  sousTitre?: string;
}

const W = 1200;
const H = 630;

function esc(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

/** Découpe un titre en lignes selon une largeur approximative en caractères. */
function wrap(text: string, maxChars: number, maxLines: number): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let line = '';
  for (const w of words) {
    const candidate = line ? `${line} ${w}` : w;
    if (candidate.length > maxChars && line) {
      lines.push(line);
      line = w;
    } else {
      line = candidate;
    }
  }
  if (line) lines.push(line);
  if (lines.length > maxLines) {
    const kept = lines.slice(0, maxLines);
    kept[maxLines - 1] = kept[maxLines - 1].replace(/\s+\S*$/, '') + '…';
    return kept;
  }
  return lines;
}

export function ogSvg({ title, rubrique, sousTitre }: OgInfo): string {
  // Taille de police selon la longueur du titre : grand pour un titre court, réduit sinon.
  const size = title.length <= 40 ? 64 : title.length <= 80 ? 54 : 46;
  const maxChars = Math.floor(1060 / (size * 0.58));
  const lines = wrap(title, maxChars, 3);
  const lineHeight = size * 1.18;
  const blockHeight = lines.length * lineHeight;
  const top = (H - blockHeight) / 2 - (sousTitre ? 24 : 0) + (rubrique ? 12 : 0);
  const titleLines = lines
    .map((l, i) => `<text x="70" y="${(top + lineHeight * (i + 0.8)).toFixed(1)}" font-size="${size}" font-weight="700" fill="#e7e9f1">${esc(l)}</text>`)
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" font-family="DejaVu Sans, Liberation Sans, Arial, sans-serif">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#0e0f16"/>
      <stop offset="1" stop-color="#171a2b"/>
    </linearGradient>
    <radialGradient id="glow" cx="0.9" cy="0" r="0.7">
      <stop offset="0" stop-color="#00f0ff" stop-opacity="0.22"/>
      <stop offset="1" stop-color="#00f0ff" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#bg)"/>
  <rect width="${W}" height="${H}" fill="url(#glow)"/>
  <rect x="0" y="0" width="10" height="${H}" fill="#00f0ff"/>
  <text x="70" y="88" font-family="DejaVu Sans Mono, Liberation Mono, monospace" font-size="30" font-weight="700" fill="#e7e9f1">data<tspan fill="#00f0ff">science</tspan>.fr</text>
  ${rubrique ? `<text x="70" y="${(top - 8).toFixed(1)}" font-family="DejaVu Sans Mono, Liberation Mono, monospace" font-size="24" letter-spacing="3" fill="#00f0ff">${esc(rubrique.toUpperCase())}</text>` : ''}
  ${titleLines}
  ${sousTitre ? `<text x="70" y="${(top + blockHeight + 52).toFixed(1)}" font-size="30" fill="#9aa0b4">${esc(wrap(sousTitre, 60, 1)[0])}</text>` : ''}
  <text x="70" y="${H - 50}" font-size="24" fill="#9aa0b4">Apprendre et pratiquer la data science avec les données ouvertes françaises</text>
</svg>`;
}

export async function ogPng(info: OgInfo): Promise<Buffer> {
  return sharp(Buffer.from(ogSvg(info))).png({ compressionLevel: 9 }).toBuffer();
}
