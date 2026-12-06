import type { ReactNode } from 'react';
import { Breadcrumbs } from './Breadcrumbs';
import { Container, Eyebrow } from '@/components/primitives';
import { formatDate } from '@/lib/utils';

/**
 * Shared shell for the publication and legal pages. Prose is capped at the
 * measure, the effective date is always visible, and nothing else decorates it.
 */
export function PolicyPage({
  eyebrow,
  title,
  lead,
  effective,
  children,
}: {
  eyebrow: string;
  title: string;
  lead: string;
  effective: string;
  children: ReactNode;
}) {
  return (
    <Container className="pt-10 pb-24">
      <Breadcrumbs trail={[{ label: title, href: '#' }]} />
      <header className="max-w-3xl">
        <Eyebrow className="mb-4">{eyebrow}</Eyebrow>
        <h1 className="text-h1">{title}</h1>
        <p className="mt-5 text-lead text-ink-600">{lead}</p>
        <p className="mt-6 text-caption text-ink-500">
          Effective <time dateTime={effective}>{formatDate(effective)}</time>. This page is
          reviewed whenever the practice it describes changes.
        </p>
      </header>
      <div className="prose mt-14">{children}</div>
    </Container>
  );
}
