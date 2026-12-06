import type { Metadata } from 'next';
import Link from 'next/link';
import { buildMetadata } from '@/lib/seo';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { Container, Eyebrow, Section, SectionHeader } from '@/components/primitives';
import { MethodDiagram } from '@/components/method/MethodDiagram';
import { CtaBand } from '@/components/commerce';
import { RUBRIC } from '@/lib/scoring';
import { getPlatforms } from '@/lib/content';
import { brand } from '@/config/brand';

export const metadata: Metadata = buildMetadata({
  title: 'How we review audiobook services',
  description:
    'Our full methodology. Seven weighted criteria, the testing protocol behind them, what earns a nine against a four, and how often every figure is reverified.',
  path: '/how-we-review',
});

const PROTOCOL = [
  {
    index: '001',
    title: 'Subscribe and pay',
    body: 'We buy every membership at full price on our own cards. No merchant provides us with an account, none of them is told a review is in progress, and no service sees a draft before publication.',
  },
  {
    index: '002',
    title: 'Listen and log',
    body: 'We listen across iOS, Android, CarPlay, and the web player, and record what breaks as it happens. Sync failures, search misses, and download problems are written down with the conditions that produced them.',
  },
  {
    index: '003',
    title: 'Read the terms',
    body: 'Someone reads the entire terms of service. Credit expiry, refund windows, renewal notices, and what you keep after cancelling all live in there, and none of it is on the pricing page.',
  },
  {
    index: '004',
    title: 'Score and publish',
    body: 'The rubric is applied to what we recorded. The total is a weighted mean computed in code, so it cannot be nudged. Every category score is defended in the review body.',
  },
] as const;

const BANDS = [
  { range: '9.0 to 9.9', label: 'Best in category', body: 'Clearly ahead of every competitor on this criterion, with no meaningful weakness. Rare, and never awarded on the strength of marketing claims.' },
  { range: '7.5 to 8.9', label: 'Strong', body: 'Does the job well with a known limitation that is stated in the review rather than glossed over.' },
  { range: '6.0 to 7.4', label: 'Adequate', body: 'Works, but a competitor does it noticeably better and the gap will be visible in ordinary use.' },
  { range: '4.0 to 5.9', label: 'Weak', body: 'A real problem that will affect a normal listener. Awarded only where the review body demonstrates the failure.' },
  { range: 'Below 4.0', label: 'Failing', body: 'Reserved for a criterion the service effectively does not deliver. Requires evidence, not an impression.' },
] as const;

