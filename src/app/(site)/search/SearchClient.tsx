'use client';

import Link from 'next/link';
import Fuse from 'fuse.js';
import { useMemo, useState } from 'react';
import { Input, Tag } from '@/components/primitives';
import { ArrowUpRight } from '@/components/icons';

export type SearchDoc = {
  title: string;
  excerpt: string;
  href: string;
  kind: string;
  keywords: string;
};

const SUGGESTIONS = [
  'Audiobooks.com',
  'cheapest',
  'cancel',
  'free with a library card',
] as const;

export function SearchClient({ docs }: { docs: SearchDoc[] }) {
  const [query, setQuery] = useState('');

  const fuse = useMemo(
    () =>
      new Fuse(docs, {
        keys: [
          { name: 'title', weight: 3 },
          { name: 'excerpt', weight: 1.5 },
          { name: 'keywords', weight: 1 },
        ],
        threshold: 0.38,
        ignoreLocation: true,
      }),
    [docs],
  );

  const results = useMemo(() => {
    const q = query.trim();
    if (q.length < 2) return docs;
    return fuse.search(q).map((r) => r.item);
  }, [query, fuse, docs]);

  return (
    <div>
      <label htmlFor="site-search" className="mb-2 block text-caption font-medium text-ink-700">
        Search {docs.length} pages
      </label>
      <Input
        id="site-search"
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Try a service name, or what you are trying to work out"
        autoComplete="off"
        className="max-w-xl"
      />

      <p role="status" aria-live="polite" className="mt-4 text-caption text-ink-500">
        {query.trim().length < 2
          ? `Showing everything. ${docs.length} pages.`
          : `${results.length} ${results.length === 1 ? 'result' : 'results'} for “${query.trim()}”.`}
      </p>

      {results.length ? (
        <div className="mt-8 border-t border-line">
          {results.map((doc) => (
            <article key={doc.href} className="group border-b border-line">
              <Link href={doc.href} className="block py-6">
                <div className="flex items-start justify-between gap-6">
                  <div>
                    <Tag className="mb-3">{doc.kind}</Tag>
                    <h2 className="text-h3 text-ink-900">{doc.title}</h2>
                    <p className="mt-2 max-w-2xl text-body-s text-ink-500">{doc.excerpt}</p>
                  </div>
                  <ArrowUpRight
                    size={20}
                    className="mt-1 shrink-0 text-ink-400 transition-transform duration-[140ms] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink-900"
                  />
                </div>
              </Link>
            </article>
          ))}
        </div>
      ) : (
        <div className="mt-10 border-t border-line pt-10">
          <p className="text-body text-ink-700">
            Nothing matched that. These are the searches people run most often.
          </p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {SUGGESTIONS.map((s) => (
              <li key={s}>
                <button
                  type="button"
                  onClick={() => setQuery(s)}
                  className="h-9 rounded-sm border border-line-strong bg-surface-elevated px-3 text-caption text-ink-700 transition-colors hover:border-ink-900 hover:text-ink-900"
                >
                  {s}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
