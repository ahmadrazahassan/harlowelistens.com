import { NextResponse } from 'next/server';
import { AFFILIATES, destinationFor } from '@/config/affiliates';
import { site } from '@/config/site';

export function generateStaticParams() {
  return Object.keys(AFFILIATES).map((slug) => ({ slug }));
}

/**
 * Outbound redirect for every partner link.
 *
 * 302 rather than 301, because the destination changes when a program is
 * approved. X-Robots-Tag keeps the hop out of the index. No cookie is set and
 * nothing about the visitor is recorded here.
 *
 * The merchant sees our origin as the referrer and nothing more: enough for a
 * network to confirm the click came from the approved site, without leaking
 * which page it came from.
 */
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const destination = destinationFor(slug);

  if (!destination) {
    return NextResponse.redirect(`${site.url}/reviews`, { status: 302 });
  }

  return NextResponse.redirect(destination, {
    status: 302,
    headers: {
      'X-Robots-Tag': 'noindex, nofollow',
      'Cache-Control': 'no-store',
      'Referrer-Policy': 'origin',
    },
  });
}
