import type { Metadata } from 'next';
import Link from 'next/link';
import { buildMetadata } from '@/lib/seo';
import { PolicyPage } from '@/components/layout/PolicyPage';
import { addressLine, brand } from '@/config/brand';
import { analyticsDomain } from '@/config/site';

export const metadata: Metadata = buildMetadata({
  title: 'Privacy notice',
  description:
    'What Harlowe Listens collects, what it does not, how affiliate links work from a data perspective, and how California residents can exercise their rights under the CCPA and CPRA.',
  path: '/privacy',
});

export default function PrivacyPage() {
  return (
    <PolicyPage
      eyebrow="Legal"
      title="Privacy notice"
      lead="This site collects very little, sets no advertising cookies of its own, and does not sell anything about you. Here is the detail."
      effective="2026-09-06"
    >
      <h2>Who we are</h2>
      <p>
        {brand.legalName}, {addressLine}. Privacy questions go to{' '}
        <a href={`mailto:${brand.email.privacy}`}>{brand.email.privacy}</a>.
      </p>

      <h2>What we collect</h2>
      <h3>Analytics</h3>
      {analyticsDomain ? (
        <>
          <p>
            We use Plausible, a cookieless, privacy preserving analytics service. It records
            aggregate page views, referring sites, approximate country, browser, and device
            type. It does not set a cookie, does not build a profile, does not follow you to
            other sites, and does not store your IP address in a form that identifies you.
          </p>
          <p>
            We also record which merchant links are clicked and where on the page they sat,
            so we know which comparisons are useful. That record contains the merchant and
            the placement. It contains nothing about you.
          </p>
        </>
      ) : (
        <p>
          We do not run any analytics on this site at the moment. If that changes, this
          section will name the service and what it records before it goes live.
        </p>
      )}

      <h3>Newsletter</h3>
      <p>
        If you subscribe we store your email address and the timestamp of your confirmation,
        and nothing else. Subscription is double opt in, so the address is only added after
        you confirm it. Every email carries a one click unsubscribe link. We do not sell,
        rent, or share the list.
      </p>

      <h3>Contact form</h3>
      <p>
        We receive whatever you type, plus your email address so we can reply. Messages are
        kept for as long as needed to resolve the matter and are deleted within 24 months.
      </p>

      <h3>Server logs</h3>
      <p>
        Our host retains standard request logs, including IP addresses, for a short period for
        security and abuse prevention. We do not use those logs for analytics or profiling.
      </p>

      <h2>What we do not collect</h2>
      <ul>
        <li>No advertising or tracking cookies of our own.</li>
        <li>No cross site tracking pixels, and no social media embeds.</li>
        <li>No account, no password, and no payment information. We sell nothing.</li>
        <li>
          No sensitive personal information as defined by California law, and no data
          knowingly collected from anyone under 16.
        </li>
      </ul>

      <h2>Affiliate links</h2>
      <p>
        When you click an outbound link to a merchant, that merchant or its affiliate network
        may set a cookie on their own site to attribute a later subscription to us. That
        happens on their domain and under their privacy policy, not ours. We receive only
        aggregate reporting: how many people subscribed, never who.
      </p>
      <p>
        Our redirect passes no personal information to the merchant and sends no referrer. See
        the <Link href="/affiliate-disclosure">affiliate disclosure</Link> for the commercial
        side of that arrangement.
      </p>

      <h2>Browser storage</h2>
      <p>
        The site may store a small amount of information in your browser to remember interface
        preferences such as a chosen filter. It stays on your device, is never transmitted to
        us, and clearing your browser data removes it.
      </p>

      <h2>Sharing</h2>
      <p>
        We do not sell personal information and we do not share it for cross context
        behavioural advertising, as those terms are defined under California law. We share
        data only with the service providers who host the site, deliver our email, and provide
        analytics, and only to the extent needed to run those functions.
      </p>

      <h2>Your California privacy rights</h2>
      <p>
        Under the California Consumer Privacy Act as amended by the California Privacy Rights
        Act, California residents have the right to know what personal information we hold,
        the right to delete it, the right to correct it, the right to opt out of sale or
        sharing, and the right not to be discriminated against for exercising any of them.
      </p>
      <p>
        We do not sell or share personal information, so there is nothing to opt out of. To
        exercise any other right, email{' '}
        <a href={`mailto:${brand.email.privacy}`}>{brand.email.privacy}</a> with the word
        Privacy in the subject line. We will verify your request by replying to the address on
        file and respond within 45 days. Using these rights costs nothing and changes nothing
        about the service you receive.
      </p>

      <h2>Other US state rights</h2>
      <p>
        Residents of other states with comprehensive privacy laws, including Colorado,
        Connecticut, Virginia, Utah, and Texas, have comparable rights of access, correction,
        deletion, and portability. Use the same address and we will handle the request the
        same way.
      </p>

      <h2>Retention</h2>
      <p>
        Newsletter addresses are kept until you unsubscribe. Contact messages are deleted
        within 24 months. Aggregate analytics contain no personal information and are kept
        indefinitely.
      </p>

      <h2>Changes</h2>
      <p>
        If this notice changes materially we will update the effective date above and describe
        the change on this page. We will not apply a material change retroactively to
        information already collected without telling you.
      </p>
    </PolicyPage>
  );
}
