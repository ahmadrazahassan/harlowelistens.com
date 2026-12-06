import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import {
  getPlatforms,
  getPlatform,
  getAuthor,
  comparisonsFor,
  alternativesFor,
  postsForPlatform,
  requirePlatform,
} from '@/lib/content';
import { buildMetadata, faqJsonLd, reviewJsonLd } from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import {
  ArrowLink,
  Container,
  Eyebrow,
  Rule,
  Section,
  SectionHeader,
} from '@/components/primitives';
import {
  AuthorBox,
  Byline,
  Changelog,
  Faq,
  LastVerified,
  ArticleRow,
} from '@/components/editorial';
import { Mdx, extractHeadings } from '@/components/editorial/Mdx';
import {
  PriceBox,
  PriceMath,
  ProsCons,
  ScoreBadge,
  SpecTable,
  VerdictCard,
  scoreLabel,
} from '@/components/platform';
import { PlatformBanner } from '@/components/platform/PlatformMark';
import { pickFor } from '@/config/picks';
import { AffiliateLink, DisclosureInline } from '@/components/commerce';
import { JumpNav } from '@/components/layout/JumpNav';
import { formatScore } from '@/lib/scoring';

export function generateStaticParams() {
  return getPlatforms().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const platform = getPlatform(slug);
  if (!platform) return {};
  return buildMetadata({
    title: `${platform.name} review 2026`,
    description: `${platform.oneLine} We scored ${platform.name} ${formatScore(platform.total)} out of 10 against seven weighted criteria. Pricing, catalog, credits, and what you keep after cancelling.`,
    path: `/reviews/${platform.slug}`,
    type: 'article',
    published: platform.published,
    modified: platform.updated,
  });
}

