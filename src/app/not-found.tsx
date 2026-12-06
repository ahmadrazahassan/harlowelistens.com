import Link from 'next/link';
import { Container, Eyebrow } from '@/components/primitives';
import { MethodDiagram } from '@/components/method/MethodDiagram';
import { ArrowUpRight } from '@/components/icons';

const DESTINATIONS = [
  { label: 'The 2026 rankings', href: '/reviews', note: 'Every service, scored and ordered' },
  { label: 'Head to head comparisons', href: '/compare', note: 'Two services, one table' },
  { label: 'How we review', href: '/how-we-review', note: 'The rubric, in full' },
] as const;

export default function NotFound() {
  return (
    <Container className="py-28">
      <div className="grid gap-16 lg:grid-cols-[1fr_1.4fr] lg:gap-24">
        <div>
          <Eyebrow className="mb-5">404</Eyebrow>
          <h1 className="font-display text-display-1 font-medium leading-none">404</h1>
          <p className="mt-8 max-w-sm text-lead text-ink-600">
            This page does not exist. It may have been renamed when we reorganised the
            reviews, in which case one of these is what you wanted.
          </p>
          <MethodDiagram step={4} className="mt-12 h-24 w-24 text-ink-300" />
        </div>

        <nav aria-label="Suggested pages" className="border-t border-line">
          {DESTINATIONS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group flex items-center justify-between gap-6 border-b border-line py-7"
            >
              <div>
                <p className="text-h3 text-ink-900">{item.label}</p>
                <p className="mt-1.5 text-body-s text-ink-500">{item.note}</p>
              </div>
              <ArrowUpRight
                size={22}
                className="shrink-0 text-ink-400 transition-transform duration-[140ms] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink-900"
              />
            </Link>
          ))}
        </nav>
      </div>
    </Container>
  );
}
