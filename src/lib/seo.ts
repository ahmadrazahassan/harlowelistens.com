import type { Metadata } from 'next';
import { site, absoluteUrl } from '@/config/site';
import { brand } from '@/config/brand';

type BuildMetadataArgs = {
  title: string;
  description: string;
  path: string;
  type?: 'website' | 'article';
  published?: string;
  modified?: string;
  authorName?: string;
  noindex?: boolean;
};

/**
 * Every route builds metadata through here. The separator is a middle dot,
 * never a dash. See PROMPT.md section 14.1.
 */
export function buildMetadata({
  title,
  description,
  path,
  type = 'website',
  published,
  modified,
  authorName,
  noindex = false,
}: BuildMetadataArgs): Metadata {
  const url = absoluteUrl(path);
  const fullTitle = `${title}${site.titleSeparator}${brand.name}`;

  return {
    // `absolute` so the root layout template does not append the brand twice.
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: url },
    robots: noindex
      ? { index: false, follow: true }
      : { index: true, follow: true, googleBot: { index: true, follow: true } },
    openGraph: {
      type,
      url,
      title: fullTitle,
      description,
      siteName: brand.name,
      locale: 'en_US',
      ...(type === 'article'
        ? {
            publishedTime: published,
            modifiedTime: modified,
            authors: authorName ? [authorName] : undefined,
          }
        : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
    },
  };
}

/* ------------------------------------------------------------- JSON-LD ---
 * Nothing is marked up that the reader cannot see on the page.
 */

type Json = Record<string, unknown>;

export function organizationJsonLd(): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${site.url}/#organization`,
    name: brand.legalName,
    alternateName: brand.name,
    url: site.url,
    logo: absoluteUrl('/brand/harlowe-mark.svg'),
    description: site.defaultDescription,
    foundingDate: String(brand.established),
    address: {
      '@type': 'PostalAddress',
      ...(brand.address.street ? { streetAddress: brand.address.street } : {}),
      ...(brand.address.postalCode ? { postalCode: brand.address.postalCode } : {}),
      addressLocality: brand.address.city,
      addressRegion: brand.address.region,
      addressCountry: brand.address.countryCode,
    },
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'editorial',
      email: brand.email.editorial,
      areaServed: 'US',
      availableLanguage: 'English',
    },
    ...(brand.social.linkedin ? { sameAs: [brand.social.linkedin] } : {}),
  };
}

export function websiteJsonLd(): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${site.url}/#website`,
    url: site.url,
    name: brand.name,
    description: site.defaultDescription,
    publisher: { '@id': `${site.url}/#organization` },
    inLanguage: site.locale,
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${site.url}/search?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  };
}

export function breadcrumbJsonLd(trail: { label: string; href: string }[]): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((crumb, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: crumb.label,
      item: absoluteUrl(crumb.href),
    })),
  };
}

export function reviewJsonLd(args: {
  platformName: string;
  platformUrl: string;
  slug: string;
  score: number;
  verdict: string;
  published: string;
  modified: string;
  authorName: string;
}): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'Review',
    url: absoluteUrl(`/reviews/${args.slug}`),
    itemReviewed: {
      '@type': 'SoftwareApplication',
      name: args.platformName,
      applicationCategory: 'MultimediaApplication',
      operatingSystem: 'iOS, Android, Web',
      url: args.platformUrl,
    },
    reviewRating: {
      '@type': 'Rating',
      ratingValue: args.score,
      bestRating: 10,
      worstRating: 0,
    },
    reviewBody: args.verdict,
    datePublished: args.published,
    dateModified: args.modified,
    author: { '@type': 'Organization', name: brand.name, url: site.url },
    publisher: { '@id': `${site.url}/#organization` },
  };
}

export function articleJsonLd(args: {
  title: string;
  description: string;
  path: string;
  published: string;
  modified: string;
  authorName: string;
  authorSlug: string;
  image?: string;
}): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: args.title,
    description: args.description,
    mainEntityOfPage: { '@type': 'WebPage', '@id': absoluteUrl(args.path) },
    datePublished: args.published,
    dateModified: args.modified,
    author: {
      '@type': 'Person',
      name: args.authorName,
      url: absoluteUrl(`/about#${args.authorSlug}`),
    },
    publisher: { '@id': `${site.url}/#organization` },
    ...(args.image ? { image: absoluteUrl(args.image) } : {}),
  };
}

export function faqJsonLd(faq: { q: string; a: string }[]): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };
}

export function itemListJsonLd(
  items: { name: string; path: string }[],
  listName: string,
): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: listName,
    numberOfItems: items.length,
    itemListOrder: 'https://schema.org/ItemListOrderDescending',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      url: absoluteUrl(item.path),
    })),
  };
}

export function personJsonLd(author: {
  name: string;
  role: string;
  bio: string;
  slug: string;
  linkedin?: string;
}): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: author.name,
    jobTitle: author.role,
    description: author.bio,
    url: absoluteUrl(`/about#${author.slug}`),
    worksFor: { '@id': `${site.url}/#organization` },
    knowsAbout: ['Audiobooks', 'Digital subscriptions', 'Consumer technology'],
    ...(author.linkedin ? { sameAs: [author.linkedin] } : {}),
  };
}
