import Link from 'next/link';
import { RUBRIC, formatScore, type Scores } from '@/lib/scoring';
import { cn, formatCount, formatDate, formatUsd, NOT_VERIFIED, pluralize } from '@/lib/utils';
import { categoryLabel, cheapestPlan, priceFrom, type Platform } from '@/lib/content/types';
import { pickFor } from '@/config/picks';
import { AffiliateLink } from '@/components/commerce';
import { Check, Minus } from '@/components/icons';
import { Eyebrow } from '@/components/primitives';
import { LogoTile, PlatformMark } from './PlatformMark';

/* ---------------------------------------------------------------- price */

type Plan = Platform['pricing']['plans'][number];

/** A plan sold per title has no monthly fee, which is a fact, not a gap. */
export function isPerTitle(plan: Plan): boolean {
  return /per title/i.test(plan.name);
}

/** "Premium Plus, 1 credit a month" */
export function planLine(plan: Plan): string {
  const credits = plan.creditsPerMonth;
  return credits
    ? `${plan.name}, ${credits} ${pluralize(credits, 'credit', 'credits')} a month`
    : plan.name;
}

export function monthlyLabel(plan: Plan): string {
  if (plan.priceMonthly === null) return isPerTitle(plan) ? 'No monthly fee' : NOT_VERIFIED;
  return plan.priceMonthly === 0 ? 'Free' : formatUsd(plan.priceMonthly);
}

/**
 * The headline price for a platform: the cheapest verified monthly plan.
 * "From" only appears when there is more than one plan to be cheaper than.
 */
export function headlinePrice(platform: Platform) {
  const plan = cheapestPlan(platform);
  const priced = platform.pricing.plans.filter((p) => p.priceMonthly !== null);
  if (!plan) return { amount: NOT_VERIFIED, unit: null, from: false, plan: null };
  if (plan.price === 0)
    return { amount: 'Free', unit: 'with a library card', from: false, plan: null };
  const credits = priced.find((p) => p.name === plan.name)?.creditsPerMonth ?? 0;
  return {
    amount: formatUsd(plan.price),
    unit: '/month',
    from: priced.length > 1,
    plan: credits
      ? `${plan.name} plan, ${credits} ${pluralize(credits, 'credit', 'credits')} a month`
      : `${plan.name} plan`,
  };
}

/** The opening sentence of a fact written as prose. */
function firstSentence(text: string): string {
  const end = text.indexOf('. ');
  return end === -1 ? text : text.slice(0, end + 1);
}

/** A word for the score, derived from the number, never typed. */
export function scoreLabel(total: number): string {
  if (total >= 8.5) return 'Outstanding';
  if (total >= 8) return 'Excellent';
  if (total >= 7.5) return 'Very good';
  if (total >= 7) return 'Good';
  if (total >= 6) return 'Fair';
  return 'Weak';
}

/** The square score badge used on cards and tiles. */
export function ScoreBadge({
  value,
  size = 'md',
  className,
}: {
  value: number;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}) {
  const sizes = {
    sm: 'size-10 text-body-s',
    md: 'size-14 text-h3',
    lg: 'size-20 text-h2',
  } as const;
  return (
    <span
      aria-label={`Harlowe score ${formatScore(value)} out of 10`}
      className={cn(
        'tabular grid shrink-0 place-items-center rounded-lg bg-ink-900 font-display font-medium leading-none text-surface',
        sizes[size],
        className,
      )}
    >
      {formatScore(value)}
    </span>
  );
}

/** Big price, unit, and the plan it belongs to. */
export function PriceBlock({
  platform,
  size = 'lg',
  className,
}: {
  platform: Platform;
  size?: 'md' | 'lg';
  className?: string;
}) {
  const price = headlinePrice(platform);
  const unverified = price.amount === NOT_VERIFIED;
  return (
    <div className={className}>
      <p className="text-caption text-ink-500">{price.from ? 'From' : 'Price'}</p>
      <p className="mt-0.5 flex flex-wrap items-baseline gap-x-1.5">
        <span
          className={cn(
            'tabular font-display font-medium leading-none tracking-[-0.03em]',
            unverified ? 'text-h4 italic text-ink-400' : 'text-ink-900',
            !unverified && (size === 'lg' ? 'text-[2.75rem]' : 'text-h2'),
          )}
        >
          {price.amount}
        </span>
        {price.unit ? <span className="text-body-s text-ink-500">{price.unit}</span> : null}
      </p>
      {price.plan ? <p className="mt-1.5 text-caption text-ink-600">{price.plan}</p> : null}
    </div>
  );
}

