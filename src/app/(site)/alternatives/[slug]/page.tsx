import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import {
  getAlternativesPages,
  getAlternatives,
  getAuthor,
  getPlatform,
} from '@/lib/content';
import { buildMetadata, faqJsonLd, itemListJsonLd } from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { ArrowLink, Container, Eyebrow, Section } from '@/components/primitives';
import { AuthorBox, Byline, Faq } from '@/components/editorial';
import { Mdx } from '@/components/editorial/Mdx';
import { MatrixTable } from '@/components/compare';
import { AffiliateLink, DisclosureInline } from '@/components/commerce';
import { MicroBar, PriceBlock, ScoreNumeral, categoryLabel } from '@/components/platform';
import { LogoTile } from '@/components/platform/PlatformMark';

export function generateStaticParams() {
  return getAlternativesPages().map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = getAlternatives(slug);
  if (!page) return {};
  return buildMetadata({
    title: page.title,
    description: page.description,
    path: `/alternatives/${page.slug}`,
    type: 'article',
    published: page.published,
    modified: page.updated,
  });
}

export default async function AlternativesPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = getAlternatives(slug);
  if (!page) notFound();

  const author = getAuthor(page.author);
  const target = page.targetPlatform ? getPlatform(page.targetPlatform) : null;
  const ranked = page.rankedSlugs
    .map((s) => getPlatform(s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));
  const tableSet = target ? [target, ...ranked.slice(0, 3)] : ranked.slice(0, 4);

  return (
    <>
      <Container className="pt-10">
        <Breadcrumbs
          trail={[
            { label: 'Alternatives', href: '/alternatives' },
            { label: page.title, href: `/alternatives/${page.slug}` },
          ]}
        />

        <article>
          <header className="max-w-4xl">
            <Eyebrow className="mb-4">Alternatives</Eyebrow>
            <h1 className="text-h1">{page.title}</h1>
            <p className="mt-6 max-w-2xl text-lead text-ink-600">{page.intro}</p>
            {author ? (
              <Byline
                author={author}
                published={page.published}
                updated={page.updated}
                minutes={page.minutes}
                className="mt-8"
              />
            ) : null}
          </header>

          <DisclosureInline className="mt-10 max-w-3xl" />

          <section className="mt-14" aria-labelledby="ranked">
            <h2 id="ranked" className="text-h2">
              The ranked list
            </h2>
            <div className="mt-8">
              {ranked.map((platform, i) => {
                return (
                  <article
                    key={platform.slug}
                    className="border-b border-line py-10 first:border-t"
                  >
                    <div className="grid gap-8 lg:grid-cols-[auto_1fr_auto] lg:gap-10">
                      <p className="tabular font-display text-h2 font-medium leading-none text-ink-200 lg:w-16">
                        {String(i + 1).padStart(2, '0')}
                      </p>

                      <div className="min-w-0">
                        <LogoTile
                          slug={platform.slug}
                          name={platform.name}
                          decorative
                          fill={0.5}
                          className="mb-5 h-24 w-60 rounded-lg border border-line"
                        />
                        <h3 className="text-h3">
                          <Link
                            href={`/reviews/${platform.slug}`}
                            className="underline-offset-4 hover:underline"
                          >
                            {platform.name}
                          </Link>
                        </h3>
                        <p className="mt-4 max-w-2xl text-body-s text-ink-700">
                          {page.whyNotes[platform.slug]}
                        </p>
                        <p className="mt-4 max-w-2xl text-body-s text-ink-500">
                          <span className="font-medium text-ink-700">The trade off. </span>
                          {page.drawbacks[platform.slug]}
                        </p>
                        <p className="mt-5 text-caption text-ink-500">
                          {categoryLabel(platform.category)}
                        </p>
                      </div>

                      <div className="flex flex-col items-start gap-3 lg:min-w-48 lg:items-end">
                        <PriceBlock platform={platform} size="md" className="lg:text-right" />
                        <div className="flex items-center gap-3">
                          <ScoreNumeral value={platform.total} size="sm" />
                          <MicroBar value={platform.total} />
                        </div>
                        <div className="mt-2">
                          <AffiliateLink
                            affiliateKey={platform.affiliateKey}
                            placement={`alternatives-rank-${i + 1}`}
                            variant="secondary"
                          >
                            Visit {platform.shortName}
                          </AffiliateLink>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          {tableSet.length > 1 ? (
            <section className="mt-16" aria-labelledby="table">
              <h2 id="table" className="text-h2">
                {target ? `${target.shortName} against the top three` : 'The top four compared'}
              </h2>
              <div className="mt-8">
                <MatrixTable
                  platforms={tableSet}
                  recommended={ranked[0]?.slug ?? null}
                  caption={page.title}
                />
              </div>
            </section>
          ) : null}

          <div className="mt-16 max-w-3xl">
            <Mdx source={page.body} />
          </div>

          <section className="mt-16">
            <Faq items={page.faq} />
          </section>

          {author ? (
            <div className="mt-14">
              <AuthorBox author={author} />
            </div>
          ) : null}
        </article>
      </Container>

      <Section bordered className="mt-16">
        <Container>
          <ArrowLink href="/alternatives">See every alternatives guide</ArrowLink>
        </Container>
      </Section>

      <JsonLd data={faqJsonLd(page.faq)} />
      <JsonLd
        data={itemListJsonLd(
          ranked.map((p) => ({ name: p.name, path: `/reviews/${p.slug}` })),
          page.title,
        )}
      />
    </>
  );
}
