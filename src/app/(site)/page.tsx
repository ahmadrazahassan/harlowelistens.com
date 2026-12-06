import Link from 'next/link';
import type { Metadata } from 'next';
import { buildMetadata, itemListJsonLd } from '@/lib/seo';
import { site } from '@/config/site';
import { getAuthor, getPlatforms, getPosts, getComparisons, requirePlatform } from '@/lib/content';
import { RUBRIC, formatScore } from '@/lib/scoring';
import { formatDate } from '@/lib/utils';
import {
  ArrowLink,
  ButtonLink,
  Container,
  Section,
  SectionHeader,
} from '@/components/primitives';
import { ArticleRow } from '@/components/editorial';
import {
  ListenerGuide,
  LogoPriceTile,
  PriceTable,
  RankedCard,
} from '@/components/platform';
import { LogoTile } from '@/components/platform/PlatformMark';
import { DisclosureInline } from '@/components/commerce';
import { MethodDiagram } from '@/components/method/MethodDiagram';
import { Newsletter } from '@/components/forms/Newsletter';
import { JsonLd } from '@/components/seo/JsonLd';
import { ArrowRight } from '@/components/icons';

export const metadata: Metadata = buildMetadata({
  title: 'The best audiobook services of 2026, tested and ranked',
  description: site.defaultDescription,
  path: '/',
});

const METHOD = [
  {
    title: 'Subscribe and pay',
    body: 'We buy every membership at full price on our own cards. No merchant gives us an account and none of them knows we are testing.',
  },
  {
    title: 'Listen and log',
    body: 'We listen across iOS, Android, CarPlay, and the web player, and write down what breaks as it happens.',
  },
  {
    title: 'Read the terms',
    body: 'Someone reads the whole terms of service. Credit expiry, refund windows, and what you keep after cancelling all live in there.',
  },
  {
    title: 'Score and publish',
    body: 'Seven criteria, weights that sum to one hundred, applied to what we recorded. The arithmetic decides the order.',
  },
] as const;

