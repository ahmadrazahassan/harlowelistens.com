/**
 * The Harlowe Listens rubric. Seven criteria, weights summing to 100.
 *
 * Scores are computed, never typed by hand. Every category score is defended
 * by at least one sentence in the review body. See PROMPT.md section 9.
 */

export const RUBRIC = [
  {
    key: 'catalog',
    index: '01',
    label: 'Catalog depth and exclusives',
    weight: 20,
    measures:
      'Total titles, breadth across genres, exclusive originals, and how long new releases take to arrive.',
  },
  {
    key: 'value',
    index: '02',
    label: 'Price and value per hour',
    weight: 20,
    measures:
      'What a finished book actually costs on the cheapest sensible plan, and what an hour of listening costs alongside it.',
  },
  {
    key: 'app',
    index: '03',
    label: 'App and listening experience',
    weight: 15,
    measures:
      'Player controls, library management, cross device sync, and whether search finds the book you asked for.',
  },
  {
    key: 'narration',
    index: '04',
    label: 'Narration and audio standards',
    weight: 10,
    measures:
      'Production quality, whether narrators are credited, sample availability, and delivered audio bitrate.',
  },
  {
    key: 'flexibility',
    index: '05',
    label: 'Membership flexibility',
    weight: 15,
    measures:
      'Credit rollover, credit expiry, the ability to pause, cancellation friction, and refund policy.',
  },
  {
    key: 'devices',
    index: '06',
    label: 'Device and offline coverage',
    weight: 10,
    measures:
      'Supported platforms, CarPlay and Android Auto, smart speakers, and whether offline playback holds up.',
  },
  {
    key: 'transparency',
    index: '07',
    label: 'Transparency and support',
    weight: 10,
    measures:
      'Clarity of the terms, honesty of renewal notices, support responsiveness, and what you keep after you leave.',
  },
] as const;

export type RubricEntry = (typeof RUBRIC)[number];
export type RubricKey = RubricEntry['key'];
export type Scores = Record<RubricKey, number>;

export const RUBRIC_KEYS = RUBRIC.map((r) => r.key) as readonly RubricKey[];

const TOTAL_WEIGHT = RUBRIC.reduce((sum, r) => sum + r.weight, 0);

if (TOTAL_WEIGHT !== 100) {
  throw new Error(`Rubric weights must sum to 100, got ${TOTAL_WEIGHT}.`);
}

/**
 * Weighted mean of the seven category scores, on the same 0 to 10 scale as
 * its inputs. Rounded to one decimal place.
 */
export function computeScore(scores: Scores): number {
  const weighted = RUBRIC.reduce((sum, r) => sum + scores[r.key] * r.weight, 0);
  return Math.round((weighted / TOTAL_WEIGHT) * 10) / 10;
}

/** Formats a score for display. Always one decimal, never a bare integer. */
export function formatScore(value: number): string {
  return value.toFixed(1);
}

export function rubricEntry(key: RubricKey): RubricEntry {
  const found = RUBRIC.find((r) => r.key === key);
  if (!found) throw new Error(`Unknown rubric key: ${key}`);
  return found;
}

/**
 * Which of two platforms wins a category. Returns null on a tie so the UI can
 * render an honest draw rather than inventing a winner.
 */
export function categoryWinner(a: number, b: number): 'a' | 'b' | null {
  if (Math.abs(a - b) < 0.05) return null;
  return a > b ? 'a' : 'b';
}
