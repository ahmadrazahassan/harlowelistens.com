import type { Metadata } from 'next';
import Link from 'next/link';
import { buildMetadata } from '@/lib/seo';
import { PolicyPage } from '@/components/layout/PolicyPage';
import { addressLine, brand } from '@/config/brand';

export const metadata: Metadata = buildMetadata({
  title: 'Terms of use',
  description:
    'The terms that govern use of this site, what our reviews are and are not, intellectual property, disclaimers, and the governing law that applies.',
  path: '/terms',
});

export default function TermsPage() {
  return (
    <PolicyPage
      eyebrow="Legal"
      title="Terms of use"
      lead="Short, readable, and written to be understood rather than to be survived. Using this site means you accept them."
      effective="2026-09-06"
    >
      <h2>Who these terms are with</h2>
      <p>
        This site is operated by {brand.legalName}, based in {addressLine}. In these terms,
        we and us mean that publication, and you means anyone using the site.
      </p>

      <h2>What our reviews are</h2>
      <p>
        Editorial opinion, formed by applying a published rubric to observations we recorded
        during testing, together with facts drawn from merchant published sources. They are
        provided for general information.
      </p>
      <p>
        They are not financial advice, they are not a recommendation tailored to your
        circumstances, and they are not a guarantee that any service will behave for you as it
        behaved for us. Prices, catalogs, and terms change without notice, and the date we
        last verified a figure is shown on every page for exactly that reason. Check the
        merchant before you subscribe.
      </p>

      <h2>Accuracy and the limits of it</h2>
      <p>
        We take reasonable care to be accurate, we publish our sources, and we correct
        mistakes promptly when they are reported. See our{' '}
        <Link href="/editorial-policy">editorial policy</Link>.
      </p>
      <p>
        Even so, the site is provided as is. To the fullest extent permitted by law we
        disclaim all warranties, express or implied, including merchantability, fitness for a
        particular purpose, and non infringement, and we do not warrant that the site will be
        uninterrupted, error free, or current at any given moment.
      </p>

      <h2>Third party sites</h2>
      <p>
        This site links to merchants and other third parties. We do not control those sites,
        we are not responsible for their content, their pricing, their terms, or their
        handling of your data, and a link is not an endorsement beyond what the accompanying
        review says. Read their terms before you buy anything.
      </p>

      <h2>Affiliate relationships</h2>
      <p>
        Some outbound links may earn us a commission. This is disclosed inline on every page
        carrying such a link, in the footer of every page, and in full on our{' '}
        <Link href="/affiliate-disclosure">affiliate disclosure</Link>. The price you pay is
        unaffected, and commission does not influence our scores.
      </p>

      <h2>Intellectual property</h2>
      <p>
        The text, scoring rubric, comparison tables, design, and code on this site belong to{' '}
        {brand.legalName} and are protected by copyright. You may quote a short extract with
        clear attribution and a link back to the page it came from.
      </p>
      <p>
        You may not republish substantial portions of the site, reproduce our reviews or
        tables in whole or in part on another site, or use this content to train a machine
        learning model, without written permission. Trade marks, product names, and logos
        belonging to the services we review remain the property of their owners and appear
        here for identification only.
      </p>

      <h2>Acceptable use</h2>
      <p>
        Do not attempt to disrupt the site, gain unauthorised access to it, scrape it at a
        rate that degrades it for others, or use it for anything unlawful. We may restrict
        access where necessary to protect the site.
      </p>

      <h2>Limitation of liability</h2>
      <p>
        To the fullest extent permitted by law, we are not liable for indirect, incidental,
        consequential, or punitive damages arising from your use of this site, or for any
        decision you make on the basis of it, including a subscription purchase that does not
        meet your expectations. Nothing here limits liability that cannot lawfully be limited.
      </p>

      <h2>Changes</h2>
      <p>
        We may update these terms. The effective date above will change and continued use of
        the site after that date means you accept the revised version.
      </p>

      <h2>Governing law</h2>
      <p>
        These terms are governed by the laws of {brand.jurisdiction}, without regard to its
        conflict of laws rules, and the state and federal courts located in{' '}
        {brand.address.city}, {brand.address.region} have exclusive jurisdiction over any
        dispute arising from them.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about these terms go to{' '}
        <a href={`mailto:${brand.email.editorial}`}>{brand.email.editorial}</a>, or use the{' '}
        <Link href="/contact">contact page</Link>.
      </p>
    </PolicyPage>
  );
}
