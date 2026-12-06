import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { PLATFORM_MARKS } from '@/config/platform-marks';
import { LogoTile, PlatformMark } from '@/components/platform/PlatformMark';
import { Container, Eyebrow } from '@/components/primitives';

/**
 * Mark QA sheet. Development only, returns 404 in production, excluded from
 * the sitemap and disallowed in robots.
 *
 * Every mark is checked here in the three colours it actually ships in, at the
 * sizes it actually ships at, against both grounds. A logo strip is the one
 * place where a single badly balanced asset is obvious, and it is much faster
 * to catch it on one page than across six templates.
 */
export const metadata: Metadata = { robots: { index: false, follow: false } };

const marks = Object.values(PLATFORM_MARKS);

export default function MarksPage() {
  if (process.env.NODE_ENV === 'production') notFound();

  return (
    <Container className="py-16">
      <h1 className="text-h1">Platform marks</h1>
      <p className="mt-4 max-w-2xl text-body-s text-ink-500">
        {marks.length} official merchant assets. The site shows them in full colour; the
        single colour masks below remain for surfaces that need them. Development only.
      </p>

      <section className="mt-14">
        <Eyebrow className="mb-6">Full colour tiles, as on the rankings</Eyebrow>
        <p className="mb-5 max-w-2xl text-caption text-ink-500">
          Tune optical balance in src/config/platform-logos.ts until the row reads evenly
          at every size.
        </p>
        {[
          'h-36 w-64 rounded-lg border border-line',
          'h-20 w-44 rounded-md border border-line',
          'h-14 w-32 rounded-md border border-line',
        ].map((size) => (
          <ul key={size} className="mb-4 flex flex-wrap gap-4">
            {marks.map((m) => (
              <li key={m.slug}>
                <LogoTile slug={m.slug} name={m.name} decorative fill={0.5} className={size} />
              </li>
            ))}
          </ul>
        ))}
      </section>

      <section className="mt-14">
        <Eyebrow className="mb-6">Coverage strip, ink-400 at 22px</Eyebrow>
        <div className="border-y border-line py-10">
          <ul className="flex flex-wrap items-center justify-center gap-x-14 gap-y-8">
            {marks.map((m) => (
              <li key={m.slug} className="text-ink-400 transition-colors hover:text-ink-900">
                <PlatformMark slug={m.slug} name={m.name} height={22} decorative mono />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mt-14">
        <Eyebrow className="mb-6">Table and card, ink-900 at 17px</Eyebrow>
        <ul className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {marks.map((m) => (
            <li key={m.slug} className="bg-surface-elevated p-6">
              <PlatformMark slug={m.slug} name={m.name} height={17} decorative mono className="text-ink-900" />
              <p className="mt-3 text-caption text-ink-500">{m.name}</p>
              <p className="tabular mt-1 text-caption text-ink-400">
                {m.ratio}:1 · scale {m.scale}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-14">
        <Eyebrow className="mb-6">Inverse band, surface at 22px</Eyebrow>
        <div className="rounded-2xl bg-surface-inverse px-8 py-12">
          <ul className="flex flex-wrap items-center justify-center gap-x-14 gap-y-8 text-surface">
            {marks.map((m) => (
              <li key={m.slug}>
                <PlatformMark slug={m.slug} name={m.name} height={22} decorative mono />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mt-14">
        <Eyebrow className="mb-6">Background check, on lime</Eyebrow>
        <p className="mb-5 max-w-2xl text-caption text-ink-500">
          If any mark still carried a container, it would show as a rectangle against this
          fill. Every one should read as a silhouette with the lime visible through it.
        </p>
        <div className="rounded-2xl bg-lime-400 px-8 py-12">
          <ul className="flex flex-wrap items-center justify-center gap-x-14 gap-y-8 text-ink-900">
            {marks.map((m) => (
              <li key={m.slug}>
                <PlatformMark slug={m.slug} name={m.name} height={22} decorative mono />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mt-14 border-t border-line pt-8">
        <Eyebrow className="mb-4">Sources</Eyebrow>
        <ul className="space-y-1.5">
          {marks.map((m) => (
            <li key={m.slug} className="text-caption text-ink-500">
              <span className="text-ink-700">{m.name}</span> {m.source}
            </li>
          ))}
        </ul>
      </section>
    </Container>
  );
}
