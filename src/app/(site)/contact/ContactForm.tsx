'use client';

import { useActionState, useEffect, useRef, useState } from 'react';
import { submitContact, type ContactState } from './actions';
import { Button, Input, Select, Textarea } from '@/components/primitives';

const initial: ContactState = { status: 'idle', message: '' };

export function ContactForm() {
  const [state, action, pending] = useActionState(submitContact, initial);
  const [mountedAt] = useState(() => Date.now());
  const [elapsed, setElapsed] = useState(0);
  const statusRef = useRef<HTMLParagraphElement>(null);

  // Recomputed at submit time so the value is never stale.
  useEffect(() => {
    const id = window.setInterval(() => setElapsed(Date.now() - mountedAt), 500);
    return () => window.clearInterval(id);
  }, [mountedAt]);

  useEffect(() => {
    if (state.status !== 'idle') statusRef.current?.focus();
  }, [state]);

  const fieldError = (key: keyof NonNullable<ContactState['fieldErrors']>) =>
    state.fieldErrors?.[key];

  return (
    <form action={action} className="space-y-5" noValidate>
      <input type="hidden" name="elapsed" value={elapsed} />

      {/* Honeypot */}
      <div aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="contact-company">Company</label>
        <input id="contact-company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="contact-name" label="Your name" error={fieldError('name')}>
          <Input
            id="contact-name"
            name="name"
            required
            autoComplete="name"
            aria-invalid={Boolean(fieldError('name'))}
            aria-describedby={fieldError('name') ? 'contact-name-error' : undefined}
          />
        </Field>

        <Field id="contact-email" label="Email address" error={fieldError('email')}>
          <Input
            id="contact-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            aria-invalid={Boolean(fieldError('email'))}
            aria-describedby={fieldError('email') ? 'contact-email-error' : undefined}
          />
        </Field>
      </div>

      <Field id="contact-subject" label="What is this about" error={fieldError('subject')}>
        <Select id="contact-subject" name="subject" defaultValue="Editorial" required>
          <option>Correction</option>
          <option>Editorial</option>
          <option>Press</option>
          <option>Something else</option>
        </Select>
      </Field>

      <Field id="contact-message" label="Message" error={fieldError('message')}>
        <Textarea
          id="contact-message"
          name="message"
          rows={7}
          required
          aria-invalid={Boolean(fieldError('message'))}
          aria-describedby={fieldError('message') ? 'contact-message-error' : undefined}
          placeholder="If you are reporting an error, include the page and the figure you believe is wrong."
        />
      </Field>

      <div className="flex flex-wrap items-center gap-5">
        <Button type="submit" size="lg" disabled={pending}>
          {pending ? 'Sending' : 'Send message'}
        </Button>
        <p
          ref={statusRef}
          tabIndex={-1}
          role="status"
          aria-live="polite"
          className={
            'max-w-md text-caption ' +
            (state.status === 'error' ? 'text-ink-900' : 'text-ink-600')
          }
        >
          {state.message}
        </p>
      </div>
    </form>
  );
}

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-caption font-medium text-ink-700">
        {label}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="mt-2 text-caption text-ink-900">
          {error}
        </p>
      ) : null}
    </div>
  );
}
