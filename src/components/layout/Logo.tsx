import Link from 'next/link';
import { brand } from '@/config/brand';
import { cn } from '@/lib/utils';

/**
 * The lockup: mark and wordmark.
 *
 * No ® symbol. In the US it may only accompany a mark registered with the
 * USPTO, and showing it on an unregistered name is false marking. Add it
 * back only once the registration has issued.
 *
 * The mark is inline SVG rather than an <img> so it inherits colour and stays
 * crisp at every size. Geometry matches public/brand/harlowe-mark.svg exactly:
 * 96 unit square, radius 4, stems 14 wide at x=20 and x=62, crossbar 22.4 tall
 * starting at y=44.48 so it sits below the optical centre.
 */

export function Mark({
  size = 28,
  accent = false,
  className,
}: {
  size?: number;
  accent?: boolean;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 96 96"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <rect width="96" height="96" rx="4" className="fill-ink-900" />
      <path d="M20 20h14v56H20zM62 20h14v56H62z" className="fill-surface" />
      <path
        d="M34 44.48h28v22.4H34z"
        className={accent ? 'fill-lime-400' : 'fill-surface'}
      />
    </svg>
  );
}

export function Logo({
  className,
  markSize = 28,
  inverse = false,
}: {
  className?: string;
  markSize?: number;
  inverse?: boolean;
}) {
  return (
    <Link
      href="/"
      aria-label={`${brand.name}, home`}
      className={cn('inline-flex items-center gap-2.5', className)}
    >
      <Mark size={markSize} className={inverse ? 'invert' : undefined} />
      <span
        className={cn(
          'font-display text-[1.0625rem] font-medium uppercase leading-none tracking-[-0.005em]',
          inverse ? 'text-surface' : 'text-ink-900',
        )}
      >
        {brand.wordmark}
      </span>
    </Link>
  );
}
