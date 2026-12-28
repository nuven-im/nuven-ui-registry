import { formatNumber, shortDay } from '@/shared/lib/format';
import { TONES, type Tone } from '@/shared/lib/tones';
import { cn } from '@/shared/lib/utils';
import { Card } from '@/shared/ui/primitives/card';

const ROWS = 8;

/**
 * Daily totals as a widget card: the total on top and a dot grid under it, one column per
 * day, taller for busier days; the busiest day is the deepest tone.
 */
export function DailyBars({
  title,
  description,
  unit,
  points,
  summary = 'sum',
  tone = 'blue',
  className,
}: {
  className?: string;
  title: string;
  description?: string;
  /**
   * 'sum' for daily counts, 'last' for a running total (summing it would be meaningless),
   * 'none' when neither adds up (e.g. daily unique visitors).
   */
  summary?: 'sum' | 'last' | 'none';
  /** e.g. "yeni hesap" — shown in each column's tooltip. */
  unit: string;
  points: { day: string; value: number }[];
  tone?: Tone;
}) {
  const total =
    summary === 'last'
      ? (points.at(-1)?.value ?? 0)
      : points.reduce((s, p) => s + p.value, 0);
  const max = Math.max(1, ...points.map((p) => p.value));
  const peak = points.findIndex((p) => p.value === max && max > 0);
  const t = TONES[tone];
  // Five evenly spaced day labels under the grid.
  const marks = new Set(
    [0, 0.25, 0.5, 0.75, 1].map((f) => Math.round(f * (points.length - 1))),
  );

  return (
    <Card className={cn('gap-5 rounded-[2rem] p-6 shadow-sm', className)}>
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 flex-col gap-1">
          <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
          {description && (
            <p className="text-sm text-muted-foreground">{description}</p>
          )}
        </div>
        {summary !== 'none' && (
          <div className="flex shrink-0 flex-col items-end">
            <span className="text-sm text-muted-foreground">
              {summary === 'last' ? 'Şu an' : 'Toplam'}
            </span>
            <span className="text-4xl font-medium tracking-tight tabular-nums">
              {formatNumber(total)}
            </span>
          </div>
        )}
      </div>
      {peak >= 0 && (
        <p className="text-sm text-muted-foreground">
          En yoğun gün:{' '}
          <b className="font-semibold text-foreground">
            {shortDay(points[peak].day)} · {formatNumber(max)} {unit}
          </b>
        </p>
      )}
      <div
        role="img"
        aria-label={`${title}: ${points
          .map((p) => `${shortDay(p.day)} ${p.value}`)
          .join(', ')}`}
        className="flex flex-col gap-3 pb-4"
      >
        <div className="flex items-end gap-[3px] sm:gap-1">
          {points.map((p, i) => {
            const h = p.value
              ? Math.max(1, Math.round((p.value / max) * ROWS))
              : 0;
            const color =
              i === peak
                ? t.deep
                : Math.abs(i - peak) === 1
                  ? t.solid
                  : t.light;
            return (
              <div
                key={p.day}
                className="flex min-w-0 flex-1 flex-col-reverse gap-[3px] sm:gap-1"
                title={`${shortDay(p.day)}: ${formatNumber(p.value)} ${unit}`}
              >
                {Array.from({ length: ROWS }, (_, k) => (
                  <span
                    key={k}
                    className={cn(
                      'aspect-square w-full rounded-full',
                      k >= h && 'bg-muted',
                    )}
                    style={k < h ? { background: color } : undefined}
                  />
                ))}
              </div>
            );
          })}
        </div>
        <div className="flex gap-[3px] text-xs text-muted-foreground sm:gap-1">
          {points.map((p, i) => (
            <span key={p.day} className="relative min-w-0 flex-1">
              {marks.has(i) && (
                <span
                  className={cn(
                    'absolute top-0 whitespace-nowrap',
                    i === 0
                      ? 'left-0'
                      : i === points.length - 1
                        ? 'right-0'
                        : 'left-1/2 -translate-x-1/2',
                  )}
                >
                  {shortDay(p.day)}
                </span>
              )}
            </span>
          ))}
        </div>
      </div>
    </Card>
  );
}
