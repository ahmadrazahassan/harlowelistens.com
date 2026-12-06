/**
 * Encodes generated originals into the AVIF and WebP the site actually serves,
 * at the sizes declared in IMAGE_PROMPTS.md section 10.
 *
 * Run: npm run images
 */
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

type Entry = { id: string; file: string; width: number; height: number };

const ROOT = process.cwd();
const SRC = path.join(ROOT, 'output', 'imagegen', 'originals');
const OUT = path.join(ROOT, 'public', 'images');
const manifest: Entry[] = JSON.parse(
  fs.readFileSync(path.join(ROOT, 'output', 'imagegen', 'prompts.json'), 'utf8'),
);

const AVIF_QUALITY = 62;
const WEBP_QUALITY = 78;
const MAX_BYTES = 180 * 1024;

async function main() {
  let processed = 0;
  const oversized: string[] = [];

  for (const entry of manifest) {
    const source = path.join(SRC, `${entry.id}.png`);
    if (!fs.existsSync(source)) {
      console.warn(`[images] missing original for ${entry.id}, skipping`);
      continue;
    }

    const target = path.join(OUT, entry.file);
    fs.mkdirSync(path.dirname(target), { recursive: true });

    const base = sharp(source).resize(entry.width, entry.height, { fit: 'cover' });

    await base.clone().avif({ quality: AVIF_QUALITY, effort: 6 }).toFile(`${target}.avif`);
    await base.clone().webp({ quality: WEBP_QUALITY }).toFile(`${target}.webp`);

    const bytes = fs.statSync(`${target}.avif`).size;
    if (bytes > MAX_BYTES) oversized.push(`${entry.file}.avif (${Math.round(bytes / 1024)}KB)`);

    processed += 1;
    console.log(`[images] ${entry.id} -> ${entry.file}.avif (${Math.round(bytes / 1024)}KB)`);
  }

  console.log(`\n[images] ${processed} assets encoded.`);
  if (oversized.length) {
    console.warn(
      `[images] over the 180KB budget, re encode before launch:\n  ${oversized.join('\n  ')}`,
    );
  }
}

main().catch((error: unknown) => {
  console.error(error);
  process.exit(1);
});