/** Every plan with its monthly price, shown when there is a choice to make. */
export function PlanList({ plans, className }: { plans: Plan[]; className?: string }) {
  return (
    <dl className={cn('border-t border-line', className)}>
      {plans.map((plan) => (
        <div
          key={plan.name}
          className="flex items-baseline justify-between gap-3 border-b border-line py-2.5 last:border-0"
        >
          <dt className="text-caption text-ink-600">{planLine(plan)}</dt>
          <dd
            className={cn(
              'tabular shrink-0 text-body-s font-semibold',
              plan.priceMonthly === null && !isPerTitle(plan)
                ? 'italic text-ink-400'
                : 'text-ink-900',
              isPerTitle(plan) && 'font-normal text-ink-600',
            )}
          >
            {monthlyLabel(plan)}
            {plan.priceMonthly ? <span className="font-normal text-ink-500">/mo</span> : null}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function TrialNote({ days, className }: { days: number | null; className?: string }) {
  if (!days) return null;
  return (
    <p
      className={cn(
        'inline-flex items-center gap-1.5 rounded-sm bg-lime-100 px-2 py-1 text-caption font-medium text-lime-800',
        className,
      )}
    >
      <Check size={14} />
      {days} day free trial
    </p>
  );
}

/* ----------------------------------------------------------- ranked card */

/**
 * One platform on the rankings. Logo and score on the left, the case for it
 * in the middle, and the price panel on the right where the eye lands last
 * and the decision gets made.
 */
export function RankedCard({
  platform,
  rank,
  placement = 'ranked-card',
}: {
  platform: Platform;
  rank?: number;
  placement?: string;
}) {
  const pick = pickFor(platform.slug);
  const isTop = rank === 1;
  const plans = platform.pricing.plans;
  const href = `/reviews/${platform.slug}`;

  return (
    <article
      id={platform.slug}
      aria-labelledby={`${platform.slug}-name`}
      className={cn(
        'scroll-mt-28 overflow-hidden rounded-xl border bg-surface-elevated',
        isTop ? 'border-ink-900' : 'border-line',
      )}
    >
      {pick ? (
        <p
          className={cn(
            'flex items-center gap-3 border-b px-5 py-2.5 text-caption font-semibold md:px-6',
            isTop
              ? 'border-ink-900 bg-lime-400 text-ink-900'
              : 'border-line bg-surface-raised text-ink-700',
          )}
        >
          {rank ? <span className="tabular">No. {rank}</span> : null}
          {rank ? <span aria-hidden="true" className="h-3.5 w-px bg-current opacity-30" /> : null}
          <span>{pick.award}</span>
        </p>
      ) : null}

      <div className="grid gap-6 p-5 md:grid-cols-[minmax(0,1fr)_260px] md:p-6 lg:grid-cols-[250px_minmax(0,1fr)_270px] lg:gap-8">
        {/* logo and score */}
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center md:col-start-1 lg:flex-col lg:items-stretch">
          <Link href={href} tabIndex={-1} aria-hidden="true" className="block shrink-0">
            <LogoTile
              slug={platform.slug}
              name={platform.name}
              decorative
              fill={0.46}
              className="h-32 w-full rounded-lg border border-line sm:w-64 lg:h-36 lg:w-full"
            />
          </Link>
          <div className="flex items-center gap-3.5">
            <ScoreBadge value={platform.total} />
            <div className="min-w-0 flex-1">
              <p className="text-body-s font-semibold text-ink-900">
                {scoreLabel(platform.total)}
              </p>
              <p className="text-caption text-ink-500">Score out of 10</p>
            </div>
            {/* On a phone the price panel is a long scroll away, so the
                headline price rides along with the score. */}
            <MobilePrice platform={platform} />
          </div>
        </div>

        {/* the case for it */}
        <div className="min-w-0 md:col-start-1 lg:col-start-2 lg:row-start-1">
          <h3 id={`${platform.slug}-name`} className="text-h3">
            <Link href={href} className="underline-offset-4 hover:underline">
              {platform.name}
            </Link>
          </h3>
          <p className="mt-1 text-caption text-ink-500">{categoryLabel(platform.category)}</p>
          <p className="mt-3 text-body-s text-ink-700">{platform.oneLine}</p>
          <p className="mt-5 text-caption font-semibold text-ink-900">Best for</p>
          <ul className="mt-2 space-y-2">
            {platform.bestFor.slice(0, 3).map((item) => (
              <li key={item} className="flex gap-2.5 text-body-s text-ink-700">
                <Check size={17} className="mt-1 shrink-0 text-lime-700" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <dl className="mt-6 grid gap-4 border-t border-line pt-5 sm:grid-cols-[auto_minmax(0,1fr)] sm:gap-x-10">
            <div>
              <dt className="text-caption text-ink-500">Catalog</dt>
              <dd
                className={cn(
                  'tabular mt-0.5 text-body-s font-semibold',
                  platform.catalog.totalTitles === null ? 'italic text-ink-400' : 'text-ink-900',
                )}
              >
                {platform.catalog.totalTitles === null
                  ? platform.category === 'library'
                    ? 'Your library’s collection'
                    : NOT_VERIFIED
                  : `${formatCount(platform.catalog.totalTitles)} titles`}
              </dd>
            </div>
            <div>
              <dt className="text-caption text-ink-500">What you keep if you cancel</dt>
              <dd className="mt-0.5 text-body-s text-ink-800">
                {platform.features.keepAfterCancel
                  ? firstSentence(platform.features.keepAfterCancel)
                  : NOT_VERIFIED}
              </dd>
            </div>
          </dl>
        </div>

        {/* price and the decision */}
        <div className="flex flex-col rounded-lg border border-line bg-surface-raised p-5 md:col-start-2 md:row-span-2 md:row-start-1 lg:col-start-3 lg:row-span-1">
          <PriceBlock platform={platform} />
          <TrialNote days={platform.pricing.freeTrialDays} className="mt-3 self-start" />

          {plans.length > 1 ? <PlanList plans={plans} className="mt-4" /> : null}

          <div className="mt-auto pt-4">
            <AffiliateLink
              affiliateKey={platform.affiliateKey}
              placement={placement}
              className="h-12 w-full"
            >
              Visit {platform.shortName}
            </AffiliateLink>
            <Link
              href={href}
              className="mt-3 block text-center text-caption font-medium text-ink-900 underline decoration-ink-300 underline-offset-4 hover:decoration-ink-900"
            >
              Read the full review
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}

function MobilePrice({ platform }: { platform: Platform }) {
  const price = headlinePrice(platform);
  return (
    <p className="shrink-0 text-right md:hidden">
      <span className="block text-caption text-ink-500">{price.from ? 'From' : 'Price'}</span>
      <span className="tabular font-display text-h3 font-medium leading-none text-ink-900">
        {price.amount}
      </span>
      {price.unit === '/month' ? <span className="text-caption text-ink-500">/mo</span> : null}
    </p>
  );
}

/* ------------------------------------------------------- logo price tile */

/** Big logo over its price. The home page opens with a row of these. */
export function LogoPriceTile({
  platform,
  rank,
  href,
}: {
  platform: Platform;
  rank?: number;
  href: string;
}) {
  const price = headlinePrice(platform);
  const pick = pickFor(platform.slug);
  return (
    <Link
      href={href}
      className="group flex h-full flex-col overflow-hidden rounded-xl border border-line bg-surface-elevated transition-colors duration-[140ms] hover:border-ink-900"
    >
      <LogoTile
        slug={platform.slug}
        name={platform.name}
        decorative
        fill={0.44}
        inset={0.84}
        className="h-24 w-full border-b border-line sm:h-32 md:h-36"
      />
      <span className="flex flex-1 flex-col p-3 sm:p-4">
        <span className="flex items-start justify-between gap-2 sm:gap-3">
          <span className="min-w-0">
            <span className="block font-display text-body-s font-medium text-ink-900 group-hover:underline underline-offset-4 sm:text-h4">
              {platform.shortName}
            </span>
            {pick ? (
              <span className="mt-0.5 hidden text-caption text-ink-500 sm:block">
                {rank ? `No. ${rank}, ` : ''}
                {pick.award.charAt(0).toLowerCase() + pick.award.slice(1)}
              </span>
            ) : null}
            <span className="tabular mt-0.5 block text-caption text-ink-500 sm:hidden">
              {rank ? `No. ${rank}, ` : ''}scored {formatScore(platform.total)}
            </span>
          </span>
          <ScoreBadge value={platform.total} size="sm" className="hidden sm:grid" />
        </span>
        <span className="mt-auto flex flex-wrap items-baseline gap-x-1.5 pt-3 sm:pt-4">
          {price.from ? <span className="text-caption text-ink-500">From</span> : null}
          <span className="tabular font-display text-h4 font-medium tracking-[-0.02em] text-ink-900 sm:text-h3">
            {price.amount}
          </span>
          {price.unit ? (
            <span className="text-caption text-ink-500">
              {price.unit === '/month' ? '/mo' : price.unit}
            </span>
          ) : null}
        </span>
      </span>
    </Link>
  );
}

/* --------------------------------------------------------- listener guide */

/**
 * "If you are this listener, start here." One row per platform, written from
 * the reader's side, with the price beside the answer.
 */
export function ListenerGuide({ platforms }: { platforms: Platform[] }) {
  return (
    <ul className="overflow-hidden rounded-xl border border-line bg-surface-elevated">
      {platforms.map((platform) => {
        const pick = pickFor(platform.slug);
        if (!pick) return null;
        const price = headlinePrice(platform);
        return (
          <li key={platform.slug} className="border-b border-line last:border-0">
            <Link
              href={`/reviews/${platform.slug}`}
              className="group grid items-center gap-4 px-5 py-5 transition-colors duration-[140ms] hover:bg-surface-raised md:grid-cols-[minmax(0,1fr)_176px_150px] md:gap-8 md:px-6 xl:grid-cols-[minmax(0,1fr)_176px_150px_220px]"
            >
              <span className="min-w-0">
                <span className="block font-display text-h4 font-medium text-ink-900">
                  {pick.listener}
                </span>
                <span className="mt-1 block text-caption text-ink-500">
                  {platform.bestFor[0]}
                </span>
              </span>
              <LogoTile
                slug={platform.slug}
                name={platform.name}
                decorative
                fill={0.5}
                className="h-16 w-44 rounded-md border border-line"
              />
              <span className="flex items-baseline gap-1.5">
                {price.from ? <span className="text-caption text-ink-500">From</span> : null}
                <span className="tabular font-display text-h3 font-medium text-ink-900">
                  {price.amount}
                </span>
                {price.unit === '/month' ? (
                  <span className="text-caption text-ink-500">/mo</span>
                ) : null}
              </span>
              <span className="text-caption font-medium text-ink-900 underline decoration-ink-300 underline-offset-4 group-hover:decoration-ink-900 md:hidden xl:block xl:text-right">
                Read the {platform.shortName} review
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

/* ------------------------------------------------------------ price table */

/**
 * Every plan on the site in one table, one row per plan. Prices, trials, and
 * credits all come from the platform records, so this table cannot disagree
 * with a review.
 */
export function PriceTable({ platforms }: { platforms: Platform[] }) {
  return (
    <div
      className="scroll-x rounded-xl border border-line bg-surface-elevated"
      tabIndex={0}
      role="region"
      aria-label="Audiobook service prices compared"
    >
      <table className="w-full min-w-[820px] border-collapse">
        <caption className="sr-only">
          Monthly prices, free trials, and credits for every plan we track
        </caption>
        <thead>
          <tr className="border-b border-line-strong text-left">
            {[
              'Service',
              'Plan',
              'Monthly price',
              'Free trial',
              'Credits a month',
              'Cost per credit book',
            ].map((h, i) => (
              <th
                key={h}
                scope="col"
                className={cn(
                  'px-4 py-3.5 text-caption font-semibold text-ink-700',
                  i === 0 && 'sticky left-0 z-10 bg-surface-elevated pl-5',
                  i >= 2 && 'text-right',
                )}
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {platforms.map((platform) =>
            platform.pricing.plans.map((plan, i) => {
              const first = i === 0;
              const span = platform.pricing.plans.length;
              const perBook =
                plan.priceMonthly !== null && plan.creditsPerMonth
                  ? plan.priceMonthly / plan.creditsPerMonth
                  : null;
              const trial = platform.pricing.freeTrialDays;
              return (
                <tr
                  key={`${platform.slug}-${plan.name}`}
                  className={cn(
                    'align-middle',
                    i === span - 1 ? 'border-b border-line last:border-0' : '',
                  )}
                >
                  {first ? (
                    <th
                      scope="rowgroup"
                      rowSpan={span}
                      className="sticky left-0 z-10 bg-surface-elevated py-4 pr-4 pl-5 text-left align-top font-normal"
                    >
                      <Link
                        href={`/reviews/${platform.slug}`}
                        className="group flex items-center gap-3"
                      >
                        <LogoTile
                          slug={platform.slug}
                          name={platform.name}
                          decorative
                          fill={0.6}
                          className="h-14 w-32 shrink-0 rounded-md border border-line"
                        />
                        <span>
                          <span className="block text-body-s font-semibold text-ink-900 group-hover:underline underline-offset-4">
                            {platform.shortName}
                          </span>
                          <span className="tabular block text-caption text-ink-500">
                            {formatScore(platform.total)} / 10
                          </span>
                        </span>
                      </Link>
                    </th>
                  ) : null}
                  <td className="px-4 py-4 text-body-s text-ink-800">{plan.name}</td>
                  <td
                    className={cn(
                      'tabular px-4 py-4 text-right font-display text-h4 font-medium',
                      plan.priceMonthly === null && !isPerTitle(plan)
                        ? 'text-body-s italic text-ink-400'
                        : 'text-ink-900',
                      isPerTitle(plan) && 'font-sans text-body-s text-ink-600',
                    )}
                  >
                    {monthlyLabel(plan)}
                  </td>
                  <Cell
                    value={trial === null ? null : `${trial} days`}
                    empty={platform.category === 'library' ? 'Always free' : undefined}
                  />
                  <Cell
                    value={plan.creditsPerMonth === null ? null : String(plan.creditsPerMonth)}
                    empty={platform.category === 'credit' ? undefined : 'No credits'}
                  />
                  <Cell
                    value={perBook === null ? null : formatUsd(perBook)}
                    empty="No credits"
                    strong
                  />
                </tr>
              );
            }),
          )}
        </tbody>
      </table>
    </div>
  );
}

/**
 * A table cell for a figure. `empty` is what a null means for this column:
 * a library has no free trial because it is free, which is not the same as a
 * price we have not checked. Without `empty`, null renders as unverified.
 */
function Cell({
  value,
  empty,
  strong = false,
}: {
  value: string | null;
  empty?: string;
  strong?: boolean;
}) {
  const unverified = value === null && !empty;
  return (
    <td
      className={cn(
        'tabular px-4 py-4 text-right text-body-s',
        value !== null
          ? cn('text-ink-900', strong ? 'font-semibold' : 'font-medium')
          : unverified
            ? 'italic text-ink-400'
            : 'text-ink-500',
      )}
      title={unverified ? 'We have not confirmed this figure ourselves.' : undefined}
    >
      {value ?? (empty || NOT_VERIFIED)}
    </td>
  );
}

/* ---------------------------------------------------------------- score */

export function ScoreNumeral({
  value,
  size = 'lg',
  className,
}: {
  value: number;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}) {
  const sizes = {
    sm: 'text-h3',
    md: 'text-h1',
    lg: 'text-display-2',
  } as const;
  return (
    <p className={cn('flex items-baseline gap-1.5', className)}>
      <span className={cn('tabular font-display font-medium text-ink-900', sizes[size])}>
        {formatScore(value)}
      </span>
      <span className="text-caption text-ink-500">/ 10</span>
    </p>
  );
}

/** Colour is never the only signal: every bar carries its number. */
export function RubricBars({ scores }: { scores: Scores }) {
  return (
    <dl className="space-y-3">
      {RUBRIC.map((entry) => {
        const value = scores[entry.key];
        return (
          <div key={entry.key} className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1.5">
            <dt className="text-caption text-ink-700">{entry.label}</dt>
            <dd className="tabular text-caption font-medium text-ink-900">
              {value.toFixed(1)}
            </dd>
            <div
              className="col-span-2 h-1 w-full bg-ink-200"
              role="img"
              aria-label={`${entry.label}, ${value.toFixed(1)} out of 10`}
            >
              <div
                className="h-full origin-left bg-lime-400"
                style={{ width: `${(value / 10) * 100}%` }}
              />
            </div>
          </div>
        );
      })}
    </dl>
  );
}

export function MicroBar({ value, className }: { value: number; className?: string }) {
  return (
    <div
      className={cn('h-1 w-16 bg-ink-200', className)}
      role="img"
      aria-label={`Score ${value.toFixed(1)} out of 10`}
    >
      <div className="h-full bg-lime-400" style={{ width: `${(value / 10) * 100}%` }} />
    </div>
  );
}

/* --------------------------------------------------------- verdict card */

export function VerdictCard({ platform }: { platform: Platform }) {
  const credits = platform.pricing.plans[0]?.creditsPerMonth ?? null;
  const trial = platform.pricing.freeTrialDays;

  return (
    <div className="rounded-xl border border-line bg-surface-elevated">
      <div className="grid gap-10 p-6 md:p-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-14">
        <div>
          <h2 className="text-h3">Our verdict</h2>
          <div className="mt-5 flex items-center gap-4">
            <ScoreBadge value={platform.total} size="lg" />
            <div>
              <p className="font-display text-h3 font-medium text-ink-900">
                {scoreLabel(platform.total)}
              </p>
              <p className="text-caption text-ink-500">Harlowe score, out of 10</p>
            </div>
          </div>
          <p className="mt-6 text-body text-ink-700">{platform.verdict}</p>

          <p className="mt-7 text-caption font-semibold text-ink-900">Best for</p>
          <ul className="mt-2.5 space-y-2">
            {platform.bestFor.map((item) => (
              <li key={item} className="flex gap-2.5 text-body-s text-ink-700">
                <Check size={17} className="mt-1 shrink-0 text-lime-700" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-8">
          <div>
            <p className="mb-4 text-caption font-semibold text-ink-900">How it scored</p>
            <RubricBars scores={platform.scores} />
          </div>
          <dl className="border-t border-line">
            <Row
              label="Free trial"
              value={trial === null ? NOT_VERIFIED : `${trial} days`}
            />
            <Row
              label="Credits on the main plan"
              value={
                credits === null
                  ? platform.category === 'credit'
                    ? NOT_VERIFIED
                    : 'No credits'
                  : `${credits} a month`
              }
            />
            <Row
              label="Catalog"
              value={
                platform.catalog.totalTitles === null
                  ? NOT_VERIFIED
                  : `${formatCount(platform.catalog.totalTitles)} titles`
              }
            />
          </dl>
        </div>
      </div>
    </div>
  );
}

/**
 * Price, trial, every plan, and the button. The review hero carries the full
 * version; the sticky sidebar carries the compact one with the logo on top.
 */
export function PriceBox({
  platform,
  placement,
  compact = false,
  className,
}: {
  platform: Platform;
  placement: string;
  compact?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'rounded-xl border border-ink-900 bg-surface-elevated p-5',
        !compact && 'md:p-6',
        className,
      )}
    >
      {compact ? (
        <LogoTile
          slug={platform.slug}
          name={platform.name}
          decorative
          fill={0.5}
          className="mb-5 h-20 w-full rounded-lg border border-line"
        />
      ) : null}
      <PriceBlock platform={platform} size={compact ? 'md' : 'lg'} />
      <TrialNote days={platform.pricing.freeTrialDays} className="mt-3" />

      {platform.pricing.plans.length > 1 ? (
        <PlanList plans={platform.pricing.plans} className="mt-4" />
      ) : null}

      <AffiliateLink
        affiliateKey={platform.affiliateKey}
        placement={placement}
        className="mt-4 h-12 w-full"
      >
        Visit {platform.shortName}
      </AffiliateLink>

      <p className="mt-3 text-caption text-ink-500">
        {platform.lastVerified
          ? `Prices verified ${formatDate(platform.lastVerified)}.`
          : 'Prices have not yet been through a first party verification pass.'}
      </p>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  const unverified = value === NOT_VERIFIED;
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-line py-2.5 last:border-0">
      <dt className="text-body-s text-ink-500">{label}</dt>
      <dd
        className={cn(
          'tabular text-right text-body-s font-medium',
          unverified ? 'text-ink-400 italic' : 'text-ink-900',
        )}
        title={unverified ? 'We have not confirmed this figure ourselves.' : undefined}
      >
        {value}
      </dd>
    </div>
  );
}

/* ------------------------------------------------------------ spec table */

export function SpecTable({ platform }: { platform: Platform }) {
  const f = platform.features;
  const bool = (v: boolean | null) =>
    v === null ? NOT_VERIFIED : v ? 'Yes' : 'No';

  const rows: [string, string][] = [
    ['Category', categoryLabel(platform.category)],
    [
      'Cheapest plan',
      (() => {
        const plan = cheapestPlan(platform);
        return plan === null
          ? NOT_VERIFIED
          : `${formatUsd(plan.price)} a month, ${plan.name}`;
      })(),
    ],
    [
      'Free trial',
      platform.pricing.freeTrialDays === null
        ? NOT_VERIFIED
        : `${platform.pricing.freeTrialDays} days`,
    ],
    [
      'Catalog size',
      platform.catalog.totalTitles === null
        ? NOT_VERIFIED
        : `${formatCount(platform.catalog.totalTitles)} titles`,
    ],
    ['Exclusives', platform.catalog.exclusives ?? NOT_VERIFIED],
    ['Included listening', platform.catalog.includedListening ?? NOT_VERIFIED],
    ['Offline download', bool(f.offlineDownload)],
    ['Credit rollover', bool(f.creditRollover)],
    [
      'Credit expiry',
      f.creditExpiryMonths === null
        ? NOT_VERIFIED
        : f.creditExpiryMonths === 0
          ? 'Credits do not expire'
          : `${f.creditExpiryMonths} months`,
    ],
    ['Cancel anytime', bool(f.cancelAnytime)],
    ['Refund window', f.refundWindow ?? NOT_VERIFIED],
    ['Family sharing', bool(f.familySharing)],
    ['Playback speed', f.playbackSpeedRange ?? NOT_VERIFIED],
    ['Sleep timer', bool(f.sleepTimer)],
    ['Keep after cancelling', f.keepAfterCancel ?? NOT_VERIFIED],
    ['Devices', f.platforms.length ? f.platforms.join(', ') : NOT_VERIFIED],
  ];

  return (
    <table className="w-full border-collapse">
      <caption className="sr-only">
        Specifications for {platform.name}, with unverified fields marked
      </caption>
      <tbody>
        {rows.map(([label, value]) => {
          const unverified = value === NOT_VERIFIED;
          return (
            <tr key={label} className="border-b border-line last:border-0">
              <th
                scope="row"
                className="w-2/5 py-3 pr-4 text-left text-body-s font-normal text-ink-500 align-top"
              >
                {label}
              </th>
              <td
                className={cn(
                  'tabular py-3 text-body-s',
                  unverified ? 'italic text-ink-400' : 'font-medium text-ink-900',
                )}
                title={unverified ? 'We have not confirmed this figure ourselves.' : undefined}
              >
                {value}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

export { categoryLabel } from '@/lib/content/types';

/* ------------------------------------------------------------ pros, cons */

export function ProsCons({ pros, cons }: { pros: string[]; cons: string[] }) {
  return (
    <div className="grid gap-10 md:grid-cols-2 md:gap-0">
      <div className="md:pr-10">
        <Eyebrow className="mb-4">What works</Eyebrow>
        <ul className="space-y-3">
          {pros.map((item) => (
            <li key={item} className="flex gap-3 text-body-s text-ink-700">
              <Check size={18} className="mt-1 shrink-0 text-lime-700" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="md:border-l md:border-line md:pl-10">
        <Eyebrow className="mb-4">What does not</Eyebrow>
        <ul className="space-y-3">
          {cons.map((item) => (
            <li key={item} className="flex gap-3 text-body-s text-ink-700">
              <Minus size={18} className="mt-1 shrink-0 text-ink-800" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------ price math */

/**
 * A worked example computed from the pricing data, never typed by hand.
 * Renders an honest empty state when the inputs are unverified.
 */
export function PriceMath({ platform }: { platform: Platform }) {
  const plan = platform.pricing.plans[0];
  const monthly = plan?.priceMonthly ?? null;
  const credits = plan?.creditsPerMonth ?? null;

  if (monthly === null) {
    return (
      <div className="border-l-[3px] border-line-strong bg-surface-sunken px-5 py-4">
        <p className="text-body-s text-ink-700">
          We cannot compute a cost per book for {platform.name} until its plan pricing has
          been verified. The figure will appear here once it has.
        </p>
      </div>
    );
  }

  const year = monthly * 12;
  const booksPerYear = credits ? credits * 12 : null;
  const perBook = booksPerYear ? year / booksPerYear : null;
  const perHour = perBook ? perBook / 9.5 : null;

  return (
    <div className="rounded-lg border border-line bg-surface-elevated p-6">
      <Eyebrow className="mb-5">What a year actually costs</Eyebrow>
      <dl className="grid gap-6 sm:grid-cols-3">
        <div>
          <dt className="text-caption text-ink-500">Twelve months</dt>
          <dd className="tabular mt-1 font-display text-h3 font-medium text-ink-900">
            {formatUsd(year)}
          </dd>
        </div>
        <div>
          <dt className="text-caption text-ink-500">Cost per book</dt>
          <dd className="tabular mt-1 font-display text-h3 font-medium text-ink-900">
            {perBook === null ? NOT_VERIFIED : formatUsd(perBook)}
          </dd>
        </div>
        <div>
          <dt className="text-caption text-ink-500">Cost per hour</dt>
          <dd className="tabular mt-1 font-display text-h3 font-medium text-ink-900">
            {perHour === null ? NOT_VERIFIED : formatUsd(perHour)}
          </dd>
        </div>
      </dl>
      <p className="mt-5 border-t border-line pt-4 text-caption text-ink-500">
        Based on the {plan?.name} plan at {formatUsd(monthly)} a month
        {booksPerYear ? `, ${booksPerYear} books a year` : ''}. Cost per hour assumes the
        9.5 hour median length of a US audiobook. Sample titles cost nothing.
      </p>
    </div>
  );
}

/* ----------------------------------------------------------- platform row */

export function PlatformRow({
  platform,
  rank,
  showVerified = true,
}: {
  platform: Platform;
  rank?: number;
  showVerified?: boolean;
}) {
  const price = priceFrom(platform);
  return (
    <article className="group border-b border-line py-8 transition-colors last:border-0">
      <div className="grid gap-5 md:grid-cols-[auto_1fr_auto] md:items-start md:gap-8">
        {rank ? (
          <p className="tabular font-display text-h2 font-medium leading-none text-ink-200 md:w-16">
            {String(rank).padStart(2, '0')}
          </p>
        ) : null}

        <div>
          <PlatformMark
            slug={platform.slug}
            name={platform.name}
            height={19}
            decorative
            className="mb-3 text-ink-400 transition-colors duration-[140ms] group-hover:text-ink-900"
          />
          <h3 className="text-h3">
            <Link href={`/reviews/${platform.slug}`} className="hover:underline underline-offset-4">
              {platform.name}
            </Link>
          </h3>
          <p className="mt-2 max-w-xl text-body-s text-ink-500">{platform.oneLine}</p>
          <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-caption text-ink-500">
            <span>{categoryLabel(platform.category)}</span>
            <span className="tabular">
              {price === null ? NOT_VERIFIED : `From ${formatUsd(price)} a month`}
            </span>
            {showVerified ? (
              <span>
                {platform.lastVerified
                  ? `Verified ${formatDate(platform.lastVerified)}`
                  : 'Verification pending'}
              </span>
            ) : null}
          </div>
        </div>

        <div className="flex items-center gap-5 md:flex-col md:items-end md:gap-3">
          <ScoreNumeral value={platform.total} size="sm" />
          <MicroBar value={platform.total} />
          <Link
            href={`/reviews/${platform.slug}`}
            className="text-caption font-medium text-ink-900 underline decoration-ink-300 underline-offset-4 hover:decoration-ink-900"
          >
            Read the review
          </Link>
        </div>
      </div>
    </article>
  );
}
