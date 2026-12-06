import type { MetadataRoute } from 'next';
import { absoluteUrl } from '@/config/site';
import {
  getAlternativesPages,
  getComparisons,
  getPlatforms,
  getPosts,
} from '@/lib/content';

const STATIC_ROUTES: { path: string; priority: number; frequency: 'daily' | 'weekly' | 'monthly' | 'yearly' }[] = [
  { path: '/', priority: 1, frequency: 'weekly' },
  { path: '/reviews', priority: 0.9, frequency: 'weekly' },
  { path: '/compare', priority: 0.9, frequency: 'weekly' },
  { path: '/alternatives', priority: 0.8, frequency: 'weekly' },
  { path: '/blog', priority: 0.8, frequency: 'weekly' },
  { path: '/how-we-review', priority: 0.7, frequency: 'monthly' },
  { path: '/about', priority: 0.6, frequency: 'monthly' },
  { path: '/editorial-policy', priority: 0.5, frequency: 'yearly' },
  { path: '/affiliate-disclosure', priority: 0.5, frequency: 'yearly' },
  { path: '/contact', priority: 0.5, frequency: 'yearly' },
  { path: '/privacy', priority: 0.3, frequency: 'yearly' },
  { path: '/terms', priority: 0.3, frequency: 'yearly' },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const today = new Date();

  const staticEntries = STATIC_ROUTES.map((route) => ({
    url: absoluteUrl(route.path),
    lastModified: today,
    changeFrequency: route.frequency,
    priority: route.priority,
  }));

  const platforms = getPlatforms().map((p) => ({
    url: absoluteUrl(`/reviews/${p.slug}`),
    lastModified: new Date(p.updated),
    changeFrequency: 'monthly' as const,
    priority: 0.9,
  }));

  const comparisons = getComparisons().map((c) => ({
    url: absoluteUrl(`/compare/${c.slug}`),
    lastModified: new Date(c.updated),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  const alternatives = getAlternativesPages().map((a) => ({
    url: absoluteUrl(`/alternatives/${a.slug}`),
    lastModified: new Date(a.updated),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  const posts = getPosts().map((p) => ({
    url: absoluteUrl(`/blog/${p.slug}`),
    lastModified: new Date(p.updated),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  // /go, /search, and /api are excluded deliberately. See robots.ts.
  return [...staticEntries, ...platforms, ...comparisons, ...alternatives, ...posts];
}
