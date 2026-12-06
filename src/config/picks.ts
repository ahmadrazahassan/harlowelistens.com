/**
 * The one line award each platform carries on the rankings, and the listener
 * it suits, used by the "pick by how you listen" guide on the home page.
 *
 * Every label restates something the review already argues: the award is the
 * platform's first `bestFor` entry or its rank, put in a few words. If a
 * review's conclusion changes, change the matching entry here.
 */
export type Pick = {
  /** Short award shown on the ranked card, sentence case. */
  award: string;
  /** The listener, written as "you" for the guide. */
  listener: string;
};

export const PICKS: Record<string, Pick> = {
  audible: {
    award: 'Best overall',
    listener: 'You want the biggest catalog and the exclusives',
  },
  'audiobooks-com': {
    award: 'Best for two books a month',
    listener: 'You finish two books a month',
  },
  libby: {
    award: 'Best free option',
    listener: 'You would rather pay nothing',
  },
  'libro-fm': {
    award: 'Best for owning your audiobooks',
    listener: 'You want to own the files you buy',
  },
  everand: {
    award: 'Best for ebooks and audiobooks together',
    listener: 'You read as much as you listen',
  },
  spotify: {
    award: 'Best if you already pay for Spotify',
    listener: 'You already pay for Spotify Premium',
  },
  kobo: {
    award: 'Best without a membership',
    listener: 'You only listen a few times a year',
  },
};

export function pickFor(slug: string): Pick | null {
  return PICKS[slug] ?? null;
}
