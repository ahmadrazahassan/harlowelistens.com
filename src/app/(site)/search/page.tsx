import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { Container, Eyebrow } from '@/components/primitives';
import {
  getAlternativesPages,
  getComparisons,
  getPlatforms,
  getPosts,
} from '@/lib/content';
import { SearchClient, type SearchDoc } from './SearchClient';

/** Noindex: a search results page has no business in an index. */
export const metadata: Metadata = buildMetadata({
  title: 'Search',
  description:
    'Search every review, comparison, alternatives guide, and piece of analysis on Harlowe Listens.',
  path: '/search',
  noindex: true,
});

function buildIndex(): SearchDoc[] {
  const docs: SearchDoc[] = [];

  for (const p of getPlatforms()) {
    docs.push({
      title: `${p.name} review`,
      excerpt: p.oneLine,
      href: `/reviews/${p.slug}`,
      kind: 'Review',
      keywords: [p.name, p.shortName, p.category, ...p.bestFor].join(' '),
    });
  }
  for (const c of getComparisons()) {
    docs.push({
      title: c.title,
      excerpt: c.description,
      href: `/compare/${c.slug}`,
      kind: 'Comparison',
      keywords: `${c.platformA} ${c.platformB} versus against compare`,
    });
  }
  for (const a of getAlternativesPages()) {
    docs.push({
      title: a.title,
      excerpt: a.description,
      href: `/alternatives/${a.slug}`,
      kind: 'Alternatives',
      keywords: `alternatives ${a.rankedSlugs.join(' ')}`,
    });
  }
  for (const post of getPosts()) {
    docs.push({
      title: post.title,
      excerpt: post.description,
      href: `/blog/${post.slug}`,
      kind: post.category,
      keywords: post.tags.join(' '),
    });
  }

  return docs;
}

export default function SearchPage() {
  return (
    <Container className="pt-10 pb-24">
      <Breadcrumbs trail={[{ label: 'Search', href: '/search' }]} />
      <header className="max-w-3xl">
        <Eyebrow className="mb-4">Search</Eyebrow>
        <h1 className="text-h1">Find a review, a comparison, or an answer.</h1>
      </header>
      <div className="mt-10">
        <SearchClient docs={buildIndex()} />
      </div>
    </Container>
  );
}
