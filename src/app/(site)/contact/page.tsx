import type { Metadata } from 'next';
import Link from 'next/link';
import { buildMetadata } from '@/lib/seo';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { Container, Eyebrow, Section } from '@/components/primitives';
import { ArrowUpRight } from '@/components/icons';
import { addressLines, brand } from '@/config/brand';
import { ContactForm } from './ContactForm';

export const metadata: Metadata = buildMetadata({
  title: 'Contact Harlowe Listens',
  description:
    'Report an error, ask an editorial question, or reach the desk. Our postal address, the email addresses that go where, and a form that actually delivers.',
  path: '/contact',
});

export default function ContactPage() {
  return (
    <>
      <Container className="pt-10">
        <Breadcrumbs trail={[{ label: 'Contact', href: '/contact' }]} />

        <div className="flex items-start justify-between gap-8">
          <h1 className="font-display text-display-1 font-medium uppercase leading-[0.95] tracking-[-0.035em]">
            Tell us
            <br />
            what we got wrong
          </h1>
          <ArrowUpRight size={72} className="mt-3 hidden shrink-0 text-ink-900 md:block" />
        </div>
        <hr className="mt-10 border-0 border-t border-line-strong" />
      </Container>

      <Container className="mt-12">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-1">
            <div>
              <Eyebrow className="mb-4">Based in</Eyebrow>
              <address className="not-italic text-body-s text-ink-700">
                <span className="block">{brand.legalName}</span>
                {addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
            </div>

            <div>
              <Eyebrow className="mb-4">Email</Eyebrow>
              <dl className="space-y-3">
                {[
                  ['Corrections', brand.email.corrections],
                  ['Editorial', brand.email.editorial],
                  ['Press', brand.email.press],
                  ['Privacy', brand.email.privacy],
                ].map(([label, address]) => (
                  <div key={address}>
                    <dt className="text-caption text-ink-500">{label}</dt>
                    <dd>
                      <a
                        href={`mailto:${address}`}
                        className="text-body-s text-ink-900 underline decoration-ink-300 underline-offset-4 hover:decoration-ink-900"
                      >
                        {address}
                      </a>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div>
              <Eyebrow className="mb-4">Response time</Eyebrow>
              <p className="text-body-s text-ink-700">
                We read everything and reply within {brand.responseTime}. Corrections are
                prioritised, and when we are wrong we fix the page and log the change in its
                update history rather than editing quietly.
              </p>
              <Link
                href="/editorial-policy"
                className="mt-4 inline-block text-caption text-ink-900 underline decoration-ink-300 underline-offset-4 hover:decoration-ink-900"
              >
                Read the correction policy
              </Link>
            </div>

            <div>
              <Eyebrow className="mb-4">What we cannot help with</Eyebrow>
              <p className="text-body-s text-ink-500">
                We are not any of the services we review, so we cannot access your account,
                process a refund, or cancel a subscription for you. For those, contact the
                merchant directly.
              </p>
            </div>
          </div>

          <div>
            <Eyebrow className="mb-6">Send a message</Eyebrow>
            <ContactForm />
          </div>
        </div>
      </Container>

      <Section className="pb-24">
        <Container>
          <hr className="border-0 border-t border-line" />
          <p className="mt-6 max-w-2xl text-caption text-ink-500">
            We do not accept sponsored posts, guest articles, link insertions, or paid
            placement of any kind, and we do not reply to those requests. See our{' '}
            <Link
              href="/editorial-policy"
              className="underline decoration-ink-300 underline-offset-2 hover:decoration-ink-900"
            >
              editorial policy
            </Link>
            .
          </p>
        </Container>
      </Section>
    </>
  );
}
