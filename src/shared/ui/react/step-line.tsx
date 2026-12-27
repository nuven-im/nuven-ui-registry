import { TONES, type Tone } from '@/shared/lib/tones';
import { cn } from '@/shared/lib/utils';

/**
 * A stepped line over a striped fill, with the highest point marked and labelled; for a
 * value that moves period by period (retention, active users).
 */
export function StepLine({
  points,
  labels,
  tone = 'pink',
  format = (v) => String(v),
  className,
}: {
  points: number[];
  /** Axis labels spread evenly under the chart. */
  labels?: string[];
  tone?: Tone;
  format?: (v: number) => string;
  className?: string;
}) {
  const t = TONES[tone];
  const n = Math.max(1, points.length);
  const max = Math.max(1, ...points);
  const W = 100;
  const H = 100;
  const y = (v: number) => H - (v / max) * H * 0.8;
  const step = W / n;
  let d = '';
  points.forEach((v, i) => {
    d += `${i === 0 ? 'M' : 'L'}${i * step},${y(v)} L${(i + 1) * step},${y(v)} `;
  });
  const peak = points.indexOf(max);
  const px = ((peak + 0.5) / n) * 100;
  return (
    <div className={cn('flex flex-col gap-3', className)}>
      <div className="relative min-h-64 flex-1 pt-10">
        {peak >= 0 && points.length > 0 && (
          <span
            className="absolute top-0 -translate-x-1/2 rounded-full bg-card px-3 py-1 text-sm font-semibold tabular-nums shadow-sm ring-1 ring-border"
            style={{ left: `${px}%` }}
          >
            {format(max)}
          </span>
        )}
        <div className="absolute inset-x-0 top-10 bottom-0">
          <svg
            viewBox={`0 0 ${W} ${H}`}
            preserveAspectRatio="none"
            className="size-full overflow-visible"
            aria-hidden
          >
            <defs>
              <pattern
                id={`sl-${tone}`}
                width="1.6"
                height="4"
                patternUnits="userSpaceOnUse"
              >
                <rect
                  width="1.6"
                  height="4"
                  style={{ fill: 'hsl(var(--card))' }}
                />
                <rect width="0.6" height="4" fill={t.light} />
              </pattern>
            </defs>
            <path d={`${d} L${W},${H} L0,${H} Z`} fill={`url(#sl-${tone})`} />
            <path
              d={d}
              fill="none"
              stroke={t.solid}
              strokeWidth="2.5"
              vectorEffect="non-scaling-stroke"
              strokeLinejoin="round"
            />
          </svg>
          {peak >= 0 && points.length > 0 && (
            <span
              aria-hidden
              className="absolute size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full ring-2 ring-card"
              style={{ left: `${px}%`, top: `${y(max)}%`, background: t.solid }}
            />
          )}
        </div>
      </div>
      {labels && (
        <div className="flex justify-between text-sm text-muted-foreground">
          {labels.map((l) => (
            <span key={l}>{l}</span>
          ))}
        </div>
      )}
    </div>
  );
}
