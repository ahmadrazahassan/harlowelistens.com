/**
 * Normalises the official platform logos into transparent, single colour
 * silhouette masks.
 *
 * Every mark on this site is rendered as a CSS mask filled with currentColor.
 * That guarantees three things the design system requires and the brand
 * guidelines of most of these companies permit:
 *
 *   1. No background of any kind. A mask reads alpha only, so a container
 *      square cannot survive it. Libby ships its mark on a burgundy square and
 *      that square is removed here rather than hidden.
 *   2. One colour, inherited. The strip on the home page renders ink-400 and
 *      darkens on hover, tables render ink-900, the dark band renders surface.
 *      None of that is possible with a baked in colour.
 *   3. Identical handling for SVG and PNG sources, so the two press kit PNGs
 *      behave exactly like the five SVGs.
 *
 * Sources are each merchant's own asset, recorded in marks.json. Nothing here
 * is redrawn or approximated. See IMAGE_PROMPTS.md section 8, S-04.
 *
 * Run: npm run marks
 */
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const RAW = process.argv[2] ?? '/tmp/logos/raw';
const OUT = path.join(process.cwd(), 'public', 'brand', 'platforms');

/** Elements that exist only to paint a background behind the mark. */
function stripBackgrounds(svg) {
  let out = svg;

  // Libby paints its burgundy field with <use href="#path-1">.
  out = out.replace(/<use\b[^>]*\/>/gi, '').replace(/<use\b[^>]*>[\s\S]*?<\/use>/gi, '');

  // A full bleed rect starting at the origin is a background, never a glyph.
  out = out.replace(/<rect\b[^>]*\/>/gi, (m) => {
    const x = /\bx="0"|\bx='0'/.test(m) || !/\bx=/.test(m);
    const y = /\by="0"|\by='0'/.test(m) || !/\by=/.test(m);
    return x && y && /width=/.test(m) && /height=/.test(m) ? '' : m;
  });

  // Metadata and editor cruft.
  out = out
    .replace(/<\?xml[^>]*\?>/gi, '')
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<title>[\s\S]*?<\/title>/gi, '')
    .replace(/<desc>[\s\S]*?<\/desc>/gi, '')
    .replace(/<metadata>[\s\S]*?<\/metadata>/gi, '');

  return out.trim();
}

/**
 * Tight viewBoxes, measured with getBBox in a browser against the cleaned
 * files. Several of these logos ship with a generous amount of empty space
 * baked into the viewBox, and Libro.fm is the worst offender at forty percent
 * vertical padding, which made it render noticeably smaller than everything
 * beside it in the coverage strip.
 *
 * To re measure after changing a source, open /dev-marks and run getBBox on
 * each fetched file. The values below are `x y width height`.
 */
const TIGHT_VIEWBOX = {
  audible: '0 1 140 54',
  libby: '0.52 0.64 84.72 29.76',
  'libro-fm': '12 20.18 279.52 59.5',
  everand: '0 0 650 130.79',
  kobo: '0.43 1.43 415.83 77.42',
};

function ensureViewBox(svg) {
  if (/viewBox=/i.test(svg)) return svg;
  const w = /\bwidth="([\d.]+)/i.exec(svg)?.[1];
  const h = /\bheight="([\d.]+)/i.exec(svg)?.[1];
  if (!w || !h) throw new Error('no viewBox and no intrinsic size');
  return svg.replace(/<svg\b/i, `<svg viewBox="0 0 ${w} ${h}"`);
}

function viewBoxRatio(svg) {
  const vb = /viewBox="([^"]+)"/i.exec(svg)?.[1];
  if (!vb) return null;
  const [, , w, h] = vb.trim().split(/[\s,]+/).map(Number);
  return w && h ? Number((w / h).toFixed(4)) : null;
}

function pngRatio(buf) {
  // IHDR width and height are big endian uint32 at bytes 16 and 20.
  return Number((buf.readUInt32BE(16) / buf.readUInt32BE(20)).toFixed(4));
}

/**
 * `scale` is optical balancing, not a fudge. A square pictorial mark set to the
 * same height as a five to one wordmark reads noticeably smaller, so icon
 * shaped marks are nudged up. This is how any competent logo strip is set.
 */
const SOURCES = [
  { slug: 'audible', file: 'audible.svg', scale: 1, name: 'Audible', source: 'https://m.media-amazon.com/images/G/01/audibleweb/arya/navigation/audible_logo._V517446980_.svg' },
  { slug: 'audiobooks-com', file: 'audiobooks-com.png', scale: 1, name: 'Audiobooks.com', source: 'https://images.audiobooks.com/header-logos/AS_Logo_White.png' },
  { slug: 'libby', file: 'libby.svg', scale: 1, name: 'Libby', source: 'https://images.contentstack.io/v3/assets/bltdc257b82c00b9f1b/blt4f75235cbf4fc01b/68485c934fb470338083cc5f/LibbyLogo.svg' },
  { slug: 'libro-fm', file: 'libro-fm.svg', scale: 1, name: 'Libro.fm', source: 'https://cdn.libro.fm/assets/website-images/logo-libro-2021.svg' },
  { slug: 'everand', file: 'everand.svg', scale: 0.9, name: 'Everand', source: 'https://assets.production.scribd.com/mfe-landing-pages/_next/static/media/everand_logo_wordmark.svg' },
  { slug: 'spotify', file: 'spotify.png', scale: 1, name: 'Spotify', source: 'https://storage.googleapis.com/pr-newsroom-wp/1/2023/05/Spotify_Full_Logo_RGB_Black.png' },
  { slug: 'kobo', file: 'kobo.svg', scale: 0.95, name: 'Kobo', source: 'https://static.kobo.com/1.0.1.6154/Images/logos/rakuten-kobo-landscape.svg' },
];

