/**
 * The four methodology diagrams from IMAGE_PROMPTS.md, drawn as vector rather
 * than generated. Circles, straight lines, and rectangles on a strict grid.
 * Exactly one element per diagram is filled lime. No shading, no depth.
 *
 * Each composition is balanced to fill the 96 unit square, so the four read as
 * a set at the same optical weight rather than one of them collapsing into a
 * thin band.
 */

type Props = { step: 1 | 2 | 3 | 4 | number; className?: string };

export function MethodDiagram({ step, className }: Props) {
  const common = {
    viewBox: '0 0 96 96',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2,
    'aria-hidden': true as const,
    focusable: 'false' as const,
    className,
  };

  if (step === 1) {
    // 001 Subscribe and pay. A chain of equal circles, one filled, wrapping to
    // two rows so the composition sits square rather than as a thin strip.
    const top = [16, 40, 64, 88];
    const bottom = [16, 40, 64];
    return (
      <svg {...common}>
        {top.slice(0, -1).map((x, i) => (
          <line key={`t${x}`} x1={x + 10} y1={32} x2={(top[i + 1] ?? 0) - 10} y2={32} />
        ))}
        {bottom.slice(0, -1).map((x, i) => (
          <line key={`b${x}`} x1={x + 10} y1={68} x2={(bottom[i + 1] ?? 0) - 10} y2={68} />
        ))}
        <path d="M88 42v16a4 4 0 0 1-4 4H74" />
        {top.map((x) => (
          <circle key={`ct${x}`} cx={x} cy={32} r={8} />
        ))}
        {bottom.map((x) => (
          <circle
            key={`cb${x}`}
            cx={x}
            cy={68}
            r={8}
            className={x === 40 ? 'fill-lime-400' : undefined}
          />
        ))}
      </svg>
    );
  }

  if (step === 2) {
    // 002 Listen and log. Three overlapping circles, the shared centre filled.
    return (
      <svg {...common}>
        <path
          d="M48 36.5a22 22 0 0 1 11 19 22 22 0 0 1-22 0 22 22 0 0 1 11-19z"
          className="fill-lime-400"
          stroke="none"
        />
        <circle cx="48" cy="32" r="24" />
        <circle cx="30" cy="62" r="24" />
        <circle cx="66" cy="62" r="24" />
      </svg>
    );
  }

  if (step === 3) {
    // 003 Read the terms. A stack of ruled sheets with one marked line.
    return (
      <svg {...common}>
        <path d="M20 20h56v56H20z" />
        <path d="M30 36h36M30 48h36M30 72h24" />
        <rect x="30" y="56" width="36" height="8" className="fill-lime-400" stroke="none" />
        <path d="M20 12h56M20 84h56" strokeOpacity="0.35" />
      </svg>
    );
  }

  // 004 Score and publish. Six nodes, seven edges, largest node filled.
  return (
    <svg {...common}>
      <path d="M18 30 38 20M18 30 32 56M38 20 58 34M32 56 58 34M32 56 46 76M58 34 78 22M58 34 74 60" />
      <circle cx="18" cy="30" r="5" />
      <circle cx="38" cy="20" r="5" />
      <circle cx="32" cy="56" r="5" />
      <circle cx="46" cy="76" r="5" />
      <circle cx="78" cy="22" r="8" />
      <circle cx="74" cy="60" r="12" className="fill-lime-400" />
    </svg>
  );
}
