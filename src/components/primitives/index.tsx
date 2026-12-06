import Link from 'next/link';
import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ElementType,
  HTMLAttributes,
  ReactNode,
} from 'react';
import { cn } from '@/lib/utils';
import { ArrowUpRight } from '@/components/icons';

/* ---------------------------------------------------------------- Button */

type Variant = 'primary' | 'secondary' | 'tertiary' | 'inverse';
type Size = 'sm' | 'md' | 'lg';

const base =
  'inline-flex items-center justify-center gap-2 font-medium whitespace-nowrap transition-colors duration-[140ms] ease-[var(--ease-harlowe)] disabled:opacity-50 disabled:pointer-events-none';

/** Radius never exceeds --radius-md on an interactive element. No pills. */
const variants: Record<Variant, string> = {
  primary:
    'rounded-md bg-lime-400 text-ink-900 hover:bg-lime-300 active:bg-lime-500 border border-transparent',
  secondary:
    'rounded-md border border-ink-900 text-ink-900 bg-transparent hover:bg-ink-900 hover:text-surface',
  tertiary:
    'text-ink-900 underline decoration-ink-300 decoration-1 underline-offset-4 hover:decoration-ink-900 hover:underline-offset-2 px-0',
  inverse:
    'rounded-md border border-surface/40 text-surface bg-transparent hover:bg-surface hover:text-ink-900',
};

const sizes: Record<Size, string> = {
  sm: 'h-9 px-3.5 text-caption',
  md: 'h-11 px-5 text-body-s',
  lg: 'h-13 px-6 text-body',
};

type ButtonBase = { variant?: Variant; size?: Size; className?: string; children: ReactNode };

export function Button({
  variant = 'primary',
  size = 'md',
  className,
  children,
  ...props
}: ButtonBase & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={cn(base, variants[variant], variant !== 'tertiary' && sizes[size], className)}
      {...props}
    >
      {children}
    </button>
  );
}

export function ButtonLink({
  variant = 'primary',
  size = 'md',
  className,
  href,
  children,
  ...props
}: ButtonBase & { href: string } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'>) {
  const classes = cn(
    base,
    variants[variant],
    variant !== 'tertiary' && sizes[size],
    className,
  );
  const external = href.startsWith('http');
  if (external) {
    return (
      <a className={classes} href={href} {...props}>
        {children}
      </a>
    );
  }
  return (
    <Link className={classes} href={href} {...props}>
      {children}
    </Link>
  );
}

/** Text link with a trailing corner arrow. The site's default read more. */
export function ArrowLink({
  href,
  children,
  className,
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        'group inline-flex items-center gap-1.5 text-body-s font-medium text-ink-900',
        'underline decoration-ink-300 decoration-1 underline-offset-4',
        'transition-colors duration-[140ms] hover:decoration-ink-900',
        className,
      )}
    >
      {children}
      <ArrowUpRight
        size={15}
        className="transition-transform duration-[140ms] ease-[var(--ease-harlowe)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
      />
    </Link>
  );
}

/* ------------------------------------------------------------- Container */

export function Container({
  children,
  className,
  wide = false,
  as: As = 'div',
}: {
  children: ReactNode;
  className?: string;
  wide?: boolean;
  as?: ElementType;
}) {
  return (
    <As className={cn(wide ? 'container-wide' : 'container-page', className)}>{children}</As>
  );
}

export function Section({
  children,
  className,
  bordered = false,
  as: As = 'section',
  ...rest
}: {
  children: ReactNode;
  className?: string;
  bordered?: boolean;
  as?: ElementType;
} & HTMLAttributes<HTMLElement>) {
  return (
    <As
      className={cn('section-y', bordered && 'border-t border-line', className)}
      {...rest}
    >
      {children}
    </As>
  );
}

/** The large soft cornered surface that carries a statement. */
export function Panel({
  children,
  className,
  tone = 'raised',
}: {
  children: ReactNode;
  className?: string;
  tone?: 'raised' | 'elevated' | 'inverse' | 'sunken';
}) {
  const tones = {
    raised: 'bg-surface-raised',
    elevated: 'bg-surface-elevated border border-line',
    inverse: 'bg-surface-inverse text-surface',
    sunken: 'bg-surface-sunken',
  } as const;
  return <div className={cn('rounded-2xl', tones[tone], className)}>{children}</div>;
}

/* ------------------------------------------------------------- Typography */

export function Eyebrow({
  children,
  className,
  as: As = 'p',
}: {
  children: ReactNode;
  className?: string;
  as?: ElementType;
}) {
  return (
    <As
      className={cn(
        'text-eyebrow font-medium uppercase tracking-[0.14em] text-ink-500',
        className,
      )}
    >
      {children}
    </As>
  );
}

export function Rule({ className, strong = false }: { className?: string; strong?: boolean }) {
  return (
    <hr
      className={cn('border-0 border-t', strong ? 'border-line-strong' : 'border-line', className)}
    />
  );
}

/** Section title left, one optional action right. Reference 6. */
export function SectionHeader({
  eyebrow,
  title,
  action,
  className,
  id,
}: {
  eyebrow?: string;
  title: string;
  action?: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <div className={cn('mb-10 flex flex-wrap items-end justify-between gap-6', className)}>
      <div className="max-w-2xl">
        {eyebrow ? <Eyebrow className="mb-3">{eyebrow}</Eyebrow> : null}
        <h2 id={id} className="text-h2">
          {title}
        </h2>
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}

/* ------------------------------------------------------------------ Tags */

export function Tag({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-xs border border-line bg-surface-elevated px-2 py-1',
        'text-eyebrow font-medium uppercase tracking-[0.14em] text-ink-500',
        className,
      )}
    >
      {children}
    </span>
  );
}

export function Badge({
  children,
  className,
  tone = 'neutral',
}: {
  children: ReactNode;
  className?: string;
  tone?: 'neutral' | 'accent';
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-sm px-2 py-1 text-eyebrow font-medium uppercase tracking-[0.14em]',
        tone === 'accent' ? 'bg-lime-400 text-ink-900' : 'bg-surface-sunken text-ink-700',
        className,
      )}
    >
      {children}
    </span>
  );
}

/* ----------------------------------------------------------------- Input */

export function Input({
  className,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        'h-11 w-full rounded-md border border-line-strong bg-surface-elevated px-3.5 text-body-s',
        'text-ink-900 placeholder:text-ink-400',
        'focus:border-ink-900 focus:outline-none focus-visible:outline-2 focus-visible:outline-ink-900 focus-visible:outline-offset-2',
        className,
      )}
      {...props}
    />
  );
}

export function Textarea({
  className,
  ...props
}: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      className={cn(
        'w-full rounded-md border border-line-strong bg-surface-elevated px-3.5 py-3 text-body-s',
        'text-ink-900 placeholder:text-ink-400',
        'focus:border-ink-900 focus:outline-none focus-visible:outline-2 focus-visible:outline-ink-900 focus-visible:outline-offset-2',
        className,
      )}
      {...props}
    />
  );
}

export function Select({
  className,
  children,
  ...props
}: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      className={cn(
        'h-11 w-full rounded-md border border-line-strong bg-surface-elevated px-3 text-body-s',
        'text-ink-900',
        'focus:border-ink-900 focus:outline-none focus-visible:outline-2 focus-visible:outline-ink-900 focus-visible:outline-offset-2',
        className,
      )}
      {...props}
    >
      {children}
    </select>
  );
}
