import type { Metadata } from 'next';
import Link from 'next/link';
import { buildMetadata } from '@/lib/seo';
import { PolicyPage } from '@/components/layout/PolicyPage';
import { brand } from '@/config/brand';

export const metadata: Metadata = buildMetadata({
  title: 'Editorial policy',
  description:
    'Independence, sourcing standards, how we handle corrections, and the rules that decide what reaches a score. The commitments we hold ourselves to in public.',
  path: '/editorial-policy',
});

export default function EditorialPolicyPage() {
  return (
    <PolicyPage
      eyebrow="Policy"
      title="Editorial policy"
      lead="What we will and will not do, written down so you can hold us to it. This page describes practice rather than aspiration."
      effective="2026-09-06"
    >
      <h2>Independence</h2>
      <p>
        No merchant pays for coverage on this site. We do not accept sponsored reviews, paid
        placements, guest posts, link insertions, or any arrangement in which money changes
        what is published or where it ranks. We decline these requests without exception and
        we do not negotiate over them.
      </p>
      <p>
        Every subscription we review is bought at full price with our own money. Merchants
        are not told a review is in progress, are not sent drafts, and have no opportunity to
        respond before publication. They can write to us afterwards like anyone else.
      </p>

      <h2>How commercial relationships are separated from scores</h2>
      <p>
        The overall score on a review is computed in code from seven category scores using
        published weights. Nobody types an overall score, so nobody can adjust one.
      </p>
      <p>
        Category scores are set from recorded observations and defended in the review body. A
        score that cannot be defended in a sentence does not ship. Scores change only
        alongside a dated entry in the page update history.
      </p>
      <p>
        We also rank services that pay us nothing, and they sometimes outrank services that
        do. See the <Link href="/affiliate-disclosure">affiliate disclosure</Link> for the
        full arrangement and the specific test.
      </p>

      <h2>Sourcing</h2>
      <p>Every factual claim on this site comes from one of two places.</p>
      <ul>
        <li>
          A merchant published source, such as a pricing page or a terms of service document,
          linked from the review it appears on.
        </li>
        <li>
          A first hand observation recorded during testing, such as what happened when we
          cancelled or whether a download survived a signal loss.
        </li>
      </ul>
      <p>
        A figure that comes from neither is published as <strong>Not verified</strong>. We do
        not estimate, average, infer from a competitor, or carry a number over from a
        previous year. A confident wrong price is worse than an absent one, and the absent
        one is honest.
      </p>
      <p>
        Catalog sizes are publisher stated and are not independently audited anywhere in this
        industry. We publish them because readers ask, and we label them as an order of
        magnitude rather than a count.
      </p>

      <h2>Corrections</h2>
      <p>
        Write to <a href={`mailto:${brand.email.corrections}`}>{brand.email.corrections}</a>{' '}
        with the page, the claim, and what you believe is correct. We aim to respond within{' '}
        {brand.responseTime}.
      </p>
      <p>
        When we are wrong we fix the page and record the change in that page update history,
        with the date and what changed. We do not quietly edit and we do not delete pages to
        make an error disappear. Substantive corrections are noted at the point of the claim,
        not only in the log.
      </p>

      <h2>Updates and freshness</h2>
      <p>
        Pricing and plan details are rechecked every 60 days. Catalog figures and policy
        details are rechecked every 90 days. Every page shows both the date it was last
        updated and the date its figures were last verified, and when no verification pass
        has happened yet the page says exactly that rather than implying currency.
      </p>

      <h2>Use of AI</h2>
      <p>
        We use software to check consistency, validate that every figure on a page matches
        its source record, and catch style violations before publication. Editorial judgement,
        testing, scoring, and the words themselves are the responsibility of the desk, and
        every page is read by a person before it ships.
      </p>
      <p>
        We do not publish synthetic photographs of people presented as staff, synthetic
        screenshots of products, or fabricated user testimonials. Product screenshots are
        captured from the real product or omitted.
      </p>

      <h2>Logos and trademarks</h2>
      <p>
        The platform logos on this site are each merchant&rsquo;s own asset, taken from
        their public site or press kit and used nominatively, to identify the service being
        reviewed. We do not redraw, approximate, or generate a third party logo.
      </p>
      <p>
        Every logo appears in the merchant&rsquo;s own colours and is never recoloured. Where
        a merchant publishes its logo only in white, we show it on the background that
        merchant uses for it on its own site. All trademarks remain the property of their
        respective owners, and their appearance here is not an endorsement of Harlowe Listens by
        them, or of them by us beyond what the accompanying review says.
      </p>
      <p>
        Some reviews open with artwork from that merchant&rsquo;s own press kit, which
        merchants publish for editorial use. Each image carries a credit line and a link to
        the kit it came from. We leave out any press image that shows book covers, because
        covers belong to their publishers rather than to the platform.
      </p>
      <p>
        If you own one of these marks and would like its use here changed or removed, write
        to <a href={`mailto:${brand.email.press}`}>{brand.email.press}</a> and we will action
        it.
      </p>

      <h2>What we will not publish</h2>
      <ul>
        <li>Links to sites distributing copyrighted audiobooks without permission.</li>
        <li>Discount codes or offers we have not confirmed are live.</li>
        <li>Countdown timers, artificial scarcity, or urgency we have manufactured.</li>
        <li>Superlatives without arithmetic behind them.</li>
        <li>Press logos, awards, or endorsements we have not received.</li>
      </ul>

      <h2>Reader contact</h2>
      <p>
        We read everything sent to{' '}
        <a href={`mailto:${brand.email.editorial}`}>{brand.email.editorial}</a>. We cannot
        offer individual account support for any merchant, and we do not pass reader details
        to any merchant. See the <Link href="/privacy">privacy notice</Link> for what happens
        to anything you send us.
      </p>
    </PolicyPage>
  );
}
