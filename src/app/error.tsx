'use client';

import Link from 'next/link';
import { Button, Container, Eyebrow } from '@/components/primitives';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <Container className="py-28">
      <div className="max-w-2xl">
        <Eyebrow className="mb-5">Error</Eyebrow>
        <h1 className="font-display text-display-2 font-medium">Something broke on our side.</h1>
        <p className="mt-6 text-lead text-ink-600">
          This is our fault rather than yours. Reloading usually fixes it. If it does not,
          tell us what you were doing and we will look at it.
        </p>
        {error.digest ? (
          <p className="mt-6 text-caption text-ink-500">
            Reference <span className="tabular">{error.digest}</span>. Quoting this helps us
            find it.
          </p>
        ) : null}
        <div className="mt-9 flex flex-wrap gap-3">
          <Button type="button" size="lg" onClick={reset}>
            Try again
          </Button>
          <Link
            href="/contact"
            className="inline-flex h-13 items-center rounded-md border border-ink-900 px-6 text-body font-medium text-ink-900 transition-colors hover:bg-ink-900 hover:text-surface"
          >
            Report it
          </Link>
        </div>
      </div>
    </Container>
  );
}
