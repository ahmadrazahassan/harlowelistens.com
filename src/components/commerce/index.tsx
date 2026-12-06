import Link from 'next/link';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { DISCLOSURE_SENTENCE, resolveAffiliate } from '@/config/affiliates';
import { ArrowUpRight } from '@/components/icons';

/**
 * The only way an outbound partner link reaches the page.
 *
 * Always rel="sponsored nofollow noopener", always a new tab, always routed
 * through /go/[slug] so the destination can change in one file and so the
 * redirect can carry X-Robots-Tag: noindex, nofollow.
 *
 * No `noreferrer`: affiliate networks check that clicks arrive from the site
 * they approved, and a missing referrer can get traffic flagged. The redirect
 * sends the site's origin only, never the page path (see /go/[slug]).
 */
export function AffiliateLink({
  affiliateKey,
  placement,
  children,
  className,
  variant = 'primary',
}: {
  affiliateKey: string;
  /** Where on the page this link sits, for click attribution. */
  placement: string;
  children: ReactNode;
  className?: string;
  variant?: 'primary' | 'secondary' | 'tertiary';
}) {
  const entry = resolveAffiliate(affiliateKey);
  if (!entry) return null;

  const base =
    'inline-flex items-center justify-center gap-2 font-medium whitespace-nowrap transition-colors duration-[140ms] ease-[var(--ease-harlowe)]';
  const styles = {
    primary:
      'h-11 px-5 text-body-s rounded-md bg-lime-400 text-ink-900 hover:bg-lime-300 active:bg-lime-500',
    secondary:
      'h-11 px-5 text-body-s rounded-md border border-ink-900 text-ink-900 hover:bg-ink-900 hover:text-surface',
    tertiary:
      'text-body-s text-ink-900 underline decoration-ink-300 decoration-1 underline-offset-4 hover:decoration-ink-900',
  } as const;

  return (
    <a
      href={`/go/${affiliateKey}?p=${encodeURIComponent(placement)}`}
      rel="sponsored nofollow noopener"
      target="_blank"
      data-affiliate={affiliateKey}
      data-placement={placement}
      className={cn(base, styles[variant], className)}
    >
      {children}
      <ArrowUpRight size={15} />
      <span className="sr-only">opens in a new tab</span>
    </a>
  );
}

/**
 * Layer one of three. Sits immediately above the first affiliate link on the
 * page, never below it, never in an accordion, never smaller than caption.
 * See PROMPT.md section 15.2.
 */
export function DisclosureInline({ className }: { className?: string }) {
  return (
    <aside
      aria-label="Affiliate disclosure"
      className={cn(
        'border-l-[3px] border-ink-900 bg-surface-sunken px-4 py-3',
        className,
      )}
    >
      <p className="text-caption text-ink-700">
        {DISCLOSURE_SENTENCE}{' '}
        <Link
          href="/affiliate-disclosure"
          className="underline decoration-ink-400 underline-offset-2 hover:decoration-ink-900"
        >
          Read the full disclosure
        </Link>
        .
      </p>
    </aside>
  );
}

/** Closing call to action band. Reference 5. */
export function CtaBand({
  statement,
  href,
  label,
  secondaryHref,
  secondaryLabel,
}: {
  statement: string;
  href: string;
  label: string;
  secondaryHref?: string;
  secondaryLabel?: string;
}) {
  return (
    <section className="border-t border-line">
      <div className="container-page py-20 lg:py-28">
        <div className="flex items-start justify-between gap-8">
          <h2 className="max-w-4xl text-display-2 font-display font-medium">{statement}</h2>
          <ArrowUpRight
            size={56}
            className="mt-2 hidden shrink-0 text-ink-900 md:block"
          />
        </div>
        <hr className="mt-10 border-0 border-t border-line-strong" />
        <div className="mt-10 flex flex-wrap gap-3">
          <Link
            href={href}
            className="inline-flex h-13 items-center rounded-md bg-lime-400 px-6 text-body font-medium text-ink-900 transition-colors hover:bg-lime-300"
          >
            {label}
          </Link>
          {secondaryHref && secondaryLabel ? (
            <Link
              href={secondaryHref}
              className="inline-flex h-13 items-center rounded-md border border-ink-900 px-6 text-body font-medium text-ink-900 transition-colors hover:bg-ink-900 hover:text-surface"
            >
              {secondaryLabel}
            </Link>
          ) : null}
        </div>
      </div>
    </section>
  );
}
