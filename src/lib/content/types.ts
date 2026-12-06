/**
 * Content types and pure helpers.
 *
 * This module must never import `node:fs`. Client components import from here
 * so the content loaders in ./index.ts stay on the server where they belong.
 */
import type {
  AlternativesFrontmatter,
  AuthorFrontmatter,
  ComparisonFrontmatter,
  PlatformFrontmatter,
  PostFrontmatter,
} from './schemas';

type WithBody = { body: string; words: number; minutes: number };

export type Platform = PlatformFrontmatter & WithBody & { total: number };
export type Post = PostFrontmatter & WithBody;
export type Comparison = ComparisonFrontmatter & WithBody;
export type Alternatives = AlternativesFrontmatter & WithBody;
export type Author = AuthorFrontmatter;

/** Cheapest monthly price across a platform's plans, or null if unverified. */
export function priceFrom(platform: Platform): number | null {
  const prices = platform.pricing.plans
    .map((p) => p.priceMonthly)
    .filter((v): v is number => typeof v === 'number');
  return prices.length ? Math.min(...prices) : null;
}

/**
 * The cheapest plan with a verified monthly price, with its name.
 *
 * The name matters. Audible has a credit-less tier that is cheaper than its
 * real membership, and a bare number in a comparison cell would award it a win
 * the review body spends four paragraphs contradicting.
 */
export function cheapestPlan(
  platform: Platform,
): { price: number; name: string } | null {
  const priced = platform.pricing.plans.filter(
    (p): p is typeof p & { priceMonthly: number } => typeof p.priceMonthly === 'number',
  );
  if (!priced.length) return null;
  const best = priced.reduce((a, b) => (b.priceMonthly < a.priceMonthly ? b : a));
  return { price: best.priceMonthly, name: best.name };
}

/** Sort key for the price sort. Unverified prices sort last, never first. */
export function priceSortKey(platform: Platform): number {
  return priceFrom(platform) ?? Number.POSITIVE_INFINITY;
}

export function categoryLabel(category: Platform['category']): string {
  const map = {
    subscription: 'Monthly subscription',
    credit: 'Credit membership',
    alacarte: 'Buy per title',
    library: 'Library backed, free',
    included: 'Included with another plan',
  } as const;
  return map[category];
}
