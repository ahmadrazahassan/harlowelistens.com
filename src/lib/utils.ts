import { clsx, type ClassValue } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

/**
 * tailwind-merge has to be told about our theme, otherwise it cannot tell a
 * font-size token from a colour token and silently drops one of them. That
 * produced ink-900 text on an ink-900 background on the review filters, so the
 * scale names below are kept in sync with src/styles/tokens.css by hand.
 */
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: [
        'display-1',
        'display-2',
        'h1',
        'h2',
        'h3',
        'h4',
        'lead',
        'body',
        'body-s',
        'caption',
        'eyebrow',
      ],
      color: [
        'surface',
        'surface-raised',
        'surface-elevated',
        'surface-sunken',
        'surface-inverse',
        'line',
        'line-strong',
        'positive',
        'caution',
        'negative',
        ...[950, 900, 800, 700, 600, 500, 400, 300, 200, 100].map((n) => `ink-${n}`),
        ...[50, 100, 200, 300, 400, 500, 600, 700, 800, 900].map((n) => `lime-${n}`),
      ],
      radius: ['xs', 'sm', 'md', 'lg', 'xl', '2xl'],
      shadow: ['sm', 'md'],
    },
  },
});

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
] as const;

/** September 6, 2026 */
export function formatDate(iso: string): string {
  const [y, m, d] = iso.slice(0, 10).split('-').map(Number);
  if (!y || !m || !d) return iso;
  return `${MONTHS[m - 1]} ${d}, ${y}`;
}

/** Sep 6, 2026 */
export function formatDateShort(iso: string): string {
  const [y, m, d] = iso.slice(0, 10).split('-').map(Number);
  if (!y || !m || !d) return iso;
  return `${MONTHS[m - 1]?.slice(0, 3)} ${d}, ${y}`;
}

export function formatUsd(value: number, opts?: { cents?: boolean }): string {
  const showCents = opts?.cents ?? !Number.isInteger(value);
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: showCents ? 2 : 0,
    maximumFractionDigits: showCents ? 2 : 0,
  }).format(value);
}

export function formatCount(value: number): string {
  return new Intl.NumberFormat('en-US').format(value);
}

/**
 * The single rendering of an unverified fact. Never a guess, never a dash,
 * never an empty cell. See PROMPT.md section 16.2.
 */
export const NOT_VERIFIED = 'Not verified';

export function readingTime(text: string): number {
  const words = text.trim().split(/\s+/).length;
  return Math.max(1, Math.round(words / 225));
}

export function wordCount(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

/** Comparison slugs are canonicalised alphabetically so only one URL exists. */
export function comparisonSlug(a: string, b: string): string {
  return [a, b].sort().join('-vs-');
}

export function pluralize(n: number, one: string, many: string): string {
  return n === 1 ? one : many;
}
