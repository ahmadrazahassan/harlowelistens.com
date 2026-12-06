import type { Metadata } from 'next';
import { getAlternativesPages, getPlatform } from '@/lib/content';
import { buildMetadata, itemListJsonLd } from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { Container, Eyebrow, Section, SectionHeader } from '@/components/primitives';
import { ArticleCard } from '@/components/editorial';
import { CtaBand } from '@/components/commerce';

export const metadata: Metadata = buildMetadata({
  title: 'Audiobook service alternatives, ranked',
  description:
    'Leaving a service and not sure what replaces it. Ranked alternatives for every major audiobook platform, scored on the same rubric, including the free option most articles skip.',
  path: '/alternatives',
});

export default function AlternativesIndex() {
  const pages = getAlternativesPages();

  return (
    <>
      <Container className="pt-10">
        <Breadcrumbs trail={[{ label: 'Alternatives', href: '/alternatives' }]} />
        <header className="max-w-3xl">
          <Eyebrow className="mb-4">Alternatives</Eyebrow>
          <h1 className="text-h1">Leaving one service. Which one replaces it.</h1>
          <p className="mt-5 text-lead text-ink-600">
            Each guide ranks the realistic replacements on the same seven criteria we use
            everywhere else, states what each one does better, and states what it costs you
            to switch.
          </p>
        </header>
      </Container>

      <Section>
        <Container>
          <SectionHeader eyebrow="All guides" title="Where to go next" />
          <div className="grid gap-4 md:grid-cols-2">
            {pages.map((page) => {
              const target = page.targetPlatform ? getPlatform(page.targetPlatform) : null;
              return (
                <ArticleCard
                  key={page.slug}
                  href={`/alternatives/${page.slug}`}
                  title={page.title}
                  excerpt={page.description}
                  date={page.updated}
                  meta={
                    <p className="text-caption text-ink-500">
                      {page.rankedSlugs.length} services ranked
                      {target ? ` against ${target.shortName}` : ''}
                    </p>
                  }
                />
              );
            })}
          </div>
        </Container>
      </Section>

      <CtaBand
        statement="Or start from the full rankings."
        href="/reviews"
        label="See all reviews"
        secondaryHref="/compare"
        secondaryLabel="Compare two services"
      />

      <JsonLd
        data={itemListJsonLd(
          pages.map((p) => ({ name: p.title, path: `/alternatives/${p.slug}` })),
          'Audiobook service alternatives guides',
        )}
      />
    </>
  );
}
