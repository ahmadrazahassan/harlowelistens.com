import { brand, siteUrl } from './brand';

export const site = {
  url: siteUrl,
  locale: 'en-US',
  language: 'en',
  titleSeparator: ' · ',
  defaultTitle: `${brand.name}${' · '}${brand.descriptor}`,
  defaultDescription:
    'We subscribe to every major audiobook service on our own money, score each one against seven published criteria, and publish the numbers with the date we checked them.',
  ogImageAlt: `${brand.name}. ${brand.taglineShort}`,
} as const;

/**
 * Search engines may index only the production deployment. Vercel sets
 * VERCEL_ENV on every deploy, so preview URLs on *.vercel.app stay out of the
 * index and cannot compete with the real domain. Off Vercel, everything is
 * indexable.
 */
export const indexable =
  !process.env.VERCEL_ENV || process.env.VERCEL_ENV === 'production';

/**
 * Cookieless analytics, off until NEXT_PUBLIC_PLAUSIBLE_DOMAIN is set. The
 * privacy notice reads this too, so it never describes analytics that are not
 * running.
 */
export const analyticsDomain = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN || null;

export function absoluteUrl(path: string): string {
  if (path.startsWith('http')) return path;
  return `${site.url}${path.startsWith('/') ? path : `/${path}`}`;
}
