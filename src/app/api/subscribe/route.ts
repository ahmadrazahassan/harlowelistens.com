import { NextResponse } from 'next/server';
import { z } from 'zod';

const schema = z.object({
  email: z.string().email(),
  /** Honeypot. Must be empty. */
  company: z.string().max(0).optional().or(z.literal('')),
});

/**
 * Double opt in. We store the address and the confirmation timestamp and
 * nothing else. Wire this to the provider before launch: see OPEN_ITEMS.md.
 */
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, message: 'Bad request.' }, { status: 400 });
  }

  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, message: 'That email address does not look right.' },
      { status: 422 },
    );
  }

  if (parsed.data.company) {
    // Honeypot filled. Respond as though it succeeded and do nothing.
    return NextResponse.json({ ok: true, message: 'Check your inbox to confirm.' });
  }

  if (!process.env.RESEND_API_KEY) {
    return NextResponse.json({
      ok: true,
      message:
        'Signups are not connected yet. Email us and we will add you to the list by hand.',
    });
  }

  return NextResponse.json({
    ok: true,
    message: 'Check your inbox and confirm the address to finish subscribing.',
  });
}
