import { ImageResponse } from 'next/og';
import type { ReactElement } from 'react';

/**
 * Open Graph cards are generated in code rather than by an image model, so the
 * title on the card always matches the title on the page. See IMAGE_PROMPTS.md
 * section 12 for the layout spec.
 */

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = 'image/png';

const SURFACE = '#F1F1F1';
const INK = '#14150F';
const INK_500 = '#64685C';
const LINE = '#DCDDD6';
const LINE_STRONG = '#C4C6BC';
const LIME = '#B0DF3B';

/**
 * Inter Tight, fetched at build time. If the network is unavailable the card
 * still renders in the runtime default face rather than failing the build.
 */
async function loadFont(): Promise<ArrayBuffer | null> {
  try {
    const css = await fetch(
      'https://fonts.googleapis.com/css2?family=Inter+Tight:wght@500&display=swap',
      { headers: { 'User-Agent': 'Mozilla/5.0' } },
    ).then((r) => r.text());
    const url = /src:\s*url\((https:[^)]+\.woff2?)\)/.exec(css)?.[1];
    if (!url) return null;
    return await fetch(url).then((r) => r.arrayBuffer());
  } catch {
    return null;
  }
}

function Mark() {
  return (
    <svg width="52" height="52" viewBox="0 0 96 96">
      <rect width="96" height="96" rx="4" fill={INK} />
      <path d="M20 20h14v56H20zM62 20h14v56H62zM34 44.48h28v22.4H34z" fill={SURFACE} />
    </svg>
  );
}

export async function renderOgCard({
  title,
  badge,
  pair,
}: {
  title: string;
  /** Review variant: a score on a lime square. */
  badge?: string;
  /** Comparison variant: two names either side of a rule. */
  pair?: [string, string];
}): Promise<ImageResponse> {
  const font = await loadFont();

  const element: ReactElement = (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        backgroundColor: SURFACE,
        padding: 48,
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <Mark />
          <span
            style={{
              fontSize: 30,
              fontWeight: 500,
              letterSpacing: '-0.005em',
              color: INK,
            }}
          >
            HARLOWE LISTENS
          </span>
        </div>
        <div style={{ height: 1, backgroundColor: LINE, marginTop: 28, display: 'flex' }} />
      </div>

      <div
        style={{
          display: 'flex',
          fontSize: 64,
          fontWeight: 500,
          lineHeight: 1.08,
          letterSpacing: '-0.03em',
          color: INK,
          maxWidth: badge || pair ? 820 : 1000,
        }}
      >
        {title.length > 110 ? `${title.slice(0, 107)}...` : title}
      </div>

      <div
        style={{
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
        }}
      >
        <span style={{ fontSize: 22, color: INK_500 }}>Independent audiobook reviews.</span>

        {badge ? (
          <div
            style={{
              width: 140,
              height: 140,
              backgroundColor: LIME,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <span style={{ fontSize: 60, fontWeight: 500, color: INK, lineHeight: 1 }}>
              {badge}
            </span>
            <span style={{ fontSize: 18, color: INK, marginTop: 6 }}>/ 10</span>
          </div>
        ) : null}

        {pair ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
            <span style={{ fontSize: 28, fontWeight: 500, color: INK }}>{pair[0]}</span>
            <div style={{ width: 1, height: 64, backgroundColor: LINE_STRONG, display: 'flex' }} />
            <span style={{ fontSize: 28, fontWeight: 500, color: INK }}>{pair[1]}</span>
          </div>
        ) : null}
      </div>
    </div>
  );

  return new ImageResponse(element, {
    ...OG_SIZE,
    ...(font
      ? { fonts: [{ name: 'Inter Tight', data: font, style: 'normal', weight: 500 }] }
      : {}),
  });
}