export default function HowWeReviewPage() {
  const platforms = getPlatforms();

  return (
    <>
      <Container className="pt-10">
        <Breadcrumbs trail={[{ label: 'How we review', href: '/how-we-review' }]} />
        <header className="max-w-3xl">
          <Eyebrow className="mb-4">Methodology</Eyebrow>
          <h1 className="text-h1">How we review audiobook services.</h1>
          <p className="mt-5 text-lead text-ink-600">
            A review is only useful if the next one was produced the same way. Every service
            on this site goes through the protocol below, is scored against the same seven
            criteria, and gets a total that is computed rather than assigned.
          </p>
        </header>
      </Container>

      <Section>
        <Container>
          <SectionHeader eyebrow="The protocol" title="What we do before we score anything" />
          <div className="grid gap-10 border-t border-line pt-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {PROTOCOL.map((step, i) => (
              <div key={step.index}>
                <MethodDiagram step={i + 1} className="mb-7 h-20 w-20 text-ink-900" />
                <p className="tabular text-caption text-ink-400">{step.index}</p>
                <h3 className="mt-2 font-sans text-h4 font-semibold text-ink-900">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-body-s text-ink-500">{step.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section bordered>
        <Container>
          <SectionHeader
            eyebrow="The rubric"
            title="Seven criteria. One hundred points."
          />
          <div className="scroll-x -mx-[var(--gutter)] px-[var(--gutter)]" tabIndex={0} role="region" aria-label="The Harlowe Listens scoring rubric">
            <table className="w-full min-w-[640px] border-collapse">
              <caption className="sr-only">
                The seven scoring criteria, their weights, and what each one measures
              </caption>
              <thead>
                <tr className="border-b border-line-strong">
                  <th scope="col" className="w-16 py-3 pr-4 text-left text-eyebrow font-medium uppercase tracking-[0.14em] text-ink-500">
                    No
                  </th>
                  <th scope="col" className="w-64 py-3 pr-4 text-left text-eyebrow font-medium uppercase tracking-[0.14em] text-ink-500">
                    Criterion
                  </th>
                  <th scope="col" className="w-20 py-3 pr-4 text-left text-eyebrow font-medium uppercase tracking-[0.14em] text-ink-500">
                    Weight
                  </th>
                  <th scope="col" className="py-3 text-left text-eyebrow font-medium uppercase tracking-[0.14em] text-ink-500">
                    What it measures
                  </th>
                </tr>
              </thead>
              <tbody>
                {RUBRIC.map((entry) => (
                  <tr key={entry.key} className="border-b border-line">
                    <td className="tabular py-4 pr-4 align-top text-body-s text-ink-400">
                      {entry.index}
                    </td>
                    <th scope="row" className="py-4 pr-4 text-left align-top text-body-s font-semibold text-ink-900">
                      {entry.label}
                    </th>
                    <td className="tabular py-4 pr-4 align-top text-body-s font-medium text-ink-900">
                      {entry.weight}
                    </td>
                    <td className="py-4 align-top text-body-s text-ink-600">{entry.measures}</td>
                  </tr>
                ))}
                <tr>
                  <td />
                  <th scope="row" className="py-4 pr-4 text-left text-body-s font-semibold text-ink-900">
                    Total
                  </th>
                  <td className="tabular py-4 pr-4 text-body-s font-semibold text-ink-900">100</td>
                  <td className="py-4 text-body-s text-ink-600">
                    The published score is the weighted mean of the seven, on the same zero to
                    ten scale, rounded to one decimal.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </Container>
      </Section>

      <Section bordered>
        <Container>
          <SectionHeader eyebrow="Bands" title="What earns a nine, and what earns a four" />
          <dl className="max-w-3xl">
            {BANDS.map((band) => (
              <div key={band.range} className="grid gap-2 border-b border-line py-5 first:border-t sm:grid-cols-[140px_1fr] sm:gap-8">
                <dt className="tabular text-body-s font-semibold text-ink-900">
                  {band.range}
                  <span className="mt-0.5 block text-caption font-normal text-ink-500">
                    {band.label}
                  </span>
                </dt>
                <dd className="text-body-s text-ink-600">{band.body}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-12 max-w-3xl">
            <h3 className="text-h3">Three rules the scores obey</h3>
            <ul className="mt-5 space-y-3 text-body-s text-ink-700">
              <li>No platform scores ten in any category. Nothing in this category is finished.</li>
              <li>
                No platform scores below four unless the review body demonstrates the failure.
                A low score has to be argued, not asserted.
              </li>
              <li>
                Scores change only alongside a dated entry in that page update history, which
                is published at the bottom of every review.
              </li>
            </ul>
          </div>
        </Container>
      </Section>

      <Section bordered>
        <Container>
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <h2 className="text-h2">How facts are handled</h2>
              <p className="mt-5 text-body text-ink-600">
                Every figure on this site traces to a merchant published source or to a first
                hand observation, and both carry a date. A number we cannot trace is published
                as <strong>Not verified</strong> rather than estimated, averaged, or carried
                over from a similar service.
              </p>
              <p className="mt-4 text-body text-ink-600">
                This is why some cells in our tables read differently from what you see
                elsewhere. It is not an oversight. Publishing a confident wrong price is worse
                than publishing no price.
              </p>
              <p className="mt-4 text-body-s text-ink-500">
                {platforms.filter((p) => p.lastVerified === null).length} of {platforms.length}{' '}
                services on this site are currently awaiting a first party verification pass,
                and every page that shows their figures says so.
              </p>
            </div>
            <div>
              <h2 className="text-h2">How often we recheck</h2>
              <dl className="mt-6">
                {[
                  ['Pricing and plans', 'Every 60 days'],
                  ['Catalog figures', 'Every 90 days'],
                  ['Policy and terms', 'Every 90 days'],
                  ['Full retest and rescore', 'Annually, or on a material change'],
                ].map(([label, cadence]) => (
                  <div key={label} className="flex items-baseline justify-between gap-6 border-b border-line py-3.5 first:border-t">
                    <dt className="text-body-s text-ink-700">{label}</dt>
                    <dd className="text-body-s font-medium text-ink-900">{cadence}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-6 text-body-s text-ink-600">
                Found something out of date? Tell us at{' '}
                <a
                  href={`mailto:${brand.email.corrections}`}
                  className="underline decoration-ink-300 underline-offset-2 hover:decoration-ink-900"
                >
                  {brand.email.corrections}
                </a>{' '}
                and read our{' '}
                <Link
                  href="/editorial-policy"
                  className="underline decoration-ink-300 underline-offset-2 hover:decoration-ink-900"
                >
                  correction policy
                </Link>
                .
              </p>
            </div>
          </div>
        </Container>
      </Section>

      <Section bordered>
        <Container>
          <div className="max-w-3xl">
            <h2 className="text-h2">What the rubric deliberately ignores</h2>
            <p className="mt-5 text-body text-ink-600">
              Brand, marketing, app store ratings, unevidenced catalog claims, press releases,
              and anything a merchant tells us directly. None of those inputs reach a score.
            </p>
            <p className="mt-4 text-body text-ink-600">
              Commercial relationships are also excluded, and there is a straightforward test
              of whether that is true. Libby has no affiliate program and pays us nothing. It
              ranks third on our list, above two services that do pay commission. If money
              decided the order, it would not appear at all.
            </p>
            <p className="mt-6 text-body-s text-ink-500">
              Read the full{' '}
              <Link
                href="/affiliate-disclosure"
                className="underline decoration-ink-300 underline-offset-2 hover:decoration-ink-900"
              >
                affiliate disclosure
              </Link>{' '}
              for how we make money.
            </p>
          </div>
        </Container>
      </Section>

      <CtaBand
        statement="See the rubric applied."
        href="/reviews"
        label="Read the reviews"
        secondaryHref="/editorial-policy"
        secondaryLabel="Editorial policy"
      />
    </>
  );
}
