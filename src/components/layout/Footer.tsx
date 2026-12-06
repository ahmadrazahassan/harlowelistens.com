import Link from 'next/link';
import { brand, footerLine } from '@/config/brand';
import { footerNav } from '@/config/nav';
import { Logo } from './Logo';
import {
  AMAZON_ASSOCIATES_STATEMENT,
  DISCLOSURE_SENTENCE,
  needsAmazonStatement,
} from '@/config/affiliates';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-surface">
      <div className="container-page py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_2.4fr]">
          <div>
            <Logo />
            <p className="mt-5 max-w-xs text-body-s text-ink-500">{brand.tagline}</p>
          </div>

          <nav aria-label="Footer" className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {footerNav.map((group) => (
              <div key={group.title}>
                <h2 className="font-sans text-eyebrow font-medium uppercase tracking-[0.14em] text-ink-500">
                  {group.title}
                </h2>
                <ul className="mt-4 space-y-2.5">
                  {group.items.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="text-body-s text-ink-700 transition-colors duration-[140ms] hover:text-ink-900"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-14 border-t border-line pt-6">
          <p className="max-w-3xl text-caption text-ink-500">
            {DISCLOSURE_SENTENCE}{' '}
            <Link
              href="/affiliate-disclosure"
              className="underline decoration-ink-300 underline-offset-2 hover:decoration-ink-900"
            >
              Read the full disclosure
            </Link>
            .{needsAmazonStatement() ? ` ${AMAZON_ASSOCIATES_STATEMENT}` : null}
          </p>
        </div>

        <div className="mt-6 flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-caption text-ink-500">
            &copy; {year} {footerLine}
          </p>
          <ul className="flex items-center gap-6">
            {brand.social.linkedin ? (
              <li>
                <a
                  href={brand.social.linkedin}
                  rel="noopener noreferrer"
                  target="_blank"
                  className="text-caption text-ink-500 transition-colors hover:text-ink-900"
                >
                  LinkedIn
                </a>
              </li>
            ) : null}
            <li>
              <Link
                href="/rss.xml"
                className="text-caption text-ink-500 transition-colors hover:text-ink-900"
              >
                RSS
              </Link>
            </li>
            <li>
              <a
                href={`mailto:${brand.email.editorial}`}
                className="text-caption text-ink-500 transition-colors hover:text-ink-900"
              >
                {brand.email.editorial}
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
