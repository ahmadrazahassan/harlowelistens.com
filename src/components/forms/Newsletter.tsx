'use client';

import { useState } from 'react';
import { Button, Input } from '@/components/primitives';

type State = 'idle' | 'sending' | 'done' | 'error';

export function Newsletter() {
  const [state, setState] = useState<State>('idle');
  const [message, setMessage] = useState('');

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    setState('sending');

    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          email: String(data.get('email') ?? ''),
          company: String(data.get('company') ?? ''),
        }),
      });
      const json: { ok?: boolean; message?: string } = await res.json();
      if (!res.ok || !json.ok) {
        setState('error');
        setMessage(json.message ?? 'That did not go through. Try again in a moment.');
        return;
      }
      setState('done');
      setMessage(json.message ?? 'Check your inbox and confirm the address.');
      form.reset();
    } catch {
      setState('error');
      setMessage('That did not go through. Try again in a moment.');
    }
  }

  return (
    <div>
      <form onSubmit={onSubmit} className="flex flex-col gap-3 sm:flex-row">
        <label htmlFor="newsletter-email" className="sr-only">
          Email address
        </label>
        <Input
          id="newsletter-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="you@example.com"
          aria-describedby="newsletter-terms"
          className="sm:flex-1"
        />
        {/* Honeypot. Real people never fill this in. */}
        <div aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
          <label htmlFor="newsletter-company">Company</label>
          <input id="newsletter-company" name="company" type="text" tabIndex={-1} autoComplete="off" />
        </div>
        <Button type="submit" disabled={state === 'sending'}>
          {state === 'sending' ? 'Sending' : 'Subscribe'}
        </Button>
      </form>

      <p
        role="status"
        aria-live="polite"
        className="mt-3 min-h-5 text-caption text-ink-700"
      >
        {state === 'done' || state === 'error' ? message : ''}
      </p>

      <p id="newsletter-terms" className="text-caption text-ink-500">
        One email a month. Unsubscribe in one click. We never sell your address.
      </p>
    </div>
  );
}
