import Link from 'next/link';
import Image from 'next/image';
import type { ReactNode } from 'react';
import { cn, formatDate, formatDateShort } from '@/lib/utils';
import { ArrowUpRight, Calendar, Clock } from '@/components/icons';
import { Eyebrow } from '@/components/primitives';
import type { AuthorFrontmatter } from '@/lib/content/schemas';

/* ------------------------------------------------------- article row ---
 * Reference 6. Thumbnail left, headline right, corner arrow, micro meta row.
 */

export function ArticleRow({
  href,
  title,
  category,
  date,
  image,
  imageAlt,
}: {
  href: string;
  title: string;
  category: string;
  date: string;
  image?: string;
  imageAlt?: string;
}) {
  return (
    <article className="group border-b border-line last:border-0">
      <Link href={href} className="grid gap-5 py-7 sm:grid-cols-[200px_1fr] sm:gap-8">
        <div className="relative aspect-[200/130] w-full overflow-hidden rounded-lg bg-surface-sunken sm:w-[200px]">
          {image ? (
            <Image
              src={image}
              alt={imageAlt ?? ''}
              fill
              sizes="(max-width: 640px) 100vw, 200px"
              className="object-cover"
            />
          ) : null}
        </div>
        <div className="flex flex-col justify-between gap-4">
          <div className="flex items-start justify-between gap-6">
            <h3 className="max-w-2xl text-h3 text-ink-900">{title}</h3>
            <ArrowUpRight
              size={20}
              className="mt-1 shrink-0 text-ink-400 transition-transform duration-[140ms] ease-[var(--ease-harlowe)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink-900"
            />
          </div>
          <p className="flex items-center gap-4 text-eyebrow font-medium uppercase tracking-[0.14em] text-ink-500">
            <span>{category}</span>
            <span aria-hidden="true" className="text-ink-300">
              /
            </span>
            <time dateTime={date}>{formatDateShort(date)}</time>
          </p>
        </div>
      </Link>
    </article>
  );
}

/* ------------------------------------------------------ article card ---
 * Reference 4. Large rounded card, headline, date, excerpt, corner arrow.
 */

export function ArticleCard({
  href,
  title,
  excerpt,
  date,
  meta,
}: {
  href: string;
  title: string;
  excerpt: string;
  date?: string;
  meta?: ReactNode;
}) {
  return (
    <article className="group">
      <Link
        href={href}
        className="block rounded-xl border border-line bg-surface-elevated p-6 transition-colors duration-[140ms] hover:border-line-strong md:p-8"
      >
        <div className="flex items-start justify-between gap-6">
          <h3 className="max-w-md text-h3 text-ink-900">{title}</h3>
          <ArrowUpRight
            size={20}
            className="mt-1 shrink-0 text-ink-400 transition-transform duration-[140ms] ease-[var(--ease-harlowe)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink-900"
          />
        </div>
        {meta ? <div className="mt-5">{meta}</div> : null}
        <div className="mt-6 flex flex-col gap-3 border-t border-line pt-5 sm:flex-row sm:items-end sm:justify-between">
          {date ? (
            <time dateTime={date} className="text-caption text-ink-500">
              {formatDateShort(date)}
            </time>
          ) : (
            <span />
          )}
          <p className="max-w-xs text-caption text-ink-500 sm:text-right">{excerpt}</p>
        </div>
      </Link>
    </article>
  );
}

/* ---------------------------------------------------------------- byline */

export function Byline({
  author,
  published,
  updated,
  minutes,
  className,
}: {
  author: AuthorFrontmatter;
  published: string;
  updated: string;
  minutes?: number;
  className?: string;
}) {
  return (
    <div className={cn('flex flex-wrap items-center gap-x-6 gap-y-2', className)}>
      <div className="flex items-center gap-3">
        <Avatar author={author} size={32} />
        <span className="text-body-s text-ink-900">
          By{' '}
          <Link
            href={`/about#${author.slug}`}
            className="underline decoration-ink-300 underline-offset-4 hover:decoration-ink-900"
          >
            {author.name}
          </Link>
        </span>
      </div>
      <p className="flex items-center gap-2 text-caption text-ink-500">
        <Calendar size={15} />
        <time dateTime={published}>{formatDate(published)}</time>
        {updated !== published ? (
          <>
            <span aria-hidden="true" className="text-ink-300">
              /
            </span>
            <span>
              Updated <time dateTime={updated}>{formatDate(updated)}</time>
            </span>
          </>
        ) : null}
      </p>
      {minutes ? (
        <p className="flex items-center gap-2 text-caption text-ink-500">
          <Clock size={15} />
          {minutes} minute read
        </p>
      ) : null}
    </div>
  );
}

