import type { Metadata } from 'next';
import { getPosts } from '@/lib/content';
import { buildMetadata, itemListJsonLd } from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { Container, Eyebrow, Section, SectionHeader } from '@/components/primitives';
import { ArticleCard, ArticleRow } from '@/components/editorial';
import { CtaBand } from '@/components/commerce';

export const metadata: Metadata = buildMetadata({
  title: 'Analysis and explainers on audiobook services',
  description:
    'How credits work, what a subscription really costs per hour, what happens to your library when you cancel, and how to listen free with a library card.',
  path: '/blog',
});

export default function BlogIndex() {
  const posts = getPosts();
  const featured = posts.filter((p) => p.featured).slice(0, 2);
  const rest = posts.filter((p) => !featured.includes(p));

  return (
    <>
      <Container className="pt-10">
        <Breadcrumbs trail={[{ label: 'Blog', href: '/blog' }]} />
        <header className="max-w-3xl">
          <Eyebrow className="mb-4">Analysis</Eyebrow>
          <h1 className="text-h1">How this category actually works.</h1>
          <p className="mt-5 text-lead text-ink-600">
            The arithmetic behind credits, the terms nobody reads, and the questions that
            decide which service is right for you. No listicles.
          </p>
        </header>
      </Container>

      {featured.length ? (
        <Section>
          <Container>
            <SectionHeader eyebrow="Start here" title="The two worth reading first" />
            <div className="grid gap-4 md:grid-cols-2">
              {featured.map((post) => (
                <ArticleCard
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  title={post.title}
                  excerpt={post.description}
                  date={post.published}
                  meta={
                    <p className="text-caption text-ink-500">
                      {post.category} / {post.minutes} minute read
                    </p>
                  }
                />
              ))}
            </div>
          </Container>
        </Section>
      ) : null}

      <Section bordered={featured.length > 0}>
        <Container>
          <SectionHeader eyebrow="Everything" title="All analysis" />
          <div className="border-t border-line">
            {rest.map((post) => (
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

      <CtaBand
        statement="The rankings put all of it together."
        href="/reviews"
        label="See the 2026 rankings"
        secondaryHref="/how-we-review"
        secondaryLabel="How we score"
      />

      <JsonLd
        data={itemListJsonLd(
          posts.map((p) => ({ name: p.title, path: `/blog/${p.slug}` })),
          'Harlowe Listens analysis',
        )}
      />
    </>
  );
}
