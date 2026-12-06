import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { getPosts, getPost, getAuthor, getPlatform } from '@/lib/content';
import { articleJsonLd, buildMetadata } from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { ArrowLink, Container, Eyebrow, Section, SectionHeader } from '@/components/primitives';
import { ArticleRow, AuthorBox, Byline } from '@/components/editorial';
import { Mdx, extractHeadings } from '@/components/editorial/Mdx';
import { Toc } from '@/components/editorial/Toc';
import { formatScore } from '@/lib/scoring';
import { PlatformMark } from '@/components/platform/PlatformMark';

export function generateStaticParams() {
  return getPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  const author = getAuthor(post.author);
  return buildMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${post.slug}`,
    type: 'article',
    published: post.published,
    modified: post.updated,
    authorName: author?.name,
  });
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const author = getAuthor(post.author);
  const headings = extractHeadings(post.body);
  const platforms = post.relatedPlatforms
    .map((s) => getPlatform(s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));
  const related = getPosts()
    .filter((p) => p.slug !== post.slug)
    .filter((p) => post.relatedPosts.includes(p.slug) || p.category === post.category)
    .slice(0, 3);

  return (
    <>
      <Container className="pt-10">
        <Breadcrumbs
          trail={[
            { label: 'Blog', href: '/blog' },
            { label: post.title, href: `/blog/${post.slug}` },
          ]}
        />

        <article>
          <header className="max-w-4xl">
            <Eyebrow className="mb-4">{post.category}</Eyebrow>
            <h1 className="text-h1">{post.title}</h1>
            <p className="mt-5 max-w-2xl text-lead text-ink-600">{post.description}</p>
            {author ? (
              <Byline
                author={author}
                published={post.published}
                updated={post.updated}
                minutes={post.minutes}
                className="mt-8"
              />
            ) : null}
          </header>

          <figure className="mt-12">
            <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-surface-sunken">
              <Image
                src={post.hero}
                alt={post.heroAlt}
                fill
                priority
                sizes="(max-width: 1280px) 100vw, 1280px"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-2.5 text-caption text-ink-500">{post.heroAlt}</figcaption>
          </figure>

          <div className="mt-14 grid gap-14 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-16">
            <Toc headings={headings} />
            <div className="min-w-0">
              <Mdx source={post.body} />

              {platforms.length ? (
                <section className="mt-14 border-t border-line pt-8" aria-labelledby="mentioned">
                  <h2 id="mentioned" className="font-sans text-h4 font-semibold text-ink-900">
                    Services mentioned in this piece
                  </h2>
                  <ul className="mt-5 grid gap-px bg-line sm:grid-cols-2">
                    {platforms.map((platform) => (
                      <li key={platform.slug} className="bg-surface py-4 sm:px-4">
                        <Link
                          href={`/reviews/${platform.slug}`}
                          className="group flex items-baseline justify-between gap-4"
                        >
                          <span className="flex items-center gap-3">
                            <PlatformMark
                              slug={platform.slug}
                              name={platform.name}
                              height={15}
                              decorative
                              className="text-ink-400 transition-colors group-hover:text-ink-900"
                            />
                            <span className="text-body-s font-medium text-ink-900 group-hover:underline underline-offset-4">
                              {platform.name}
                            </span>
                          </span>
                          <span className="tabular text-caption text-ink-500">
                            {formatScore(platform.total)} / 10
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </section>
              ) : null}

              {author ? (
                <div className="mt-12">
                  <AuthorBox author={author} />
                </div>
              ) : null}
            </div>
          </div>
        </article>
      </Container>

      {related.length ? (
        <Section bordered className="mt-16">
          <Container>
            <SectionHeader
              eyebrow="Keep reading"
              title="Related analysis"
              action={<ArrowLink href="/blog">All posts</ArrowLink>}
            />
            <div className="border-t border-line">
              {related.map((item) => (
                <ArticleRow
                  key={item.slug}
                  href={`/blog/${item.slug}`}
                  title={item.title}
                  category={item.category}
                  date={item.published}
                  image={item.hero}
                  imageAlt={item.heroAlt}
                />
              ))}
            </div>
          </Container>
        </Section>
      ) : null}

      <JsonLd
        data={articleJsonLd({
          title: post.title,
          description: post.description,
          path: `/blog/${post.slug}`,
          published: post.published,
          modified: post.updated,
          authorName: author?.name ?? 'Ahmad Raza Hassan',
          authorSlug: post.author,
          image: post.hero,
        })}
      />
    </>
  );
}