export default function HomePage() {
  const platforms = getPlatforms();
  const posts = getPosts().slice(0, 4);
  const comparisons = getComparisons().slice(0, 4);
  const author = getAuthor(platforms[0]?.author ?? '');
  const updated = platforms.map((p) => p.updated).sort().at(-1);

  return (
    <>
      {/* ------------------------------------------------------------ hero */}
      <section className="border-b border-line">
        <Container className="pt-12 pb-14 lg:pt-16 lg:pb-20">
          <div>
            <div className="max-w-3xl">
              <p className="text-body-s text-ink-600">
                {updated ? <>Updated {formatDate(updated)}</> : null}
                {author ? (
                  <>
                    {updated ? ', by ' : 'By '}
                    <Link
                      href="/about"
                      className="font-medium text-ink-900 underline decoration-ink-300 underline-offset-4 hover:decoration-ink-900"
                    >
                      {author.name}
                    </Link>
                  </>
                ) : null}
              </p>
              <h1 className="mt-4 font-display text-display-2 font-medium">
                The best audiobook services of 2026
              </h1>
              <p className="mt-5 max-w-2xl text-lead text-ink-600">
                We pay for every membership ourselves, listen for weeks, and read the
                terms. Here is what each one really costs, and who it suits.
              </p>
            </div>
          </div>

          <h2 className="sr-only">Prices at a glance</h2>
          <ul className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 md:mt-12 md:grid-cols-3 xl:grid-cols-4">
            {platforms.map((platform, i) => (
              <li key={platform.slug}>
                <LogoPriceTile
                  platform={platform}
                  rank={i + 1}
                  href={`#${platform.slug}`}
                />
              </li>
            ))}
            <li>
              <Link
                href="#prices"
                className="group flex h-full min-h-40 flex-col justify-between rounded-xl bg-ink-900 p-4 text-surface transition-colors duration-[140ms] hover:bg-ink-800 sm:min-h-48 sm:p-5"
              >
                <span className="font-display text-h4 font-medium sm:text-h3">
                  Every plan and price, side by side
                </span>
                <span className="mt-6 inline-flex items-center gap-2 text-body-s font-medium text-lime-300">
                  Compare prices
                  <ArrowRight
                    size={17}
                    className="transition-transform duration-[140ms] group-hover:translate-x-0.5"
                  />
                </span>
              </Link>
            </li>
          </ul>
          <p className="mt-6 text-caption text-ink-500">
            Logos are the property of their respective owners and appear here to identify
            the services we review. Prices are in US dollars.
          </p>
        </Container>
      </section>

      {/* -------------------------------------------------------- rankings */}
      <Section id="rankings" aria-labelledby="rankings-title" className="scroll-mt-20">
        <Container>
          <SectionHeader
            id="rankings-title"
            title="Our rankings, in full"
            action={<ArrowLink href="/how-we-review">How we score</ArrowLink>}
            className="mb-6"
          />
          <DisclosureInline className="mb-8 max-w-3xl" />
          <ol className="space-y-6">
            {platforms.map((platform, i) => (
              <li key={platform.slug}>
                <RankedCard platform={platform} rank={i + 1} placement="home-ranking" />
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      {/* ---------------------------------------------------------- prices */}
      <Section
        bordered
        id="prices"
        aria-labelledby="prices-title"
        className="scroll-mt-20 bg-surface-raised"
      >
        <Container>
          <SectionHeader
            id="prices-title"
            title="Every price, side by side"
            action={<ArrowLink href="/blog/audiobook-prices-compared">How prices compare</ArrowLink>}
            className="mb-4"
          />
          <p className="mb-8 max-w-2xl text-body-s text-ink-600">
            One row per plan. A credit buys one audiobook of any length, so the last column
            is what a book really costs on a credit plan.
          </p>
          <PriceTable platforms={platforms} />
          <p className="mt-4 text-caption text-ink-500">
            Figures marked Not verified have not yet been confirmed on the merchant&rsquo;s
            own pricing page. We would rather say so than guess.
          </p>
        </Container>
      </Section>

      {/* -------------------------------------------------- listener guide */}
      <Section bordered aria-labelledby="guide-title">
        <Container>
          <SectionHeader
            id="guide-title"
            title="Which one fits how you listen"
            className="mb-4"
          />
          <p className="mb-8 max-w-2xl text-body-s text-ink-600">
            The best service depends on how many books you finish and whether you want to
            keep them. Find the line that sounds like you.
          </p>
          <ListenerGuide platforms={platforms} />
        </Container>
      </Section>

      {/* ---------------------------------------------------- how we test */}
      <Section bordered aria-labelledby="method-title">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
            <div>
              <h2 id="method-title" className="text-h2">
                We score every service the same way.
              </h2>
              <p className="mt-6 max-w-lg text-body text-ink-600">
                A review is only useful if the next one was produced the same way. We run a
                fixed protocol on every service, apply one published rubric to the results,
                and let the arithmetic decide the order.
              </p>
              <ButtonLink href="/how-we-review" variant="secondary" className="mt-7">
                Read the methodology
              </ButtonLink>
            </div>
            <dl className="rounded-xl border border-line bg-surface-elevated px-5 py-2 md:px-6">
              {RUBRIC.map((entry) => (
                <div
                  key={entry.key}
                  className="flex items-baseline justify-between gap-6 border-b border-line py-3 last:border-0"
                >
                  <dt className="text-body-s text-ink-700">{entry.label}</dt>
                  <dd className="tabular text-body-s font-semibold text-ink-900">
                    {entry.weight}%
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <ol className="mt-16 grid gap-10 border-t border-line pt-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {METHOD.map((step, i) => (
              <li key={step.title}>
                <MethodDiagram step={i + 1} className="mb-6 h-16 w-16 text-ink-900" />
                <h3 className="font-sans text-h4 font-semibold text-ink-900">
                  <span className="tabular mr-2 text-ink-400">{i + 1}.</span>
                  {step.title}
                </h3>
                <p className="mt-2.5 text-body-s text-ink-500">{step.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      {/* ----------------------------------------------- head to head ---- */}
      {comparisons.length ? (
        <Section bordered aria-labelledby="compare-title">
          <Container>
            <SectionHeader
              id="compare-title"
              title="Head to head"
              action={<ArrowLink href="/compare">All comparisons</ArrowLink>}
            />
            <ul className="grid gap-4 md:grid-cols-2">
              {comparisons.map((c) => {
                const a = requirePlatform(c.platformA);
                const b = requirePlatform(c.platformB);
                return (
                  <li key={c.slug}>
                    <Link
                      href={`/compare/${c.slug}`}
                      className="group flex h-full flex-col rounded-xl border border-line bg-surface-elevated p-5 transition-colors duration-[140ms] hover:border-ink-900 md:p-6"
                    >
                      <span className="grid grid-cols-[1fr_auto_1fr] items-center gap-3">
                        {[a, b].map((p, idx) => (
                          <LogoTile
                            key={p.slug}
                            slug={p.slug}
                            name={p.name}
                            decorative
                            fill={0.5}
                            className={
                              'h-20 w-full rounded-lg border border-line ' +
                              (idx === 1 ? 'col-start-3' : '')
                            }
                          />
                        ))}
                        <span
                          aria-hidden="true"
                          className="col-start-2 row-start-1 font-display text-body-s font-medium text-ink-400"
                        >
                          vs
                        </span>
                      </span>
                      <span className="mt-5 block font-display text-h4 font-medium text-ink-900 group-hover:underline underline-offset-4">
                        {c.title}
                      </span>
                      <span className="tabular mt-2 block text-caption text-ink-500">
                        {a.shortName} {formatScore(a.total)}, {b.shortName}{' '}
                        {formatScore(b.total)}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </Container>
        </Section>
      ) : null}

      {/* --------------------------------------------------- latest work */}
      {posts.length ? (
        <Section bordered aria-labelledby="latest-title">
          <Container>
            <SectionHeader
              id="latest-title"
              title="Guides for listeners"
              action={<ArrowLink href="/blog">All guides</ArrowLink>}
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
      ) : null}

      {/* ------------------------------------------------------ newsletter */}
      <section className="bg-surface-inverse text-surface">
        <Container className="py-16 lg:py-20">
          <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-center lg:gap-16">
            <div>
              <h2 className="font-display text-h2 font-medium">
                Know when a price changes.
              </h2>
              <p className="mt-4 max-w-lg text-body-s text-surface/70">
                One email when a service changes its pricing, its credit terms, or what you
                keep after cancelling. Nothing else.
              </p>
            </div>
            <div className="rounded-xl bg-surface p-5 text-ink-900 md:p-6">
              <Newsletter />
            </div>
          </div>
        </Container>
      </section>

      <JsonLd
        data={itemListJsonLd(
          platforms.map((p) => ({ name: p.name, path: `/reviews/${p.slug}` })),
          'The best audiobook services of 2026, ranked by Harlowe Listens',
        )}
      />
    </>
  );
}
