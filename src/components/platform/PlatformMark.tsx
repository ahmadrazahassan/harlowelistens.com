import Image from 'next/image';
import { platformMark } from '@/config/platform-marks';
import { GROUND_CLASS, platformLogo } from '@/config/platform-logos';
import { pressKitFor } from '@/config/press-images';
import { cn } from '@/lib/utils';

/**
 * A merchant logo in that merchant's own colours.
 *
 * Five of the seven logos read on a light ground and render as they are.
 * Audiobooks.com and Libby publish theirs only in white, so those two always
 * travel with the ground the merchant uses for them itself. A white logo is
 * never placed straight on the page, where it would disappear.
 *
 * `mono` keeps the original single colour treatment: a CSS mask filled with
 * currentColor, for the rare surface where full colour would fight the
 * design (the inverse band, the development sheet).
 *
 * Falls back to the platform name in the display face when no asset exists,
 * so a missing file degrades to something readable rather than to a gap.
 */
export function PlatformMark({
  slug,
  name,
  height = 20,
  className,
  decorative = false,
  mono = false,
}: {
  slug: string;
  /** Used for the accessible name and for the text fallback. */
  name: string;
  /** Rendered height in pixels before optical scaling. */
  height?: number;
  className?: string;
  /** True when an adjacent heading already names the platform. */
  decorative?: boolean;
  /** Single colour mask that inherits currentColor. */
  mono?: boolean;
}) {
  const a11y = decorative
    ? { 'aria-hidden': true as const }
    : { role: 'img' as const, 'aria-label': `${name} logo` };

  if (mono) {
    const mark = platformMark(slug);
    if (!mark) return <TextFallback name={name} height={height} className={className} />;
    const h = height * mark.scale;
    return (
      <span
        {...a11y}
        className={cn('inline-block shrink-0 bg-current align-middle', className)}
        style={{
          height: `${h}px`,
          width: `${h * mark.ratio}px`,
          maskImage: `url(${mark.asset})`,
          WebkitMaskImage: `url(${mark.asset})`,
          maskRepeat: 'no-repeat',
          WebkitMaskRepeat: 'no-repeat',
          maskPosition: 'center',
          WebkitMaskPosition: 'center',
          maskSize: 'contain',
          WebkitMaskSize: 'contain',
        }}
      />
    );
  }

  const logo = platformLogo(slug);
  if (!logo) return <TextFallback name={name} height={height} className={className} />;

  const h = Math.round(height * logo.optical);
  const w = Math.round((h * logo.width) / logo.height);
  const img = (
    <Image
      src={logo.src}
      alt=""
      width={w}
      height={h}
      unoptimized
      className="block max-w-full object-contain"
      style={{ height: h, width: 'auto' }}
    />
  );

  if (logo.ground === 'light') {
    return (
      <span {...a11y} className={cn('inline-block shrink-0 align-middle', className)}>
        {img}
      </span>
    );
  }

  // White logos carry their own ground, padded in proportion to their size.
  return (
    <span
      {...a11y}
      className={cn(
        'inline-block shrink-0 rounded-sm align-middle',
        GROUND_CLASS[logo.ground],
        className,
      )}
      style={{ padding: `${Math.round(h * 0.32)}px ${Math.round(h * 0.45)}px` }}
    >
      {img}
    </span>
  );
}

/**
 * A logo centred in a fixed tile, on the merchant's own ground.
 *
 * The caller sets the tile size. The logo fills a share of it, limited by
 * whichever of width or height runs out first, so a compact mark and a long
 * wordmark end up with a similar visual weight side by side.
 */
export function LogoTile({
  slug,
  name,
  className,
  decorative = false,
  fill = 0.56,
  inset = 0.78,
}: {
  slug: string;
  name: string;
  /** Size, radius and border. */
  className?: string;
  decorative?: boolean;
  /** Share of the tile height the logo may use, before optical balance. */
  fill?: number;
  /** Share of the tile width the logo may use. */
  inset?: number;
}) {
  const logo = platformLogo(slug);
  const a11y = decorative
    ? { 'aria-hidden': true as const }
    : { role: 'img' as const, 'aria-label': `${name} logo` };

  return (
    <span
      {...a11y}
      className={cn(
        'relative flex items-center justify-center overflow-hidden',
        logo ? GROUND_CLASS[logo.ground] : 'bg-surface-elevated',
        className,
      )}
    >
      {logo ? (
        <span
          className="relative block"
          style={{ height: `${fill * logo.optical * 100}%`, width: `${inset * 100}%` }}
        >
          <Image
            src={logo.src}
            alt=""
            fill
            unoptimized
            sizes="320px"
            className="object-contain"
          />
        </span>
      ) : (
        <span className="font-display text-h3 font-medium text-ink-900">{name}</span>
      )}
    </span>
  );
}

/**
 * The banner at the top of a review: the logo at full size on the merchant's
 * own ground, with that merchant's press kit art beside it where one exists.
 * Platforms without press images get the logo alone, larger than anywhere
 * else on the site, rather than borrowed or invented imagery.
 */
export function PlatformBanner({
  slug,
  name,
  className,
}: {
  slug: string;
  name: string;
  className?: string;
}) {
  const logo = platformLogo(slug);
  const kit = pressKitFor(slug);
  const ground = logo ? GROUND_CLASS[logo.ground] : 'bg-surface-elevated';
  const images = kit?.images ?? [];

  return (
    <figure
      className={cn(
        'overflow-hidden rounded-xl border',
        logo?.ground === 'light' ? 'border-line' : 'border-transparent',
        className,
      )}
    >
      <div
        className={cn(
          'grid',
          ground,
          images.length > 1 && 'md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.6fr)]',
          images.length === 1 && 'grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]',
        )}
      >
        <LogoTile
          slug={slug}
          name={name}
          fill={images.length ? 0.4 : 0.42}
          inset={images.length ? 0.8 : 0.5}
          className={cn(
            'w-full bg-transparent',
            images.length ? 'h-36 md:h-64' : 'h-40 md:h-56',
          )}
        />
        {images.length > 1 ? (
          <div className="grid grid-cols-3">
            {images.map((image) => (
              <div key={image.src} className="relative aspect-square md:aspect-auto md:h-64">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(min-width: 768px) 280px, 33vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        ) : null}
        {images.length === 1 && images[0] ? (
          <div className="relative h-36 md:h-64">
            <Image
              src={images[0].src}
              alt={images[0].alt}
              fill
              sizes="(min-width: 768px) 320px, 40vw"
              className="object-contain p-5 md:p-8"
            />
          </div>
        ) : null}
      </div>
      {kit ? (
        <figcaption className="border-t border-line bg-surface-elevated px-4 py-2 text-caption text-ink-500">
          {kit.credit}.{' '}
          <a
            href={kit.source}
            rel="nofollow noopener noreferrer"
            target="_blank"
            className="underline decoration-ink-300 underline-offset-2 hover:decoration-ink-900"
          >
            Source
            <span className="sr-only">, opens in a new tab</span>
          </a>
        </figcaption>
      ) : null}
    </figure>
  );
}

function TextFallback({
  name,
  height,
  className,
}: {
  name: string;
  height: number;
  className?: string;
}) {
  return (
    <span
      className={cn('font-display font-medium leading-none', className)}
      style={{ fontSize: height * 0.9 }}
    >
      {name}
    </span>
  );
}
