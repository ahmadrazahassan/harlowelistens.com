'use client';

import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

/**
 * Desktop table of contents. Hairline left rule, no box, active heading in
 * ink-900 and the rest in ink-500. Hidden below the large breakpoint, where
 * the article is short enough not to need it.
 */
export function Toc({ headings }: { headings: { id: string; text: string }[] }) {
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

  if (!headings.length) return <div aria-hidden="true" />;

  return (
    <nav aria-label="On this page" className="hidden lg:block">
      <div className="sticky top-28">
        <p className="mb-4 text-eyebrow font-medium uppercase tracking-[0.14em] text-ink-500">
          On this page
        </p>
        <ul className="space-y-2.5 border-l border-line pl-4">
          {headings.map((h) => (
            <li key={h.id}>
              <a
                href={`#${h.id}`}
                aria-current={active === h.id ? 'true' : undefined}
                className={cn(
                  'block text-caption leading-snug transition-colors duration-[140ms]',
                  active === h.id ? 'text-ink-900' : 'text-ink-500 hover:text-ink-900',
                )}
              >
                {h.text}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
