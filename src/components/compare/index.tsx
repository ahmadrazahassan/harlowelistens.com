import Link from 'next/link';
import { RUBRIC, categoryWinner, formatScore } from '@/lib/scoring';
import { cn, formatCount, formatUsd, NOT_VERIFIED } from '@/lib/utils';
import { cheapestPlan, type Platform } from '@/lib/content/types';
import { LogoTile } from '@/components/platform/PlatformMark';
import { Eyebrow } from '@/components/primitives';
import { AffiliateLink } from '@/components/commerce';
import { categoryLabel, PriceBlock, ScoreNumeral } from '@/components/platform';

/* --------------------------------------------------------- head to head */

export function HeadToHeadHero({
  a,
  b,
  winner,
}: {
  a: Platform;
  b: Platform;
  winner: string | null;
}) {
  return (
    <div className="grid items-stretch gap-px overflow-hidden rounded-xl border border-line bg-line md:grid-cols-2">
      {[a, b].map((platform) => {
        const isWinner = winner === platform.slug;
        return (
          <div
            key={platform.slug}
            className={cn(
              'bg-surface-elevated p-6 md:p-8',
              isWinner && 'border-t-2 border-t-lime-400',
            )}
          >
            <LogoTile
              slug={platform.slug}
              name={platform.name}
              decorative
              fill={0.48}
              className="mb-6 h-28 w-full rounded-lg border border-line md:h-32"
            />
            <Eyebrow className="mb-3">
              {isWinner ? 'Our pick' : categoryLabel(platform.category)}
            </Eyebrow>
            <h2 className="text-h2">
              <Link
                href={`/reviews/${platform.slug}`}
                className="hover:underline underline-offset-4"
              >
                {platform.name}
              </Link>
            </h2>
            <div className="mt-6 flex flex-wrap items-end justify-between gap-6">
              <ScoreNumeral value={platform.total} size="md" />
              <PriceBlock platform={platform} size="md" />
            </div>
            <p className="mt-5 text-body-s text-ink-700">{platform.oneLine}</p>
            <div className="mt-6">
              <AffiliateLink
                affiliateKey={platform.affiliateKey}
                placement="head-to-head"
                variant={isWinner ? 'primary' : 'secondary'}
              >
                Visit {platform.shortName}
              </AffiliateLink>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ------------------------------------------------------------- matrix ---
 * Reference 7. Sticky first column, one highlighted column, footnotes below.
 */

type MatrixRow = {
  label: string;
  values: (string | null)[];
  /** Index of the winning column, or null for a draw or an unverified row. */
  winner: number | null;
  footnote?: number;
};

export function MatrixTable({
  platforms,
  recommended,
  caption,
}: {
  platforms: Platform[];
  recommended: string | null;
  caption: string;
}) {
  const rows = buildMatrixRows(platforms);

  return (
    <div>
      <div
        className="scroll-x -mx-[var(--gutter)] px-[var(--gutter)]"
        tabIndex={0}
        role="region"
        aria-label={caption}
      >
        <table className="w-full min-w-[680px] border-collapse">
          <caption className="sr-only">{caption}</caption>
          <thead>
            <tr>
              <th
                scope="col"
                className="sticky left-0 z-10 w-56 bg-surface p-4 text-left align-bottom"
              >
                <span className="text-eyebrow font-medium uppercase tracking-[0.14em] text-ink-500">
                  Criterion
                </span>
              </th>
              {platforms.map((p) => {
                const isRec = p.slug === recommended;
                return (
                  <th
                    key={p.slug}
                    scope="col"
                    className={cn(
                      'border border-line p-4 text-left align-bottom',
                      isRec
                        ? 'border-t-2 border-t-lime-400 bg-lime-100'
                        : 'bg-surface-elevated',
                    )}
                  >
                    {isRec ? (
                      <span className="mb-2 block text-eyebrow font-medium uppercase tracking-[0.14em] text-ink-700">
                        Our pick
                      </span>
                    ) : null}
                    <LogoTile
                      slug={p.slug}
                      name={p.name}
                      decorative
                      fill={0.55}
                      className="mb-3 h-14 w-full rounded-md border border-line"
                    />
                    <Link
                      href={`/reviews/${p.slug}`}
                      className="font-display text-h4 font-medium text-ink-900 hover:underline underline-offset-4"
                    >
                      {p.shortName}
                    </Link>
                    <span className="tabular mt-1 block text-caption text-ink-600">
                      {formatScore(p.total)} / 10
                    </span>
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.label}>
                <th
                  scope="row"
                  className="sticky left-0 z-10 bg-surface p-4 text-left align-top text-body-s font-normal text-ink-500"
                >
                  {row.label}
                  {row.footnote ? (
                    <sup className="ml-0.5 text-ink-400">{row.footnote}</sup>
                  ) : null}
                </th>
                {row.values.map((value, i) => {
                  const isWinner = row.winner === i;
                  const unverified = value === null;
                  return (
                    <td
                      key={`${row.label}-${i}`}
                      className={cn(
                        'tabular border border-line p-4 align-top text-body-s',
                        isWinner ? 'bg-lime-100 font-medium text-ink-900' : 'bg-surface-elevated',
                        unverified && 'italic text-ink-400',
                      )}
                    >
                      {value ?? NOT_VERIFIED}
                      {isWinner ? <span className="sr-only"> (best in this row)</span> : null}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <FootnoteList platforms={platforms} />
    </div>
  );
}

function buildMatrixRows(platforms: Platform[]): MatrixRow[] {
  const plans = platforms.map(cheapestPlan);
  const prices = plans.map((p) => p?.price ?? null);
  const trials = platforms.map((p) => p.pricing.freeTrialDays);
  const titles = platforms.map((p) => p.catalog.totalTitles);
  const credits = platforms.map((p) => p.pricing.plans[0]?.creditsPerMonth ?? null);

  const minIndex = (vals: (number | null)[]) => {
    const known = vals.filter((v): v is number => v !== null);
    if (known.length < 2) return null;
    const min = Math.min(...known);
    const idx = vals.findIndex((v) => v === min);
    return vals.filter((v) => v === min).length === 1 ? idx : null;
  };
  const maxIndex = (vals: (number | null)[]) => {
    const known = vals.filter((v): v is number => v !== null);
    if (known.length < 2) return null;
    const max = Math.max(...known);
    const idx = vals.findIndex((v) => v === max);
    return vals.filter((v) => v === max).length === 1 ? idx : null;
  };

  const boolRow = (label: string, pick: (p: Platform) => boolean | null): MatrixRow => {
    const values = platforms.map((p) => {
      const v = pick(p);
      return v === null ? null : v ? 'Yes' : 'No';
    });
    const yesCount = values.filter((v) => v === 'Yes').length;
    return {
      label,
      values,
      winner: yesCount === 1 ? values.findIndex((v) => v === 'Yes') : null,
    };
  };

  return [
    {
      label: 'Harlowe score',
      values: platforms.map((p) => `${formatScore(p.total)} / 10`),
      winner: maxIndex(platforms.map((p) => p.total)),
    },
    {
      label: 'Cheapest plan',
      values: plans.map((p) => (p === null ? null : `${formatUsd(p.price)} a month, ${p.name}`)),
      winner: minIndex(prices),
      footnote: 1,
    },
    {
      label: 'Free trial',
      values: trials.map((v) => (v === null ? null : `${v} days`)),
      winner: maxIndex(trials),
      footnote: 1,
    },
    {
      label: 'Credits a month',
      values: credits.map((v) => (v === null ? null : String(v))),
      winner: maxIndex(credits),
    },
    {
      label: 'Catalog size',
      values: titles.map((v) => (v === null ? null : `${formatCount(v)} titles`)),
      winner: maxIndex(titles),
      footnote: 2,
    },
    boolRow('Credit rollover', (p) => p.features.creditRollover),
    boolRow('Offline download', (p) => p.features.offlineDownload),
    boolRow('Family sharing', (p) => p.features.familySharing),
    {
      label: 'Keep after cancelling',
      values: platforms.map((p) => p.features.keepAfterCancel),
      winner: null,
      footnote: 3,
    },
    {
      label: 'Devices',
      values: platforms.map((p) =>
        p.features.platforms.length ? p.features.platforms.join(', ') : null,
      ),
      winner: null,
    },
  ];
}

export function FootnoteList({ platforms }: { platforms: Platform[] }) {
  const anyVerified = platforms.some((p) => p.lastVerified);
  return (
    <ol className="mt-6 space-y-2 text-caption text-ink-500">
      <li>
        <sup>1</sup> Plan pricing and trial length are taken from each merchant&rsquo;s own
        pricing page.{' '}
        {anyVerified
          ? 'The verification date for each platform appears on its review.'
          : 'These figures have not yet been through a first party verification pass.'}
      </li>
      <li>
        <sup>2</sup> Catalog sizes are publisher stated and are not independently audited.
        Treat them as an order of magnitude, not a precise count.
      </li>
      <li>
        <sup>3</sup> What you keep after cancelling is the single most consequential
        difference between these services, and the one buried deepest in the terms.
      </li>
      <li>
        A field marked {NOT_VERIFIED} means we have not confirmed it ourselves. We do not
        publish a figure we cannot trace.
      </li>
    </ol>
  );
}

/* ------------------------------------------------------ category detail */

export function CategoryBreakdown({
  a,
  b,
  notes,
}: {
  a: Platform;
  b: Platform;
  notes: Record<string, string>;
}) {
  return (
    <div className="space-y-0">
      {RUBRIC.map((entry) => {
        const scoreA = a.scores[entry.key];
        const scoreB = b.scores[entry.key];
        const winner = categoryWinner(scoreA, scoreB);
        const note = notes[entry.key];

        return (
          <section key={entry.key} className="border-b border-line py-8 first:border-t">
            <div className="grid gap-6 lg:grid-cols-[1fr_1.4fr] lg:gap-12">
              <div>
                <p className="tabular text-caption text-ink-400">{entry.index}</p>
                <h3 className="mt-2 text-h3">{entry.label}</h3>
                <p className="mt-1.5 text-caption text-ink-500">
                  Weighted at {entry.weight} of 100
                </p>

                <dl className="mt-5 space-y-3">
                  {(
                    [
                      [a, scoreA, winner === 'a'],
                      [b, scoreB, winner === 'b'],
                    ] as const
                  ).map(([platform, score, isWinner]) => (
                    <div key={platform.slug} className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-1.5">
                      <dt
                        className={cn(
                          'text-caption',
                          isWinner ? 'font-medium text-ink-900' : 'text-ink-500',
                        )}
                      >
                        {platform.shortName}
                        {isWinner ? <span className="sr-only"> wins this category</span> : null}
                      </dt>
                      <dd className="tabular text-caption font-medium text-ink-900">
                        {score.toFixed(1)}
                      </dd>
                      <div className="col-span-2 h-1 w-full bg-ink-200">
                        <div
                          className={cn('h-full', isWinner ? 'bg-lime-400' : 'bg-ink-400')}
                          style={{ width: `${(score / 10) * 100}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </dl>
              </div>

              <div>
                <p className="text-body-s text-ink-700">{note}</p>
                <p className="mt-4 text-caption text-ink-500">{entry.measures}</p>
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}
