import type { Metadata } from 'next';
import { getPlatforms } from '@/lib/content';
import { buildMetadata, itemListJsonLd } from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { Container } from '@/components/primitives';
import { CtaBand, DisclosureInline } from '@/components/commerce';
import { formatDate } from '@/lib/utils';
import { ReviewIndex } from './ReviewIndex';

export const metadata: Metadata = buildMetadata({
  title: 'Audiobook service reviews, ranked for 2026',
  description:
    'Every audiobook platform we have tested, ranked by a published rubric. Scores, prices, credit terms, and what you keep after cancelling, in one list.',
  path: '/reviews',
});

export default function ReviewsPage() {
  const platforms = getPlatforms();
  const updated = platforms.map((p) => p.updated).sort().at(-1);

  return (
    <>
      <Container className="pt-10">
        <Breadcrumbs trail={[{ label: 'Reviews', href: '/reviews' }]} />
        <header className="max-w-3xl">
          {updated ? (
            <p className="mb-4 text-body-s text-ink-600">Updated {formatDate(updated)}</p>
          ) : null}
          <h1 className="text-h1">Every audiobook service we have tested</h1>
          <p className="mt-5 text-lead text-ink-600">
            {platforms.length} services, scored against the same seven criteria, with every
            plan and price in plain view. Filter by how you want to listen.
          </p>
        </header>
      </Container>

      <Container className="mt-10 pb-20">
        <DisclosureInline className="mb-6 max-w-3xl" />
        <ReviewIndex platforms={platforms.map(stripBody)} />
      </Container>

      <CtaBand
        statement="Still deciding? Compare two side by side."
        href="/compare"
        label="Open the comparisons"
        secondaryHref="/how-we-review"
        secondaryLabel="How we score"
      />

      <JsonLd
        data={itemListJsonLd(
          platforms.map((p) => ({ name: p.name, path: `/reviews/${p.slug}` })),
          'Audiobook services ranked by Harlowe Listens',
        )}
      />
    </>
  );
}

/** The index does not render MDX, so the body never crosses to the client. */
function stripBody<T extends { body: string }>(platform: T): Omit<T, 'body'> & { body: '' } {
  return { ...platform, body: '' as const };
}