export default async function ReviewPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const platform = getPlatform(slug);
  if (!platform) notFound();

  const author = getAuthor(platform.author);
  const comparisons = comparisonsFor(platform.slug).slice(0, 3);
  const alternatives = alternativesFor(platform.slug);
  const posts = postsForPlatform(platform.slug, 2);
  const headings = extractHeadings(platform.body);
  const rank = getPlatforms().findIndex((p) => p.slug === platform.slug) + 1;
  const pick = pickFor(platform.slug);

  return (
    <>
      <Container className="pt-10">
        <Breadcrumbs
          trail={[
            { label: 'Reviews', href: '/reviews' },
            { label: platform.name, href: `/reviews/${platform.slug}` },
          ]}
        />

        <article>
          <PlatformBanner slug={platform.slug} name={platform.name} className="mb-8" />

          <DisclosureInline className="mb-10 max-w-3xl" />

          <header className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-14">
            <div>
              {pick ? (
                <p className="text-body-s font-semibold text-lime-700">
                  {rank > 0 ? `No. ${rank} of ${getPlatforms().length}, ` : ''}
                  {pick.award.charAt(0).toLowerCase() + pick.award.slice(1)}
                </p>
              ) : null}
              <h1 className="mt-3 text-h1">{platform.name} review 2026</h1>
              <div className="mt-6 flex items-center gap-3.5">
                <ScoreBadge value={platform.total} />
                <div>
                  <p className="text-body-s font-semibold text-ink-900">
                    {scoreLabel(platform.total)}
                  </p>
                  <p className="text-caption text-ink-500">Harlowe score, out of 10</p>
                </div>
              </div>
              <p className="mt-5 max-w-2xl text-lead text-ink-600">{platform.oneLine}</p>
              {author ? (
                <Byline
                  author={author}
                  published={platform.published}
                  updated={platform.updated}
                  minutes={platform.minutes}
                  className="mt-8"
                />
              ) : null}
            </div>

            <PriceBox platform={platform} placement="review-hero" className="lg:self-start" />
          </header>

          <div className="mt-12">
            <VerdictCard platform={platform} />
          </div>

          {headings.length ? <JumpNav headings={headings} /> : null}

          <div className="mt-14 grid gap-16 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-20">
            <div className="min-w-0">
              <Mdx source={platform.body} />

              <section className="mt-16" aria-labelledby="pros-cons">
                <h2 id="pros-cons" className="text-h2">
                  Strengths and weaknesses
                </h2>
                <div className="mt-8">
                  <ProsCons pros={platform.pros} cons={platform.cons} />
                </div>
              </section>

              <section className="mt-16" aria-labelledby="price-math">
                <h2 id="price-math" className="text-h2">
                  What it costs over a year
                </h2>
                <div className="mt-8">
                  <PriceMath platform={platform} />
                </div>
              </section>

              <section className="mt-16" aria-labelledby="who-for">
                <h2 id="who-for" className="text-h2">
                  Who it suits, who should skip it
                </h2>
                <div className="mt-8 grid gap-10 md:grid-cols-2">
                  <div>
                    <Eyebrow className="mb-4">Subscribe if</Eyebrow>
                    <ul className="space-y-2.5">
                      {platform.bestFor.map((item) => (
                        <li key={item} className="text-body-s text-ink-700">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="md:border-l md:border-line md:pl-10">
                    <Eyebrow className="mb-4">Look elsewhere if</Eyebrow>
                    <ul className="space-y-2.5">
                      {platform.notFor.map((item) => (
                        <li key={item} className="text-body-s text-ink-700">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </section>

              <section className="mt-16">
                <Faq items={platform.faq} />
              </section>

              <section className="mt-16 border-t border-line pt-10" aria-labelledby="verdict">
                <h2 id="verdict" className="text-h2">
                  The verdict
                </h2>
                <p className="mt-6 max-w-2xl text-body text-ink-700">{platform.verdict}</p>
                <p className="mt-6 font-display text-h1 font-medium text-ink-900">
                  {formatScore(platform.total)}
                  <span className="ml-2 font-sans text-caption font-normal text-ink-500">
                    out of 10
                  </span>
                </p>
                <DisclosureInline className="mt-8 max-w-3xl" />
                <div className="mt-6 flex flex-wrap gap-3">
                  <AffiliateLink affiliateKey={platform.affiliateKey} placement="verdict-footer">
                    Visit {platform.shortName}
                  </AffiliateLink>
                  <Link
                    href="/compare"
                    className="inline-flex h-11 items-center rounded-md border border-ink-900 px-5 text-body-s font-medium text-ink-900 transition-colors hover:bg-ink-900 hover:text-surface"
                  >
                    Compare with other services
                  </Link>
                </div>
              </section>

              {author ? (
                <div className="mt-14">
                  <AuthorBox author={author} />
                </div>
              ) : null}

              <Changelog entries={platform.changelog} />

              <div className="mt-10 space-y-3 border-t border-line pt-6">
                <LastVerified date={platform.lastVerified} />
                {platform.sources.length ? (
                  <div>
                    <Eyebrow className="mb-2">Sources</Eyebrow>
                    <ul className="space-y-1">
                      {platform.sources.map((s) => (
                        <li key={s.url}>
                          <a
                            href={s.url}
                            rel="nofollow noopener noreferrer"
                            target="_blank"
                            className="text-caption text-ink-500 underline decoration-ink-300 underline-offset-2 hover:text-ink-900"
                          >
                            {s.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
                <p className="text-caption text-ink-500">
                  Scores are computed by our{' '}
                  <Link
                    href="/how-we-review"
                    className="underline decoration-ink-300 underline-offset-2 hover:decoration-ink-900"
                  >
                    published rubric
                  </Link>
                  , not assigned by hand.
                </p>
              </div>
            </div>

            {/* Specs scroll past; the price box then stays in view for the rest
                of the review, which is long enough to need it. */}
            <aside className="space-y-10">
              <div>
                <h2 className="mb-4 font-sans text-h4 font-semibold text-ink-900">
                  Specifications
                </h2>
                <SpecTable platform={platform} />
              </div>
              <PriceBox
                platform={platform}
                placement="review-sidebar"
                compact
                className="hidden lg:sticky lg:top-28 lg:block"
              />
            </aside>
          </div>
        </article>
      </Container>

      {/* --------------------------------------------------- internal links */}
      {comparisons.length ? (
        <Section bordered className="mt-16">
          <Container>
            <SectionHeader
              eyebrow="Head to head"
              title={`How ${platform.shortName} compares`}
              action={<ArrowLink href="/compare">All comparisons</ArrowLink>}
            />
            <div className="grid gap-px bg-line md:grid-cols-3">
              {comparisons.map((c) => {
                const a = requirePlatform(c.platformA);
                const b = requirePlatform(c.platformB);
                return (
                  <Link
                    key={c.slug}
                    href={`/compare/${c.slug}`}
                    className="group bg-surface p-6 transition-colors hover:bg-surface-raised"
                  >
                    <h3 className="text-h4 font-semibold text-ink-900">
                      {a.shortName} against {b.shortName}
                    </h3>
                    <p className="tabular mt-3 text-caption text-ink-500">
                      {formatScore(a.total)} against {formatScore(b.total)}
                    </p>
                  </Link>
                );
              })}
            </div>
            {alternatives ? (
              <div className="mt-10">
                <ArrowLink href={`/alternatives/${alternatives.slug}`}>
                  {alternatives.title}
                </ArrowLink>
              </div>
            ) : null}
          </Container>
        </Section>
      ) : null}

      {posts.length ? (
        <Section bordered>
          <Container>
            <SectionHeader
              eyebrow="Related reading"
              title="More on how these services work"
              action={<ArrowLink href="/blog">All analysis</ArrowLink>}
            />
            <div className="border-t border-line">
              {posts.map((post) => (
                <ArticleRow
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  title={post.title}
                  category={post.category}
                  date={post.published}
                  image={post.hero}
                  imageAlt={post.heroAlt}
                />
              ))}
            </div>
          </Container>
        </Section>
      ) : (
        <Rule className="mt-20" />
      )}

      <JsonLd
        data={reviewJsonLd({
          platformName: platform.name,
          platformUrl: platform.website,
          slug: platform.slug,
          score: platform.total,
          verdict: platform.verdict,
          published: platform.published,
          modified: platform.updated,
          authorName: author?.name ?? 'Ahmad Raza Hassan',
        })}
      />
      <JsonLd data={faqJsonLd(platform.faq)} />
    </>
  );
}
