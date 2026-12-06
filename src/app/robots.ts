import type { MetadataRoute } from 'next';
import { absoluteUrl, indexable } from '@/config/site';

export default function robots(): MetadataRoute.Robots {
  if (!indexable) {
    // Preview deployments: keep every page out of search results.
    return { rules: [{ userAgent: '*', disallow: '/' }] };
  }
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/go/', '/api/', '/search', '/dev-marks'],
      },
    ],
    sitemap: absoluteUrl('/sitemap.xml'),
  };
}
