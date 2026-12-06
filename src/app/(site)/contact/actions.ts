'use server';

import { z } from 'zod';
import { brand, domain } from '@/config/brand';

export type ContactState = {
  status: 'idle' | 'success' | 'error';
  message: string;
  fieldErrors?: Partial<Record<'name' | 'email' | 'subject' | 'message', string>>;
};

const schema = z.object({
  name: z.string().min(2, 'Tell us who you are.').max(120),
  email: z.string().email('That email address does not look right.'),
  subject: z.enum(['Correction', 'Editorial', 'Press', 'Something else']),
  message: z.string().min(20, 'A little more detail helps us act on it.').max(5000),
  // Honeypot. Real people never fill this in.
  company: z.string().max(0).optional().or(z.literal('')),
  // Minimum time to submit, in milliseconds since the form rendered.
  elapsed: z.coerce.number().min(0),
});

const MIN_ELAPSED_MS = 2500;

export async function submitContact(
  _previous: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const parsed = schema.safeParse({
    name: formData.get('name'),
    email: formData.get('email'),
    subject: formData.get('subject'),
    message: formData.get('message'),
    company: formData.get('company') ?? '',
    elapsed: formData.get('elapsed') ?? 0,
  });

  if (!parsed.success) {
    const fieldErrors: ContactState['fieldErrors'] = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0];
      if (key === 'name' || key === 'email' || key === 'subject' || key === 'message') {
        fieldErrors[key] = issue.message;
      }
    }
    return {
      status: 'error',
      message: 'Some fields need attention before this can be sent.',
      fieldErrors,
    };
  }

  // Bot traps. Respond as though it worked and do nothing.
  if (parsed.data.company || parsed.data.elapsed < MIN_ELAPSED_MS) {
    return { status: 'success', message: `Thanks. We reply within ${brand.responseTime}.` };
  }

  if (!process.env.RESEND_API_KEY) {
    return {
      status: 'success',
      message: `Delivery is not connected on this deployment yet. Email us directly at ${brand.email.editorial} and we will pick it up.`,
    };
  }

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL ?? `website@${domain}`,
        to: process.env.CONTACT_TO_EMAIL ?? brand.email.editorial,
        reply_to: parsed.data.email,
        subject: `[${parsed.data.subject}] ${parsed.data.name}`,
        text: `From: ${parsed.data.name} <${parsed.data.email}>\nSubject: ${parsed.data.subject}\n\n${parsed.data.message}`,
      }),
    });

    if (!response.ok) throw new Error(`Delivery failed with status ${response.status}`);

    return {
      status: 'success',
      message: `Thanks. We read everything and reply within ${brand.responseTime}.`,
    };
  } catch {
    return {
      status: 'error',
      message: `That did not send. Email us directly at ${brand.email.editorial} and we will pick it up.`,
    };
  }
}