/** Avatar. A real photograph or the initials fallback. Never a synthetic face. */
export function Avatar({
  author,
  size = 48,
}: {
  author: AuthorFrontmatter;
  size?: number;
}) {
  const initials = author.name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2);

  if (author.avatar) {
    return (
      <Image
        src={author.avatar}
        alt=""
        width={size}
        height={size}
        className="rounded-full object-cover" /* house-allow: author avatar, PROMPT.md 3.2.6 */
      />
    );
  }

  return (
    <span
      aria-hidden="true"
      style={{ width: size, height: size, fontSize: size * 0.36 }}
      className="grid shrink-0 place-items-center rounded-full bg-surface-sunken font-display font-medium text-ink-900" /* house-allow: author avatar */
    >
      {initials}
    </span>
  );
}

export function AuthorBox({ author }: { author: AuthorFrontmatter }) {
  return (
    <aside className="rounded-xl border border-line bg-surface-elevated p-6 md:p-8">
      <div className="flex flex-wrap items-start gap-5">
        <Avatar author={author} size={56} />
        <div className="min-w-64 flex-1">
          <p className="font-display text-h4 font-medium text-ink-900">{author.name}</p>
          <p className="mt-0.5 text-caption text-ink-500">{author.role}</p>
          <p className="mt-3 text-body-s text-ink-700">{author.bio}</p>
          {author.credentials.length ? (
            <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1">
              {author.credentials.map((c) => (
                <li key={c} className="text-caption text-ink-500">
                  {c}
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </div>
    </aside>
  );
}

/* -------------------------------------------------------------- callout */

export function Callout({
  label = 'Note',
  children,
}: {
  label?: string;
  children: ReactNode;
}) {
  return (
    <aside className="my-8 border-l-[3px] border-lime-400 bg-lime-50 px-5 py-4">
      <Eyebrow className="mb-2 text-ink-700">{label}</Eyebrow>
      <div className="text-body-s text-ink-800">{children}</div>
    </aside>
  );
}

/* ------------------------------------------------------------ changelog */

export function Changelog({ entries }: { entries: { date: string; note: string }[] }) {
  if (!entries.length) return null;
  return (
    <section aria-labelledby="changelog-heading" className="mt-14 border-t border-line pt-8">
      <h2 id="changelog-heading" className="font-sans text-h4 font-semibold text-ink-900">
        Update history
      </h2>
      <ol className="mt-5 space-y-0">
        {entries.map((entry) => (
          <li
            key={`${entry.date}-${entry.note.slice(0, 20)}`}
            className="grid gap-1 border-b border-line py-3 last:border-0 sm:grid-cols-[140px_1fr] sm:gap-6"
          >
            <time dateTime={entry.date} className="tabular text-caption text-ink-500">
              {formatDate(entry.date)}
            </time>
            <p className="text-body-s text-ink-700">{entry.note}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

/* ------------------------------------------------------------------ FAQ */

export function Faq({ items, id = 'faq' }: { items: { q: string; a: string }[]; id?: string }) {
  return (
    <section aria-labelledby={`${id}-heading`}>
      <h2 id={`${id}-heading`} className="text-h2">
        Common questions
      </h2>
      <dl className="mt-8">
        {items.map((item) => (
          <div key={item.q} className="border-b border-line py-6 first:border-t">
            <dt className="font-sans text-h4 font-semibold text-ink-900">{item.q}</dt>
            <dd className="mt-2.5 max-w-3xl text-body-s text-ink-700">{item.a}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/* --------------------------------------------------------- last verified */

export function LastVerified({ date }: { date: string | null }) {
  return (
    <p className="text-caption text-ink-500">
      {date
        ? `Figures on this page were verified on ${formatDate(date)}.`
        : 'Figures on this page have not yet been through a first party verification pass.'}
    </p>
  );
}
