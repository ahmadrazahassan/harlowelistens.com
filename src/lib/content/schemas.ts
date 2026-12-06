import { z } from 'zod';
import { RUBRIC_KEYS } from '@/lib/scoring';

/**
 * YAML parses an unquoted `2026-09-06` into a Date, so normalise before
 * validating. Everything downstream works with an ISO string.
 */
const isoDate = z.preprocess(
  (value) => (value instanceof Date ? value.toISOString().slice(0, 10) : value),
  z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Use an ISO date, YYYY-MM-DD'),
);

/** A number we have verified, or null. There is no third state. */
const fact = <T extends z.ZodTypeAny>(inner: T) => inner.nullable().default(null);

const scoreValue = z.number().min(0).max(10);

export const scoresSchema = z.object(
  Object.fromEntries(RUBRIC_KEYS.map((k) => [k, scoreValue])) as Record<
    (typeof RUBRIC_KEYS)[number],
    typeof scoreValue
  >,
);

export const planSchema = z.object({
  name: z.string().min(1),
  priceMonthly: fact(z.number()),
  priceAnnual: fact(z.number()),
  creditsPerMonth: fact(z.number()),
  includes: z.array(z.string()).default([]),
});

export const sourceSchema = z.object({
  label: z.string().min(1),
  url: z.string().url(),
});

export const platformSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  name: z.string().min(1),
  shortName: z.string().min(1),
  category: z.enum(['subscription', 'credit', 'alacarte', 'library', 'included']),
  country: z.string().default('US'),
  website: z.string().url(),
  affiliateKey: z.string().min(1),
  rank: z.number().int().positive(),
  oneLine: z.string().min(20).max(140),
  verdict: z.string().min(120).max(560),
  scores: scoresSchema,
  pricing: z.object({
    currency: z.literal('USD').default('USD'),
    freeTrialDays: fact(z.number()),
    plans: z.array(planSchema).min(1),
  }),
  catalog: z.object({
    totalTitles: fact(z.number()),
    exclusives: fact(z.string()),
    includedListening: fact(z.string()),
  }),
  features: z.object({
    offlineDownload: fact(z.boolean()),
    creditRollover: fact(z.boolean()),
    creditExpiryMonths: fact(z.number()),
    cancelAnytime: fact(z.boolean()),
    refundWindow: fact(z.string()),
    familySharing: fact(z.boolean()),
    playbackSpeedRange: fact(z.string()),
    sleepTimer: fact(z.boolean()),
    bookmarking: fact(z.boolean()),
    keepAfterCancel: fact(z.string()),
    platforms: z.array(z.string()).default([]),
  }),
  pros: z.array(z.string()).min(4).max(6),
  cons: z.array(z.string()).min(3).max(5),
  bestFor: z.array(z.string()).min(2).max(4),
  notFor: z.array(z.string()).min(1).max(3),
  faq: z.array(z.object({ q: z.string(), a: z.string() })).min(4),
  changelog: z.array(z.object({ date: isoDate, note: z.string() })).default([]),
  author: z.string().min(1),
  published: isoDate,
  updated: isoDate,
  /**
   * Null means no first party verification pass has been recorded. The UI says
   * so out loud rather than implying a figure is current.
   */
  lastVerified: isoDate.nullable().default(null),
  sources: z.array(sourceSchema).default([]),
  hero: z.string().optional(),
  heroAlt: z.string().optional(),
});

export const authorSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  name: z.string().min(1),
  role: z.string().min(1),
  bio: z.string().min(120).max(600),
  credentials: z.array(z.string()).default([]),
  avatar: z.string().nullable().default(null),
  email: z.string().email().optional(),
  linkedin: z.string().url().optional(),
  since: z.number().int(),
});

export const postSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  title: z.string().min(10).max(90),
  description: z.string().min(110).max(175),
  author: z.string().min(1),
  published: isoDate,
  updated: isoDate,
  category: z.enum(['Explainer', 'Analysis', 'Buying guide', 'Methodology']),
  tags: z.array(z.string()).default([]),
  hero: z.string(),
  heroAlt: z.string().min(10),
  featured: z.boolean().default(false),
  relatedPlatforms: z.array(z.string()).default([]),
  relatedPosts: z.array(z.string()).default([]),
});

export const comparisonSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+-vs-[a-z0-9-]+$/),
  platformA: z.string().min(1),
  platformB: z.string().min(1),
  title: z.string().min(10).max(90),
  description: z.string().min(110).max(175),
  winner: z.string().nullable(),
  verdict: z.string().min(150).max(700),
  categoryNotes: z.record(z.string(), z.string()),
  pickA: z.array(z.string()).min(2),
  pickB: z.array(z.string()).min(2),
  faq: z.array(z.object({ q: z.string(), a: z.string() })).min(3),
  author: z.string().min(1),
  published: isoDate,
  updated: isoDate,
});

export const alternativesSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  title: z.string().min(10).max(90),
  description: z.string().min(110).max(175),
  /** Null on a themed roundup such as free and library apps. */
  targetPlatform: z.string().nullable(),
  intro: z.string().min(150).max(900),
  rankedSlugs: z.array(z.string()).min(3),
  whyNotes: z.record(z.string(), z.string()),
  drawbacks: z.record(z.string(), z.string()),
  faq: z.array(z.object({ q: z.string(), a: z.string() })).min(3),
  author: z.string().min(1),
  published: isoDate,
  updated: isoDate,
});

export type PlatformFrontmatter = z.infer<typeof platformSchema>;
export type AuthorFrontmatter = z.infer<typeof authorSchema>;
export type PostFrontmatter = z.infer<typeof postSchema>;
export type ComparisonFrontmatter = z.infer<typeof comparisonSchema>;
export type AlternativesFrontmatter = z.infer<typeof alternativesSchema>;
