/**
 * The brand lives here and nowhere else. Swapping to one of the approved
 * alternates in PROMPT.md section 2.2 is a change to this file only.
 */

/**
 * The live address of the site, from NEXT_PUBLIC_SITE_URL. Canonical links,
 * the sitemap, structured data, and every email address below follow it, so
 * attaching a new domain is one environment variable and a redeploy.
 */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://harlowelistens.com').replace(
  /\/$/,
  '',
);

/** The bare domain, without www. Role email addresses live on it. */
export const domain = new URL(siteUrl).hostname.replace(/^www\./, '');

export const brand = {
  name: 'Harlowe Listens',
  wordmark: 'HARLOWE LISTENS',
  legalName: 'Harlowe Listens',
  established: 2026,

  tagline: 'Independent reviews of every audiobook platform worth paying for.',
  taglineShort: 'Independent audiobook reviews.',
  descriptor: 'Audiobook Reviews',

  /**
   * Postal address.
   *
   * `street` is null until a real one is supplied, and every surface renders
   * the city, state, and country alone rather than an invented street. An
   * affiliate application will want the full address, so see OPEN_ITEMS.md
   * item 3 before applying.
   */
  address: {
    street: null as string | null,
    city: 'New York',
    region: 'NY',
    postalCode: null as string | null,
    country: 'United States',
    countryCode: 'US',
  },

  /** Governing law for the terms of use, and the state named in them. */
  jurisdiction: 'the State of New York',

  /** Set up forwarding for these four on the domain before launch. */
  email: {
    editorial: `editors@${domain}`,
    corrections: `corrections@${domain}`,
    press: `press@${domain}`,
    privacy: `privacy@${domain}`,
  },

  /**
   * Profiles that exist and that you control. Null hides the link everywhere,
   * including the structured data. Never point at a page you have not claimed.
   */
  social: {
    linkedin: null as string | null,
    rss: '/rss.xml',
  },

  responseTime: 'two business days',
} as const;

/** Single line address, used in prose. Skips anything not yet supplied. */
export const addressLine = [
  brand.address.street,
  `${brand.address.city}, ${brand.address.region}`,
  brand.address.postalCode,
  brand.address.country,
]
  .filter(Boolean)
  .join(', ');

/** Multi line address, used where a block is appropriate. */
export const addressLines = [
  brand.address.street,
  `${brand.address.city}, ${brand.address.region}${brand.address.postalCode ? ` ${brand.address.postalCode}` : ''}`,
  brand.address.country,
].filter((line): line is string => Boolean(line));

export const footerLine = `${brand.legalName} · Est. ${brand.established} · ${brand.address.city}, ${brand.address.region}`;
