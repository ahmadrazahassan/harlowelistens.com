import { getComparison, getComparisons, getPlatform } from '@/lib/content';
import { renderOgCard, OG_SIZE, OG_CONTENT_TYPE } from '@/lib/og';

export const alt = 'Harlowe Listens comparison';
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export function generateStaticParams() {
  return getComparisons().map((c) => ({ slug: c.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const comparison = getComparison(slug);
  const a = comparison ? getPlatform(comparison.platformA) : null;
  const b = comparison ? getPlatform(comparison.platformB) : null;
  return renderOgCard({
    title: comparison ? comparison.title : 'Audiobook service comparison',
    pair: a && b ? [a.shortName, b.shortName] : undefined,
  });
}
