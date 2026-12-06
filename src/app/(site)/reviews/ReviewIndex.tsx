'use client';

import { useMemo, useState } from 'react';
import { priceSortKey, type Platform } from '@/lib/content/types';
import { RankedCard } from '@/components/platform';
import { cn } from '@/lib/utils';

type Sort = 'score' | 'price' | 'updated';
type Filter = 'all' | Platform['category'];

/** Named for what the listener wants, not for how the business model works. */
const FILTERS: { value: Filter; label: string }[] = [
  { value: 'all', label: 'All services' },
  { value: 'credit', label: 'Credit membership' },
  { value: 'subscription', label: 'Monthly subscription' },
  { value: 'library', label: 'Free with a library card' },
  { value: 'included', label: 'Bundled with music' },
  { value: 'alacarte', label: 'Buy per title' },
];

const SORTS: { value: Sort; label: string }[] = [
  { value: 'score', label: 'Harlowe score' },
  { value: 'price', label: 'Lowest price' },
  { value: 'updated', label: 'Recently updated' },
];

export function ReviewIndex({ platforms }: { platforms: Platform[] }) {
  const [filter, setFilter] = useState<Filter>('all');
  const [sort, setSort] = useState<Sort>('score');

  // Rank is the position on the full list by score, whatever is filtered.
  const rankOf = useMemo(() => {
    const byScore = [...platforms].sort((a, b) => b.total - a.total);
    return new Map(byScore.map((p, i) => [p.slug, i + 1]));
  }, [platforms]);

  const visible = useMemo(() => {
    const list = platforms.filter((p) => filter === 'all' || p.category === filter);
    const sorted = [...list];
    if (sort === 'score') sorted.sort((a, b) => b.total - a.total);
    if (sort === 'price') sorted.sort((a, b) => priceSortKey(a) - priceSortKey(b));
    if (sort === 'updated') sorted.sort((a, b) => (a.updated < b.updated ? 1 : -1));
    return sorted;
  }, [platforms, filter, sort]);

  const available = FILTERS.filter(
    (f) => f.value === 'all' || platforms.some((p) => p.category === f.value),
  );

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-6 rounded-xl border border-line bg-surface-elevated p-4 md:p-5">
        <div>
          <p className="mb-2.5 text-caption font-semibold text-ink-900">Show</p>
          <div className="flex flex-wrap gap-2">
            {available.map((f) => (
              <button
                key={f.value}
                type="button"
                aria-pressed={filter === f.value}
                onClick={() => setFilter(f.value)}
                className={cn(
                  'h-10 rounded-md border px-3.5 text-body-s transition-colors duration-[140ms]',
                  filter === f.value
                    ? 'border-ink-900 bg-ink-900 text-surface'
                    : 'border-line-strong bg-surface-elevated text-ink-700 hover:border-ink-900',
                )}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label htmlFor="sort" className="mb-2.5 block text-caption font-semibold text-ink-900">
            Sort by
          </label>
          <select
            id="sort"
            value={sort}
            onChange={(e) => setSort(e.target.value as Sort)}
            className="h-10 rounded-md border border-line-strong bg-surface-elevated px-3 text-body-s text-ink-900"
          >
            {SORTS.map((s) => (
              <option key={s.value} value={s.value}>
                {s.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <p role="status" aria-live="polite" className="mt-4 text-caption text-ink-500">
        Showing {visible.length} of {platforms.length} services
      </p>

      {visible.length ? (
        <ol className="mt-4 space-y-6">
          {visible.map((platform) => (
            <li key={platform.slug}>
              <RankedCard
                platform={platform}
                rank={rankOf.get(platform.slug)}
                placement="reviews-index"
              />
            </li>
          ))}
        </ol>
      ) : (
        <p className="py-16 text-body text-ink-500">
          No services match that filter yet. Choose All services to see the full list.
        </p>
      )}
    </div>
  );
}
