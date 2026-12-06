/**
 * Verification work queue.
 *
 * Lists every platform whose figures are older than the cadence in PROMPT.md
 * section 16.4, so the operator has a work queue rather than a guess.
 *
 * Run: npm run verify:report
 */
import { getPlatforms } from '../src/lib/content';

const CADENCE_DAYS = 60; // pricing and plans, the tightest of the three

const today = new Date();

function daysSince(iso: string): number {
  const then = new Date(`${iso}T00:00:00Z`).getTime();
  return Math.floor((today.getTime() - then) / 86_400_000);
}

const platforms = getPlatforms();
const never = platforms.filter((p) => p.lastVerified === null);
const stale = platforms.filter(
  (p) => p.lastVerified !== null && daysSince(p.lastVerified) > CADENCE_DAYS,
);
const current = platforms.filter(
  (p) => p.lastVerified !== null && daysSince(p.lastVerified) <= CADENCE_DAYS,
);

console.log(`[verify] Cadence for pricing and plans: every ${CADENCE_DAYS} days.\n`);

if (never.length) {
  console.log(`Never verified (${never.length})`);
  for (const p of never) {
    console.log(`  ${p.slug.padEnd(18)} no first party pass recorded`);
  }
  console.log('  Fix: update content/source/<slug>.md, then set lastVerified.\n');
}

if (stale.length) {
  console.log(`Overdue (${stale.length})`);
  for (const p of stale) {
    console.log(
      `  ${p.slug.padEnd(18)} last verified ${p.lastVerified}, ${daysSince(p.lastVerified!)} days ago`,
    );
  }
  console.log('');
}

if (current.length) {
  console.log(`Current (${current.length})`);
  for (const p of current) {
    console.log(`  ${p.slug.padEnd(18)} ${p.lastVerified}`);
  }
  console.log('');
}

const needsWork = never.length + stale.length;
console.log(
  needsWork === 0
    ? '[verify] Everything is inside cadence.'
    : `[verify] ${needsWork} of ${platforms.length} platforms need a verification pass.`,
);

// A work queue, not a build failure. Verification is a human task on a clock.
process.exit(0);
