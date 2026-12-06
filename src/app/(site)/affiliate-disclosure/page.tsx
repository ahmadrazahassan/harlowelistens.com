import type { Metadata } from 'next';
import Link from 'next/link';
import { buildMetadata } from '@/lib/seo';
import { PolicyPage } from '@/components/layout/PolicyPage';
import { addressLine, brand } from '@/config/brand';
import {
  AFFILIATES,
  AMAZON_ASSOCIATES_STATEMENT,
  activePrograms,
  needsAmazonStatement,
} from '@/config/affiliates';
import { getPlatforms } from '@/lib/content';

export const metadata: Metadata = buildMetadata({
  title: 'Affiliate disclosure',
  description:
    'How Harlowe Listens makes money, which programs we participate in, and the specific mechanism that keeps commercial relationships out of our scores.',
  path: '/affiliate-disclosure',
});

export default function AffiliateDisclosurePage() {
  const active = activePrograms();
  const platforms = getPlatforms();
  const unpaid = platforms.filter((p) => {
    const entry = AFFILIATES[p.affiliateKey as keyof typeof AFFILIATES];
    return !entry || !entry.active;
  });

  return (
    <PolicyPage
      eyebrow="Disclosure"
      title="Affiliate disclosure"
      lead="Some links on this site earn us a commission. This page explains exactly how that works, what it does not affect, and how to check that claim yourself."
      effective="2026-09-06"
    >
      <h2>Who publishes this site</h2>
      <p>
        Harlowe Listens is published by {brand.legalName}, based in {addressLine}, and written and
        edited by Ahmad Raza Hassan. You can reach him at{' '}
        <a href={`mailto:${brand.email.editorial}`}>{brand.email.editorial}</a>.
      </p>

      <h2>How we make money</h2>
      <p>
        Affiliate commission is our only revenue. When you click a link to a merchant on this
        site and go on to subscribe, we may receive a payment from that merchant or from the
        network they use. The price you pay is unaffected.
      </p>
      <p>
        There is no advertising on this site. There is no sponsored content. No merchant has
        ever paid us to publish a review, to change a score, or to alter a ranking, and we
        will not accept such an arrangement.
      </p>

      <h2>Programs we participate in</h2>
      {active.length ? (
        <>
          <ul>
            {active.map((a) => (
              <li key={a.label}>
                {a.label}
                {a.network ? `, through ${a.network}` : ''}
              </li>
            ))}
          </ul>
          {needsAmazonStatement() ? (
            <p>
              <strong>{AMAZON_ASSOCIATES_STATEMENT}</strong>
            </p>
          ) : null}
        </>
      ) : (
        <p>
          <strong>
            We are not currently enrolled in any affiliate program, and no link on this site
            is earning commission today.
          </strong>{' '}
          Outbound links go directly to each merchant with no tracking attached. This page
          will be updated with the specific programs and networks on the day any application
          is approved, and the disclosure notices already shown throughout the site will
          become live rather than appearing for the first time.
        </p>
      )}

      <h2>How commission is kept out of the scores</h2>
      <p>
        Not by a promise. By a mechanism, and by an outcome you can check.
      </p>
      <p>
        The score on every review is computed in code from seven category scores using the
        weights published on our{' '}
        <Link href="/how-we-review">methodology page</Link>. Nobody types an overall score.
        Every category score is defended by at least one sentence in the review body, and a
        score cannot change without a dated entry in that page update history, which is
        published at the bottom of the review for anyone to read.
      </p>
      <p>
        The outcome test is simpler. {unpaid.length} of the {platforms.length} services we
        rank pay us nothing. Libby, a free public library app with no affiliate program and
        no possibility of one, ranks third on our list, above services that could pay us
        commission. If revenue set the order, that page would not exist.
      </p>

      <h2>How affiliate links are marked</h2>
      <p>Three layers of disclosure appear on every page carrying an affiliate link.</p>
      <ul>
        <li>
          An inline notice immediately above the first affiliate link on the page, never
          below it and never hidden inside a collapsed section.
        </li>
        <li>A site wide notice in the footer of every page.</li>
        <li>This page, linked from both of the above.</li>
      </ul>
      <p>
        Technically, every outbound partner link carries{' '}
        <code>rel=&quot;sponsored nofollow noopener&quot;</code>, opens in a new tab, and
        passes through a redirect that is excluded from search engine indexes. The merchant
        is told which site the click came from, never which page. We do not disguise, cloak,
        or shorten affiliate links to make them look like editorial ones.
      </p>

      <h2>What we pay for ourselves</h2>
      <p>
        Every subscription reviewed on this site was bought at full price with our own money.
        No merchant has given us a complimentary account, an extended trial, or early access,
        and no merchant is told that a review is in progress or shown a draft before
        publication.
      </p>

      <h2>Services with no affiliate program</h2>
      <p>
        We review and rank services regardless of whether they have an affiliate program, and
        such services can and do outrank services that pay us. Libby is the clearest example
        and it is deliberately prominent on this site for that reason.
      </p>

      <h2>Your rights under FTC guidance</h2>
      <p>
        This disclosure exists to comply with the Federal Trade Commission guides concerning
        the use of endorsements and testimonials in advertising, 16 CFR Part 255, which
        require material connections between a publisher and a merchant to be disclosed
        clearly and conspicuously. If you believe any disclosure on this site falls short of
        that standard, tell us at{' '}
        <a href={`mailto:${brand.email.editorial}`}>{brand.email.editorial}</a> and we will
        correct it.
      </p>

      <h2>Reporting an error</h2>
      <p>
        If a price, policy, or claim on this site is wrong, write to{' '}
        <a href={`mailto:${brand.email.corrections}`}>{brand.email.corrections}</a>. We aim to
        respond within {brand.responseTime}. Corrections are made on the page and recorded in
        its update history rather than made quietly. See our{' '}
        <Link href="/editorial-policy">editorial policy</Link> for how that works.
      </p>
    </PolicyPage>
  );
}
