import { getPlatform, getPlatforms } from '@/lib/content';
import { formatScore } from '@/lib/scoring';
import { renderOgCard, OG_SIZE, OG_CONTENT_TYPE } from '@/lib/og';

export const alt = 'Harlowe Listens review';
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export function generateStaticParams() {
  return getPlatforms().map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const platform = getPlatform(slug);
  return renderOgCard({
    title: platform ? `${platform.name} review` : 'Audiobook service review',
    badge: platform ? formatScore(platform.total) : undefined,
  });
}
