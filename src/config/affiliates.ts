/**
 * Every outbound partner link on the site resolves through this file.
 *
 * While `active` is false the link points straight at the merchant with no
 * tracking parameters, so the site is honest and fully functional before any
 * affiliate approval. Nothing about the page layout changes at approval time:
 * fill in `url` and `network`, flip `active` to true, ship.
 *
 * See PROMPT.md section 15.1.
 */

export type AffiliateKey =
  | 'audiobooks-com'
  | 'audible'
  | 'libro-fm'
  | 'spotify'
  | 'everand'
  | 'kobo'
  | 'libby';

export type Affiliate = {
  label: string;
  /** Plain merchant URL, always used when `active` is false. */
  merchantUrl: string;
  /** Tracking URL from the network. Empty until approved. */
  url: string;
  /** Network name, shown on the affiliate disclosure page. Empty until approved. */
  network: string;
  active: boolean;
};

export const AFFILIATES: Record<AffiliateKey, Affiliate> = {
  'audiobooks-com': {
    label: 'Audiobooks.com',
    merchantUrl: 'https://www.audiobooks.com',
    url: '',
    network: '',
    active: false,
  },
  audible: {
    label: 'Audible',
    merchantUrl: 'https://www.audible.com',
    url: '',
    network: '',
    active: false,
  },
  'libro-fm': {
    label: 'Libro.fm',
    merchantUrl: 'https://libro.fm',
    url: '',
    network: '',
    active: false,
  },
  spotify: {
    label: 'Spotify',
    merchantUrl: 'https://www.spotify.com/us/audiobooks',
    url: '',
    network: '',
    active: false,
  },
  everand: {
    label: 'Everand',
    merchantUrl: 'https://www.everand.com',
    url: '',
    network: '',
    active: false,
  },
  kobo: {
    label: 'Kobo',
    merchantUrl: 'https://www.kobo.com/us/en/audiobooks',
    url: '',
    network: '',
    active: false,
  },
  // Libby has no affiliate program and never will. It is reviewed and ranked
  // on the same rubric as everything else, and it currently outranks two
  // services that do pay commission. That is the point.
  libby: {
    label: 'Libby',
    merchantUrl: 'https://libbyapp.com',
    url: '',
    network: '',
    active: false,
  },
};

/**
 * "May earn" is true on day one, before any program is approved, and stays
 * true afterwards, since not every link on a page pays. The FTC asks for a
 * clear statement of the relationship, not a guarantee of payment.
 */
export const DISCLOSURE_SENTENCE =
  'Harlowe Listens may earn a commission when you subscribe through links on this page. It never changes our scores.';

/**
 * The exact sentence the Amazon Associates Operating Agreement requires on
 * any site in the program. Audible pays through Amazon Associates.
 */
export const AMAZON_ASSOCIATES_STATEMENT =
  'As an Amazon Associate I earn from qualifying purchases.';

/** True once any active program pays through Amazon Associates. */
export function needsAmazonStatement(): boolean {
  return Object.values(AFFILIATES).some((a) => a.active && /amazon/i.test(a.network));
}

export function resolveAffiliate(key: string): Affiliate | null {
  return (AFFILIATES as Record<string, Affiliate>)[key] ?? null;
}

export function destinationFor(key: string): string | null {
  const entry = resolveAffiliate(key);
  if (!entry) return null;
  return entry.active && entry.url ? entry.url : entry.merchantUrl;
}

/** Programs to list on the affiliate disclosure page. */
export function activePrograms(): Affiliate[] {
  return Object.values(AFFILIATES).filter((a) => a.active);
}
