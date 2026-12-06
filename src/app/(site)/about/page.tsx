import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { buildMetadata, personJsonLd } from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { Container, Eyebrow, Section, SectionHeader } from '@/components/primitives';
import { Avatar } from '@/components/editorial';
import { CtaBand } from '@/components/commerce';
import { ArrowUpRight } from '@/components/icons';
import { addressLines, brand } from '@/config/brand';
import { getAuthors, getPlatforms, getPosts } from '@/lib/content';

export const metadata: Metadata = buildMetadata({
  title: 'About Harlowe Listens',
  description:
    'Who we are, how we pay for the subscriptions we review, how we make money, and why a free library app outranks two services that pay us commission.',
  path: '/about',
});

export default function AboutPage() {
  const authors = getAuthors();
  const platforms = getPlatforms();
  const posts = getPosts();

  return (
    <>
      <Container className="pt-10">
        <Breadcrumbs trail={[{ label: 'About', href: '/about' }]} />

        <div className="flex items-start justify-between gap-8">
          <h1 className="max-w-4xl font-display text-display-2 font-medium">
            We buy the subscriptions, read the terms, and publish the numbers.
          </h1>
          <ArrowUpRight size={56} className="mt-2 hidden shrink-0 text-ink-900 md:block" />
        </div>
        <hr className="mt-10 border-0 border-t border-line-strong" />
      </Container>

      <Container className="mt-12">
        <figure>
          <div className="relative aspect-[21/9] w-full overflow-hidden rounded-2xl bg-surface-sunken">
            <Image
              src="/images/about/test-bench.avif"
              alt="Six pairs of over ear headphones lined up in a row on a flat grey ground"
              fill
              priority
              sizes="(max-width: 1440px) 100vw, 1440px"
              className="object-cover"
            />
          </div>
          <figcaption className="mt-2.5 text-caption text-ink-500">
            The reference set we test playback against.
          </figcaption>
        </figure>
      </Container>

      <Section>
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
            <div>
              <Eyebrow className="mb-4">The publication</Eyebrow>
              <h2 className="text-h2">What Harlowe Listens is</h2>
            </div>
            <div className="space-y-4 text-body text-ink-600">
              <p>
                Harlowe Listens is a small US publication that reviews audiobook platforms. We
                subscribe to every service we cover, at full price, on our own cards. No
                merchant provides us with an account, none is told a review is in progress,
                and none sees a draft before publication.
              </p>
              <p>
                We score each service against{' '}
                <Link
                  href="/how-we-review"
                  className="text-ink-900 underline decoration-ink-300 underline-offset-4 hover:decoration-ink-900"
                >
                  seven weighted criteria
                </Link>{' '}
                that are published in full, and the overall score is computed in code from
                those seven rather than assigned by hand. When a score changes, the reason is
                written down and dated on the page it affects.
              </p>
              <p>
                Every number we publish traces to a merchant source or to something we
                observed ourselves, and both carry a date. Anything we cannot trace is
                published as <strong>Not verified</strong> rather than estimated.
              </p>
            </div>
          </div>

          <dl className="mt-16 grid gap-px border-t border-line bg-line sm:grid-cols-3">
            {[
              ['Services tracked', String(platforms.length)],
              ['Weighted criteria', '7'],
              ['Pieces published', String(platforms.length + posts.length)],
            ].map(([label, value]) => (
              <div key={label} className="bg-surface pt-8 sm:px-6">
                <dt className="text-caption text-ink-500">{label}</dt>
                <dd className="tabular mt-2 font-display text-h1 font-medium text-ink-900">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </Section>

      <Section bordered>
        <Container>
          <SectionHeader eyebrow="The desk" title="Who writes this" />
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {authors.map((author) => (
              <article key={author.slug} id={author.slug} className="scroll-mt-28">
                <Avatar author={author} size={64} />
                <h3 className="mt-5 font-display text-h3 font-medium text-ink-900">
                  {author.name}
                </h3>
                <p className="mt-1 text-caption text-ink-500">{author.role}</p>
                <p className="mt-4 text-body-s text-ink-700">{author.bio}</p>
                {author.credentials.length ? (
                  <ul className="mt-4 space-y-1.5 border-t border-line pt-4">
                    {author.credentials.map((c) => (
                      <li key={c} className="text-caption text-ink-500">
                        {c}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </article>
            ))}
          </div>
          <p className="mt-10 max-w-2xl text-body-s text-ink-500">
            Harlowe Listens launched in {brand.established} and is written and edited by one person
            in {brand.address.city}. As the masthead grows, every name added here will be a
            real one with a real profile. We do not publish invented bylines or synthetic
            author photographs.
          </p>
        </Container>
      </Section>

      <Section bordered>
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
            <div>
              <Eyebrow className="mb-4">Money</Eyebrow>
              <h2 className="text-h2">How we make money</h2>
            </div>
            <div className="space-y-4 text-body text-ink-600">
              <p>
                Some links on this site are affiliate links, which means we may earn a
                commission if you subscribe after clicking one. That is the whole business
                model. There is no advertising, no sponsored content, and no paid placement.
              </p>
              <p>
                Commissions do not influence scores, and there is a straightforward test of
                whether that claim is true. Libby has no affiliate program and pays us
                nothing. It ranks third on our list, above two services that do pay us. If
                money set the order, it would not be on the site at all.
              </p>
              <p>
                <Link
                  href="/affiliate-disclosure"
                  className="text-ink-900 underline decoration-ink-300 underline-offset-4 hover:decoration-ink-900"
                >
                  Read the full affiliate disclosure
                </Link>{' '}
                for which programs we participate in and how the separation works in
                practice.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      <Section bordered>
        <Container>
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <Eyebrow className="mb-4">Published by</Eyebrow>
              <p className="text-body-s text-ink-700">{brand.legalName}</p>
            </div>
            <div>
              <Eyebrow className="mb-4">Address</Eyebrow>
              <address className="not-italic text-body-s text-ink-700">
                {addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
            </div>
            <div>
              <Eyebrow className="mb-4">Editorial</Eyebrow>
              <a
                href={`mailto:${brand.email.editorial}`}
                className="text-body-s text-ink-700 underline decoration-ink-300 underline-offset-4 hover:decoration-ink-900"
              >
                {brand.email.editorial}
              </a>
            </div>
            <div>
              <Eyebrow className="mb-4">Corrections</Eyebrow>
              <a
                href={`mailto:${brand.email.corrections}`}
                className="text-body-s text-ink-700 underline decoration-ink-300 underline-offset-4 hover:decoration-ink-900"
              >
                {brand.email.corrections}
              </a>
            </div>
          </div>
        </Container>
      </Section>

      <CtaBand
        statement="Start with the rankings."
        href="/reviews"
        label="See the 2026 rankings"
        secondaryHref="/contact"
        secondaryLabel="Get in touch"
      />

      {authors.map((author) => (
        <JsonLd
          key={author.slug}
          data={personJsonLd({
            name: author.name,
            role: author.role,
            bio: author.bio,
            slug: author.slug,
            linkedin: author.linkedin,
          })}
        />
      ))}
    </>
  );
}
