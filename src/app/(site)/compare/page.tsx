import type { Metadata } from 'next';
import { getComparisons, getPlatforms, requirePlatform } from '@/lib/content';
import { buildMetadata, itemListJsonLd } from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { Container, Eyebrow, Section, SectionHeader } from '@/components/primitives';
import { ArticleCard } from '@/components/editorial';
import { MatrixTable } from '@/components/compare';
import { CtaBand } from '@/components/commerce';
import { formatScore } from '@/lib/scoring';

export const metadata: Metadata = buildMetadata({
  title: 'Compare audiobook services side by side',
  description:
    'Head to head comparisons of the major audiobook platforms, with full specification matrices covering price, credits, catalog size, and what you keep after cancelling.',
  path: '/compare',
});

export default function ComparePage() {
  const comparisons = getComparisons();
  const platforms = getPlatforms();

  return (
    <>
      <Container className="pt-10">
        <Breadcrumbs trail={[{ label: 'Compare', href: '/compare' }]} />
        <header className="max-w-3xl">
          <Eyebrow className="mb-4">Compare</Eyebrow>
          <h1 className="text-h1">Two services, one table, no guessing.</h1>
          <p className="mt-5 text-lead text-ink-600">
            Every comparison below is built from the same platform records as the reviews, so
            the numbers cannot drift apart. When a price changes, every table changes with it.
          </p>
        </header>
      </Container>

      <Section>
        <Container>
          <SectionHeader eyebrow="All comparisons" title="Head to head" />
          <div className="grid gap-4 md:grid-cols-2">
            {comparisons.map((c) => {
              const a = requirePlatform(c.platformA);
              const b = requirePlatform(c.platformB);
              return (
                <ArticleCard
                  key={c.slug}
                  href={`/compare/${c.slug}`}
                  title={c.title}
                  excerpt={c.description}
                  date={c.updated}
                  meta={
                    <div className="flex items-center gap-5">
                      <p className="tabular text-caption text-ink-500">
                        {a.shortName}{' '}
                        <span className="font-medium text-ink-900">{formatScore(a.total)}</span>
                      </p>
                      <span aria-hidden="true" className="h-5 w-px bg-line-strong" />
                      <p className="tabular text-caption text-ink-500">
                        {b.shortName}{' '}
                        <span className="font-medium text-ink-900">{formatScore(b.total)}</span>
                      </p>
                    </div>
                  }
                />
              );
            })}
          </div>
        </Container>
      </Section>

      <Section bordered>
        <Container>
          <SectionHeader
            eyebrow="Everything at once"
            title="The full matrix"
          />
          <MatrixTable
            platforms={platforms}
            recommended={platforms[0]?.slug ?? null}
            caption="All tracked audiobook services compared across price, catalog, credits, and terms"
          />
        </Container>
      </Section>

      <CtaBand
        statement="Read the review before you subscribe."
        href="/reviews"
        label="See all reviews"
        secondaryHref="/how-we-review"
        secondaryLabel="How we score"
      />

      <JsonLd
        data={itemListJsonLd(
          comparisons.map((c) => ({ name: c.title, path: `/compare/${c.slug}` })),
          'Audiobook service comparisons',
        )}
      />
    </>
  );
}
