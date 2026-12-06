'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import { primaryNav } from '@/config/nav';
import { cn } from '@/lib/utils';
import { Logo } from './Logo';
import { ButtonLink } from '@/components/primitives';
import { Close, Menu, Search } from '@/components/icons';

/**
 * Full width band with a hairline bottom border. Not a floating capsule.
 * On scroll past 80px the ground lifts to surface-elevated and the rule
 * darkens. Nothing else changes: no shrink, no blur, no shadow.
 */
export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const close = useCallback(() => {
    setOpen(false);
    triggerRef.current?.focus();
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Focus trap and Escape for the mobile overlay.
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = 'hidden';
    const panel = panelRef.current;
    const focusables = panel?.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled])',
    );
    focusables?.[0]?.focus();

    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        close();
        return;
      }
      if (e.key !== 'Tab' || !focusables || focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (!first || !last) return;
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }

    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKey);
    };
  }, [open, close]);

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  return (
    <header
      className={cn(
        'sticky top-0 z-50 border-b transition-colors duration-[200ms] ease-[var(--ease-harlowe)]',
        scrolled
          ? 'border-line-strong bg-surface-elevated'
          : 'border-line bg-surface',
      )}
    >
      <div className="container-page flex h-[var(--header-h)] items-center justify-between gap-8">
        <Logo />

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {primaryNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? 'page' : undefined}
                  className={cn(
                    'relative block py-2 text-body-s transition-colors duration-[140ms]',
                    isActive(item.href)
                      ? 'text-ink-900'
                      : 'text-ink-500 hover:text-ink-900',
                  )}
                >
                  {item.label}
                  {isActive(item.href) ? (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-px block h-0.5 bg-lime-400"
                    />
                  ) : null}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/search"
            aria-label="Search the site"
            className="grid size-11 place-items-center rounded-md text-ink-700 transition-colors hover:bg-surface-sunken hover:text-ink-900"
          >
            <Search size={19} />
          </Link>
          <ButtonLink href="/reviews" size="sm" className="hidden sm:inline-flex">
            See the rankings
          </ButtonLink>
          <button
            ref={triggerRef}
            type="button"
            onClick={() => setOpen(true)}
            aria-expanded={open}
            aria-label="Open menu"
            className="grid size-11 place-items-center rounded-md text-ink-900 transition-colors hover:bg-surface-sunken lg:hidden"
          >
            <Menu size={22} />
          </button>
        </div>
      </div>

      {open ? (
        <div
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className="fixed inset-0 z-50 flex flex-col bg-surface lg:hidden"
        >
          <div className="container-page flex h-[var(--header-h)] shrink-0 items-center justify-between border-b border-line">
            <Logo />
            <button
              type="button"
              onClick={close}
              aria-label="Close menu"
              className="grid size-11 place-items-center rounded-md text-ink-900 transition-colors hover:bg-surface-sunken"
            >
              <Close size={22} />
            </button>
          </div>

          <nav aria-label="Site" className="container-page flex-1 overflow-y-auto py-10">
            <ul className="space-y-1">
              {primaryNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="block py-3 font-display text-[2rem] font-medium leading-tight tracking-[-0.03em] text-ink-900"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-10 space-y-1 border-t border-line pt-8">
              {[
                { label: 'How we review', href: '/how-we-review' },
                { label: 'Affiliate disclosure', href: '/affiliate-disclosure' },
                { label: 'Contact', href: '/contact' },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block py-1.5 text-body-s text-ink-500"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </nav>

          <div className="container-page shrink-0 border-t border-line py-5">
            <ButtonLink href="/reviews" size="lg" className="w-full" onClick={() => setOpen(false)}>
              See the rankings
            </ButtonLink>
          </div>
        </div>
      ) : null}
    </header>
  );
}
