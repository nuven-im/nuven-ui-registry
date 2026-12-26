import { TONES, type Tone } from '@/shared/lib/tones';
import { cn } from '@/shared/lib/utils';

/**
 * A dot matrix: one column of dots per item (two dots wide), taller for bigger values; the
 * peak column is the deepest tone and carries a small pill naming it.
 */
export function DotColumns({
  items,
  tone = 'green',
  peakLabel = 'Zirve',
  rows = 5,
  className,
}: {
  items: { label: string; value: number }[];
  tone?: Tone;
  /** Word before the peak's label in its pill. */
  peakLabel?: string;
  rows?: number;
  className?: string;
}) {
  const max = Math.max(1, ...items.map((i) => i.value));
  const peak = items.findIndex((i) => i.value === max && max > 0);
  const t = TONES[tone];
  return (
    <div className={cn('flex flex-col items-center gap-3', className)}>
      <span className="rounded-full bg-card px-3 py-1 text-sm text-muted-foreground shadow-sm ring-1 ring-border">
        {peakLabel}:{' '}
        <b className="font-semibold text-foreground">
          {peak >= 0 ? items[peak].label : '—'}
        </b>
      </span>
      <div
        className="flex items-end gap-2"
        role="img"
        aria-label={items.map((i) => `${i.label} ${i.value}`).join(', ')}
      >
        {items.map((item, i) => {
          const h = Math.max(1, Math.round((item.value / max) * rows));
          const color =
            i === peak ? t.deep : Math.abs(i - peak) === 1 ? t.solid : t.light;
          return (
            <div
              key={item.label}
              className="grid grid-cols-2 gap-1"
              title={`${item.label}: ${item.value}`}
            >
              {Array.from({ length: h * 2 }, (_, k) => (
                <span
                  key={k}
                  className="size-3 rounded-full"
                  style={{ background: color }}
                />
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
}