fs.mkdirSync(OUT, { recursive: true });

const manifest = [];

for (const entry of SOURCES) {
  const src = path.join(RAW, entry.file);
  if (!fs.existsSync(src)) {
    console.warn(`[marks] missing source for ${entry.slug}, skipping`);
    continue;
  }

  if (entry.file.endsWith('.png')) {
    // trim() removes the fully transparent border, which is the raster
    // equivalent of tightening a viewBox. Without it the press kit padding
    // makes these two render smaller than the vector marks beside them.
    // Trim removes the transparent border, the raster equivalent of tightening
    // a viewBox. Then cap the height: these render at 26px at most, so 180px
    // still covers a three times device pixel ratio with room to spare, and it
    // takes the Spotify press kit asset from 38KB to a few.
    const buf = await sharp(fs.readFileSync(src))
      .trim({ threshold: 0 })
      .resize({ height: 180, withoutEnlargement: true })
      .png({ compressionLevel: 9, palette: true })
      .toBuffer();
    const dest = path.join(OUT, `${entry.slug}.png`);
    fs.writeFileSync(dest, buf);
    manifest.push({ ...entry, asset: `/brand/platforms/${entry.slug}.png`, ratio: pngRatio(buf) });
    console.log(`[marks] ${entry.slug.padEnd(16)} png  ratio ${pngRatio(buf)}  ${Math.round(buf.length / 1024)}KB`);
    continue;
  }

  let svg = fs.readFileSync(src, 'utf8');
  svg = stripBackgrounds(svg);
  svg = ensureViewBox(svg);

  const tight = TIGHT_VIEWBOX[entry.slug];
  if (tight) svg = svg.replace(/viewBox="[^"]*"/i, `viewBox="${tight}"`);
  // Drop intrinsic sizing so the mask scales to whatever box it is given.
  // Root element only. Stripping width and height globally collapses every
  // <rect> in the file, which silently deleted the Libby badge the first time.
  svg = svg.replace(/<svg[^>]*>/i, (tag) =>
    tag.replace(/\s(width|height)="[^"]*"/gi, ''),
  );
  svg = svg.replace(/\s+/g, ' ').replace(/> </g, '><').trim();

  const dest = path.join(OUT, `${entry.slug}.svg`);
  fs.writeFileSync(dest, svg + '\n');
  manifest.push({ ...entry, asset: `/brand/platforms/${entry.slug}.svg`, ratio: viewBoxRatio(svg) });
  console.log(`[marks] ${entry.slug.padEnd(16)} svg  ratio ${viewBoxRatio(svg)}  ${Math.round(svg.length / 1024)}KB`);
}

fs.writeFileSync(
  path.join(OUT, 'marks.json'),
  JSON.stringify(
    { note: 'Official merchant assets, used nominatively to identify the services reviewed. Rendered as single colour masks. Trademarks remain the property of their owners.', marks: manifest },
    null,
    2,
  ) + '\n',
);

console.log(`\n[marks] ${manifest.length} marks written to public/brand/platforms`);

/* ------------------------------------------------------------- typed config */

const ts = `/**
 * Platform marks. Generated by scripts/build-platform-marks.mjs, do not edit.
 *
 * Each entry points at that merchant's own logo asset, normalised to a
 * transparent, background free file. Rendered by PlatformMark as a CSS mask
 * filled with currentColor, so the mark inherits ink-400, ink-900, or surface
 * from wherever it sits and never carries a container of its own.
 *
 * Trademarks are the property of their respective owners and appear here
 * nominatively, to identify the services under review.
 */
export type PlatformMarkAsset = {
  slug: string;
  name: string;
  /** Path under /public. */
  asset: string;
  /** Intrinsic width divided by height, used to size the mask box. */
  ratio: number;
  /** Optical balance multiplier applied to the rendered height. */
  scale: number;
  /** Where the asset came from, shown on the attribution note. */
  source: string;
};

export const PLATFORM_MARKS: Record<string, PlatformMarkAsset> = {
${manifest
  .map(
    (m) => `  '${m.slug}': {
    slug: '${m.slug}',
    name: ${JSON.stringify(m.name)},
    asset: '${m.asset}',
    ratio: ${m.ratio},
    scale: ${m.scale ?? 1},
    source: '${m.source}',
  },`,
  )
  .join('\n')}
};

export function platformMark(slug: string): PlatformMarkAsset | null {
  return PLATFORM_MARKS[slug] ?? null;
}
`;

fs.writeFileSync(path.join(process.cwd(), 'src', 'config', 'platform-marks.ts'), ts);
console.log('[marks] src/config/platform-marks.ts regenerated');
