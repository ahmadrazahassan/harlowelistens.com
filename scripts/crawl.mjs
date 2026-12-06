// Crawls every internal link from the sitemap and reports non-200 responses.
const BASE = process.env.CRAWL_BASE || 'http://localhost:3000';

const sitemap = await fetch(`${BASE}/sitemap.xml`).then((r) => r.text());
const seeds = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) =>
  m[1].replace(/^https?:\/\/[^/]+/, ''),
);

const seen = new Set();
const bad = [];
const queue = [...new Set(['/', ...seeds])];

while (queue.length) {
  const path = queue.shift();
  if (seen.has(path)) continue;
  seen.add(path);

  const res = await fetch(BASE + path, { redirect: 'manual' });
  if (res.status !== 200) {
    bad.push(`${res.status}  ${path}`);
    continue;
  }
  const html = await res.text();
  for (const m of html.matchAll(/href="(\/[^"#?]*)"/g)) {
    const href = m[1].replace(/\/$/, '') || '/';
    if (href.startsWith('/go/') || href.startsWith('/_next')) continue;
    if (/\.(svg|png|ico|xml|webp|avif|json|txt)$/.test(href)) continue;
    if (!seen.has(href)) queue.push(href);
  }
}

console.log(`[crawl] ${seen.size} pages checked.`);
if (bad.length) {
  console.error(`[crawl] ${bad.length} broken:`);
  for (const b of bad) console.error('  ' + b);
  process.exit(1);
}
console.log('[crawl] No broken internal links.');
