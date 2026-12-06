/**
 * Full colour merchant logos.
 *
 * Each entry points at that merchant's own asset in its own colours. The files
 * are the same official sources recorded in marks.json, with one addition:
 * Spotify's green full logo from its press kit, beside the black one the
 * single colour masks are built from.
 *
 * Audiobooks.com and Libby publish their logos only in white. They are shown
 * on the ground each merchant uses for them itself (see tokens.css), never
 * recoloured.
 *
 * Hand maintained. scripts/build-platform-marks.mjs owns platform-marks.ts and
 * does not touch this file.
 *
 * Trademarks are the property of their respective owners and appear here
 * nominatively, to identify the services under review.
 */
export type LogoGround = 'light' | 'audiobooks' | 'libby';

export type PlatformLogoAsset = {
  slug: string;
  name: string;
  /** Path under /public. */
  src: string;
  /** Intrinsic size, used for the aspect ratio. */
  width: number;
  height: number;
  ground: LogoGround;
  /**
   * Optical balance, 0 to 1. A compact mark such as Audible's reads larger
   * than a long wordmark at the same box size, so each is nudged until the
   * set looks even in a row.
   */
  optical: number;
  source: string;
};

export const PLATFORM_LOGOS: Record<string, PlatformLogoAsset> = {
  audible: {
    slug: 'audible',
    name: 'Audible',
    src: '/brand/platforms/audible.svg',
    width: 140,
    height: 54,
    ground: 'light',
    optical: 1,
    source:
      'https://m.media-amazon.com/images/G/01/audibleweb/arya/navigation/audible_logo._V517446980_.svg',
  },
  'audiobooks-com': {
    slug: 'audiobooks-com',
    name: 'Audiobooks.com',
    src: '/brand/platforms/audiobooks-com.png',
    width: 530,
    height: 129,
    ground: 'audiobooks',
    optical: 1,
    source: 'https://images.audiobooks.com/header-logos/AS_Logo_White.png',
  },
  libby: {
    slug: 'libby',
    name: 'Libby',
    src: '/brand/platforms/libby.svg',
    width: 84.72,
    height: 29.76,
    ground: 'libby',
    optical: 1,
    source:
      'https://images.contentstack.io/v3/assets/bltdc257b82c00b9f1b/blt4f75235cbf4fc01b/68485c934fb470338083cc5f/LibbyLogo.svg',
  },
  'libro-fm': {
    slug: 'libro-fm',
    name: 'Libro.fm',
    src: '/brand/platforms/libro-fm.svg',
    width: 279.52,
    height: 59.5,
    ground: 'light',
    optical: 1,
    source: 'https://cdn.libro.fm/assets/website-images/logo-libro-2021.svg',
  },
  everand: {
    slug: 'everand',
    name: 'Everand',
    src: '/brand/platforms/everand.svg',
    width: 650,
    height: 130.79,
    ground: 'light',
    optical: 0.64,
    source:
      'https://assets.production.scribd.com/mfe-landing-pages/_next/static/media/everand_logo_wordmark.svg',
  },
  spotify: {
    slug: 'spotify',
    name: 'Spotify',
    src: '/brand/platforms/spotify-green.png',
    width: 658,
    height: 180,
    ground: 'light',
    optical: 0.95,
    source:
      'https://storage.googleapis.com/pr-newsroom-wp/1/2023/05/Spotify_Full_Logo_RGB_Green.png',
  },
  kobo: {
    slug: 'kobo',
    name: 'Kobo',
    src: '/brand/platforms/kobo.svg',
    width: 415.83,
    height: 77.42,
    ground: 'light',
    optical: 1,
    source: 'https://static.kobo.com/1.0.1.6154/Images/logos/rakuten-kobo-landscape.svg',
  },
};

export function platformLogo(slug: string): PlatformLogoAsset | null {
  return PLATFORM_LOGOS[slug] ?? null;
}

/** Background utility for a logo's ground. */
export const GROUND_CLASS: Record<LogoGround, string> = {
  light: 'bg-surface-elevated',
  audiobooks: 'bg-brand-audiobooks',
  libby: 'bg-brand-libby',
};
