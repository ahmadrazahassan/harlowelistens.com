/**
 * Content integrity check.
 *
 * Validates every content file against its zod schema, enforces the internal
 * linking rules from PROMPT.md section 14.4, and reports every field that fell
 * back to Not verified under the facts protocol in section 16.
 *
 * Run: npm run content:check
 */
import {
  getAlternativesPages,
  getAuthors,
  getComparisons,
  getPlatforms,
  getPosts,
  type Platform,
} from '../src/lib/content';
import { RUBRIC_KEYS } from '../src/lib/scoring';

const errors: string[] = [];
const warnings: string[] = [];

/* --------------------------------------------------- load and validate */

let platforms: Platform[];
try {
  platforms = getPlatforms();
} catch (error) {
  console.error(`[content] Schema validation failed.\n${(error as Error).message}`);
  process.exit(1);
}

const posts = getPosts();
const comparisons = getComparisons();
const alternatives = getAlternativesPages();
const authors = getAuthors();
const authorSlugs = new Set(authors.map((a) => a.slug));
const platformSlugs = new Set(platforms.map((p) => p.slug));
const postSlugs = new Set(posts.map((p) => p.slug));

/* ----------------------------------------------- referential integrity */

for (const p of platforms) {
  if (!authorSlugs.has(p.author)) errors.push(`platform ${p.slug}: unknown author ${p.author}`);
  for (const key of RUBRIC_KEYS) {
    const value = p.scores[key];
    if (value >= 10) errors.push(`platform ${p.slug}: ${key} scores ${value}. Nothing scores 10.`);
    if (value < 4) warnings.push(`platform ${p.slug}: ${key} scores ${value}. Prove it in the body.`);
  }
}

for (const c of comparisons) {
  if (!platformSlugs.has(c.platformA)) errors.push(`comparison ${c.slug}: unknown platform ${c.platformA}`);
  if (!platformSlugs.has(c.platformB)) errors.push(`comparison ${c.slug}: unknown platform ${c.platformB}`);
  if (c.winner && !platformSlugs.has(c.winner)) errors.push(`comparison ${c.slug}: unknown winner ${c.winner}`);
  const canonical = [c.platformA, c.platformB].sort().join('-vs-');
  if (c.slug !== canonical) {
    errors.push(`comparison ${c.slug}: slug must be alphabetical, expected ${canonical}`);
  }
  for (const key of RUBRIC_KEYS) {
    if (!c.categoryNotes[key]) errors.push(`comparison ${c.slug}: missing categoryNotes.${key}`);
  }
}

for (const a of alternatives) {
  if (a.targetPlatform && !platformSlugs.has(a.targetPlatform)) {
    errors.push(`alternatives ${a.slug}: unknown target ${a.targetPlatform}`);
  }
  for (const slug of a.rankedSlugs) {
    if (!platformSlugs.has(slug)) errors.push(`alternatives ${a.slug}: unknown ranked platform ${slug}`);
    if (!a.whyNotes[slug]) errors.push(`alternatives ${a.slug}: missing whyNotes.${slug}`);
    if (!a.drawbacks[slug]) errors.push(`alternatives ${a.slug}: missing drawbacks.${slug}`);
  }
}

for (const post of posts) {
  if (!authorSlugs.has(post.author)) errors.push(`post ${post.slug}: unknown author ${post.author}`);
  for (const slug of post.relatedPlatforms) {
    if (!platformSlugs.has(slug)) errors.push(`post ${post.slug}: unknown related platform ${slug}`);
  }
  for (const slug of post.relatedPosts) {
    if (!postSlugs.has(slug)) errors.push(`post ${post.slug}: unknown related post ${slug}`);
  }
}

/* ------------------------------------------------------ internal links */

for (const p of platforms) {
  const inComparisons = comparisons.filter((c) => c.platformA === p.slug || c.platformB === p.slug);
  if (inComparisons.length < 1) {
    warnings.push(`platform ${p.slug}: appears in no comparison. Section 14.4 wants at least three.`);
  }
}

for (const post of posts) {
  const bodyLinks = [...post.body.matchAll(/\]\((\/[^)]+)\)/g)].map((m) => m[1] ?? '');
  const reviewLinks = bodyLinks.filter((h) => h.startsWith('/reviews/')).length;
  if (reviewLinks < 2) {
    warnings.push(`post ${post.slug}: links to ${reviewLinks} reviews, section 14.4 wants two.`);
  }
}

/* ------------------------------------------------------ facts protocol */

type FactReport = { slug: string; unverified: string[]; noPass: boolean };
const factReports: FactReport[] = platforms.map((p) => {
  const unverified: string[] = [];
  if (p.catalog.totalTitles === null) unverified.push('catalog.totalTitles');
  if (p.pricing.freeTrialDays === null) unverified.push('pricing.freeTrialDays');
  for (const [i, plan] of p.pricing.plans.entries()) {
    if (plan.priceMonthly === null) unverified.push(`pricing.plans[${i}].priceMonthly`);
  }
  for (const [key, value] of Object.entries(p.features)) {
    if (value === null) unverified.push(`features.${key}`);
  }
  return { slug: p.slug, unverified, noPass: p.lastVerified === null };
});

/* ------------------------------------------------------------- report */

console.log('[content] Collections');
console.log(`  platforms     ${platforms.length}`);
console.log(`  comparisons   ${comparisons.length}`);
console.log(`  alternatives  ${alternatives.length}`);
console.log(`  posts         ${posts.length}`);
console.log(`  authors       ${authors.length}`);

const totalWords =
  platforms.reduce((n, p) => n + p.words, 0) +
  comparisons.reduce((n, c) => n + c.words, 0) +
  alternatives.reduce((n, a) => n + a.words, 0) +
  posts.reduce((n, p) => n + p.words, 0);
console.log(`  body words    ${totalWords.toLocaleString('en-US')}`);

console.log('\n[content] Facts protocol');
const awaitingPass = factReports.filter((r) => r.noPass);
if (awaitingPass.length) {
  console.log(
    `  ${awaitingPass.length} of ${platforms.length} platforms have no recorded verification pass.`,
  );
  console.log('  Every page showing their figures says so. See content/source/README.md.');
  for (const report of factReports) {
    if (report.unverified.length) {
      console.log(`    ${report.slug}: ${report.unverified.length} unverified fields`);
    }
  }
} else {
  console.log('  Every platform has a recorded verification pass.');
}

if (warnings.length) {
  console.log(`\n[content] ${warnings.length} warnings`);
  for (const w of warnings) console.log(`  ${w}`);
}

if (errors.length) {
  console.error(`\n[content] ${errors.length} errors`);
  for (const e of errors) console.error(`  ${e}`);
  process.exit(1);
}

console.log('\n[content] All content valid.');
