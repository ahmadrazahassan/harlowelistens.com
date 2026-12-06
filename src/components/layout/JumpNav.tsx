'use client';

import { useEffect, useState } from 'react';

/**
 * Sticky section nav. Appears under the verdict card, tracks the heading in
 * view, and underlines the active item in lime. No shadow, no pill, no blur.
 */
export function JumpNav({ headings }: { headings: { id: string; text: string }[] }) {
  const [active, setActive] = useState(headings[0]?.id ?? '');

  useEffect(() => {
    const targets = headings
      .map((h) => document.getElementById(h.id))
      .filter((el): el is HTMLElement => el !== null);
    if (!targets.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) setActive(visible[0].target.id);
      },
      { rootMargin: '-96px 0px -70% 0px', threshold: 0 },
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [headings]);

  return (
    <nav
      aria-label="On this page"
      className="sticky top-[var(--header-h)] z-30 -mx-[var(--gutter)] mt-12 border-y border-line bg-surface px-[var(--gutter)]"
    >
      <ul className="scroll-x flex gap-7 py-3.5">
        {headings.map((h) => (
          <li key={h.id} className="shrink-0">
            <a
              href={`#${h.id}`}
              aria-current={active === h.id ? 'true' : undefined}
              className={
                'relative block whitespace-nowrap py-1 text-caption transition-colors duration-[140ms] ' +
                (active === h.id ? 'text-ink-900' : 'text-ink-500 hover:text-ink-900')
              }
            >
              {h.text}
              {active === h.id ? (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 -bottom-1 block h-0.5 bg-lime-400"
                />
              ) : null}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
