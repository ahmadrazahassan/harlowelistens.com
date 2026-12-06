import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import {
  getComparisons,
  getComparison,
  getAuthor,
  requirePlatform,
} from '@/lib/content';
import { buildMetadata, faqJsonLd } from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { ArrowLink, Container, Eyebrow, Section } from '@/components/primitives';
import { AuthorBox, Byline, Faq } from '@/components/editorial';
import { Mdx } from '@/components/editorial/Mdx';
import { CategoryBreakdown, HeadToHeadHero, MatrixTable } from '@/components/compare';
import { AffiliateLink, DisclosureInline } from '@/components/commerce';
import { PriceMath } from '@/components/platform';

export function generateStaticParams() {
  return getComparisons().map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const comparison = getComparison(slug);
  if (!comparison) return {};
  return buildMetadata({
    title: comparison.title,
    description: comparison.description,
    path: `/compare/${comparison.slug}`,
    type: 'article',
    published: comparison.published,
    modified: comparison.updated,
  });
}

export default async function ComparePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const comparison = getComparison(slug);
  if (!comparison) notFound();

  const a = requirePlatform(comparison.platformA);
  const b = requirePlatform(comparison.platformB);
  const author = getAuthor(comparison.author);
  const winner = comparison.winner ? requirePlatform(comparison.winner) : null;

  return (
    <>
      <Container className="pt-10">
        <Breadcrumbs
          trail={[
            { label: 'Compare', href: '/compare' },
            { label: comparison.title, href: `/compare/${comparison.slug}` },
          ]}
        />

        <article>
          <header className="max-w-4xl">
            <Eyebrow className="mb-4">Head to head</Eyebrow>
            <h1 className="text-h1">{comparison.title}</h1>
            <p className="mt-5 max-w-2xl text-lead text-ink-600">{comparison.description}</p>
            {author ? (
              <Byline
                author={author}
                published={comparison.published}
                updated={comparison.updated}
                minutes={comparison.minutes}
                className="mt-8"
              />
            ) : null}
          </header>

          <DisclosureInline className="mt-10 max-w-3xl" />

          <div className="mt-8">
            <HeadToHeadHero a={a} b={b} winner={comparison.winner} />
          </div>

          <section className="mt-14 max-w-3xl" aria-labelledby="verdict">
            <h2 id="verdict" className="text-h2">
              The short answer
            </h2>
            <p className="mt-6 text-body text-ink-700">{comparison.verdict}</p>
            {winner ? (
              <p className="mt-6 text-body-s text-ink-600">
                On our rubric the win goes to{' '}
                <Link
                  href={`/reviews/${winner.slug}`}
                  className="font-medium text-ink-900 underline decoration-ink-300 underline-offset-4 hover:decoration-ink-900"
                >
                  {winner.name}
                </Link>
                . The categories below show exactly where the gap opens up.
              </p>
            ) : null}
          </section>

          <section className="mt-16" aria-labelledby="matrix">
            <h2 id="matrix" className="text-h2">
              Specifications, side by side
            </h2>
            <div className="mt-8">
              <MatrixTable
                platforms={[a, b]}
                recommended={comparison.winner}
                caption={`${a.name} compared with ${b.name} across pricing, catalog, and terms`}
              />
            </div>
          </section>

          <section className="mt-16" aria-labelledby="categories">
            <h2 id="categories" className="text-h2">
              Category by category
            </h2>
            <p className="mt-4 max-w-2xl text-body-s text-ink-500">
              Each criterion carries the weight shown. The bars are the scores from each
              review, unchanged.
            </p>
            <div className="mt-10">
              <CategoryBreakdown a={a} b={b} notes={comparison.categoryNotes} />
            </div>
          </section>

          <section className="mt-16" aria-labelledby="cost">
            <h2 id="cost" className="text-h2">
              What each one costs over a year
            </h2>
            <div className="mt-8 grid gap-6 lg:grid-cols-2">
              <div>
                <Eyebrow className="mb-4">{a.name}</Eyebrow>
                <PriceMath platform={a} />
              </div>
              <div>
                <Eyebrow className="mb-4">{b.name}</Eyebrow>
                <PriceMath platform={b} />
              </div>
            </div>
          </section>

          <div className="mt-16 max-w-3xl">
            <Mdx source={comparison.body} />
          </div>

          <section className="mt-16" aria-labelledby="which">
            <h2 id="which" className="text-h2">
              Which one to pick
            </h2>
            <div className="mt-8 grid gap-10 md:grid-cols-2 md:gap-0">
              <div className="md:pr-10">
                <Eyebrow className="mb-4">Pick {a.shortName} if</Eyebrow>
                <ul className="space-y-2.5">
                  {comparison.pickA.map((item) => (
                    <li key={item} className="text-body-s text-ink-700">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="md:border-l md:border-line md:pl-10">
                <Eyebrow className="mb-4">Pick {b.shortName} if</Eyebrow>
                <ul className="space-y-2.5">
                  {comparison.pickB.map((item) => (
                    <li key={item} className="text-body-s text-ink-700">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          <section className="mt-16">
            <Faq items={comparison.faq} />
          </section>

          {/* Two calls to action of equal visual weight. The symmetry is the point. */}
          <section className="mt-16 border-t border-line pt-10">
            <DisclosureInline className="max-w-3xl" />
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {[a, b].map((platform) => (
                <div key={platform.slug} className="rounded-lg border border-line bg-surface-elevated p-6">
                  <h3 className="text-h4 font-semibold text-ink-900">{platform.name}</h3>
                  <p className="mt-2 text-caption text-ink-500">{platform.oneLine}</p>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <AffiliateLink
                      affiliateKey={platform.affiliateKey}
                      placement="compare-footer"
                      variant="secondary"
                    >
                      Visit {platform.shortName}
                    </AffiliateLink>
                    <Link
                      href={`/reviews/${platform.slug}`}
                      className="inline-flex h-11 items-center text-body-s font-medium text-ink-900 underline decoration-ink-300 underline-offset-4 hover:decoration-ink-900"
                    >
                      Read the review
                    </Link>
                  </div>
                </div>
              ))}
            </div>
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
          <ArrowLink href="/compare">See every comparison</ArrowLink>
        </Container>
      </Section>

      <JsonLd data={faqJsonLd(comparison.faq)} />
    </>
  );
}
