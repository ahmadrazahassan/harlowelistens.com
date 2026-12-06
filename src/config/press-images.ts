/**
 * Images from the merchants' own press kits, published for editorial use.
 *
 * Only assets a merchant offers publicly to the press belong here, each with
 * its source and the credit line shown under it. Anything showing a book
 * cover is left out even when a press kit includes it: covers belong to the
 * publishers, not the platforms (IMAGE_PROMPTS.md section 9). The originals
 * are kept in output/press-kits/.
 *
 * Checked December 2026:
 *   Spotify    audiobook illustrations, Audiobooks on Spotify media kit
 *   Libby      mascot artwork, OverDrive's Libby press kit (its app
 *              screenshots and device shots all show book covers)
 *   Audible    the media kit offers logos only
 *   Kobo       Rakuten requires written consent for its press images
 *   Libro.fm, Everand, Audiobooks.com
 *              no public press images; request them from each press team
 */
export type PressImage = {
  src: string;
  width: number;
  height: number;
  alt: string;
};

export type PressKit = {
  /** Shown under the banner. */
  credit: string;
  /** The press kit page the images came from. */
  source: string;
  images: PressImage[];
};

export const PRESS_KITS: Record<string, PressKit> = {
  spotify: {
    credit: 'Illustrations from the Spotify press kit',
    source: 'https://newsroom.spotify.com/media-kit/audiobooks-on-spotify/',
    images: [
      {
        src: '/images/press/spotify/commute-read.webp',
        width: 1200,
        height: 1200,
        alt: 'Illustration of a commuter on a train listening on headphones.',
      },
      {
        src: '/images/press/spotify/on-the-go-read.webp',
        width: 1200,
        height: 1200,
        alt: 'Illustration of a woman by a window listening on headphones.',
      },
      {
        src: '/images/press/spotify/beach-read.webp',
        width: 1200,
        height: 1200,
        alt: 'Illustration of two people lying on a beach towel wearing headphones.',
      },
    ],
  },
  libby: {
    credit: 'Libby mascot from the OverDrive press kit',
    source: 'https://company.overdrive.com/company-profile/news/',
    images: [
      {
        src: '/images/press/libby/mascot.webp',
        width: 600,
        height: 600,
        alt: 'The Libby app mascot, a smiling character with a teal bookmark.',
      },
    ],
  },
};

export function pressKitFor(slug: string): PressKit | null {
  return PRESS_KITS[slug] ?? null;
}
