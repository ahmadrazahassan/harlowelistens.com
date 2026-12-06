import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import {
  alternativesSchema,
  authorSchema,
  comparisonSchema,
  platformSchema,
  postSchema,
  type AuthorFrontmatter,
} from './schemas';
import { computeScore } from '@/lib/scoring';
import type { Alternatives, Comparison, Platform, Post } from './types';
import { readingTime, wordCount } from '@/lib/utils';
import type { ZodType } from 'zod';

export * from './types';

const CONTENT_ROOT = path.join(process.cwd(), 'content');

/**
 * Caches are a build time optimisation. In development they hold deleted and
 * renamed files across hot reloads, which produces stale bylines and a very
 * confusing half hour, so they are disabled outside production.
 */
const CACHE = process.env.NODE_ENV === 'production';

export type Doc<T> = { data: T; body: string; words: number; minutes: number };

function readCollection<T>(dir: string, schema: ZodType<T>): Doc<T>[] {
  const full = path.join(CONTENT_ROOT, dir);
  if (!fs.existsSync(full)) return [];

  return fs
    .readdirSync(full)
    .filter((f) => f.endsWith('.mdx') || f.endsWith('.md'))
    .map((file) => {
      const raw = fs.readFileSync(path.join(full, file), 'utf8');
      const { data, content } = matter(raw);
      const parsed = schema.safeParse(data);
      if (!parsed.success) {
        const issues = parsed.error.issues
          .map((i) => `  ${i.path.join('.') || '(root)'}: ${i.message}`)
          .join('\n');
        throw new Error(`Invalid frontmatter in content/${dir}/${file}\n${issues}`);
      }
      return {
        data: parsed.data,
        body: content,
        words: wordCount(content),
        minutes: readingTime(content),
      };
    });
}

/* ------------------------------------------------------------- platforms */

let platformCache: Platform[] | null = null;

export function getPlatforms(): Platform[] {
  if (CACHE && platformCache) return platformCache;
  platformCache = readCollection('platforms', platformSchema)
    .map((doc) => ({
      ...doc.data,
      total: computeScore(doc.data.scores),
      body: doc.body,
      words: doc.words,
      minutes: doc.minutes,
    }))
    .sort((a, b) => a.rank - b.rank);
  return platformCache;
}

export function getPlatform(slug: string): Platform | undefined {
  return getPlatforms().find((p) => p.slug === slug);
}

export function requirePlatform(slug: string): Platform {
  const found = getPlatform(slug);
  if (!found) throw new Error(`Unknown platform: ${slug}`);
  return found;
}

/* --------------------------------------------------------------- authors */

let authorCache: AuthorFrontmatter[] | null = null;

export function getAuthors(): AuthorFrontmatter[] {
  if (CACHE && authorCache) return authorCache;
  authorCache = readCollection('authors', authorSchema).map((d) => d.data);
  return authorCache;
}

export function getAuthor(slug: string): AuthorFrontmatter | undefined {
  return getAuthors().find((a) => a.slug === slug);
}

/* ------------------------------------------------------------------ blog */

let postCache: Post[] | null = null;

export function getPosts(): Post[] {
  if (CACHE && postCache) return postCache;
  postCache = readCollection('blog', postSchema)
    .map((doc) => ({ ...doc.data, body: doc.body, words: doc.words, minutes: doc.minutes }))
    .sort((a, b) => (a.published < b.published ? 1 : -1));
  return postCache;
}

export function getPost(slug: string): Post | undefined {
  return getPosts().find((p) => p.slug === slug);
}

/* ----------------------------------------------------------- comparisons */

let comparisonCache: Comparison[] | null = null;

export function getComparisons(): Comparison[] {
  if (CACHE && comparisonCache) return comparisonCache;
  comparisonCache = readCollection('comparisons', comparisonSchema)
    .map((doc) => ({ ...doc.data, body: doc.body, words: doc.words, minutes: doc.minutes }))
    .sort((a, b) => a.slug.localeCompare(b.slug));
  return comparisonCache;
}

export function getComparison(slug: string): Comparison | undefined {
  return getComparisons().find((c) => c.slug === slug);
}

/** Comparisons that involve a given platform, for internal linking. */
export function comparisonsFor(slug: string): Comparison[] {
  return getComparisons().filter((c) => c.platformA === slug || c.platformB === slug);
}

/* ---------------------------------------------------------- alternatives */

let altCache: Alternatives[] | null = null;

export function getAlternativesPages(): Alternatives[] {
  if (CACHE && altCache) return altCache;
  altCache = readCollection('alternatives', alternativesSchema)
    .map((doc) => ({ ...doc.data, body: doc.body, words: doc.words, minutes: doc.minutes }))
    .sort((a, b) => a.slug.localeCompare(b.slug));
  return altCache;
}

export function getAlternatives(slug: string): Alternatives | undefined {
  return getAlternativesPages().find((a) => a.slug === slug);
}

export function alternativesFor(slug: string): Alternatives | undefined {
  return getAlternativesPages().find((a) => a.targetPlatform === slug);
}

/* --------------------------------------------------------------- related */

export function postsForPlatform(slug: string, limit = 2): Post[] {
  return getPosts()
    .filter((p) => p.relatedPlatforms.includes(slug))
    .slice(0, limit);
}
