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
    <div className={cn('flex justify-center pt-12', className)}>
      <style>
        {
          '@keyframes nv-dot-pop{from{transform:scale(0)}to{transform:scale(1)}}'
        }
      </style>
      <div
        className="flex items-end gap-3"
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
              className="relative grid shrink-0 grid-cols-2 gap-1"
              title={`${item.label}: ${item.value}`}
            >
              {i === peak && (
                // The pill sits right above the peak column.
                <span className="absolute bottom-full left-1/2 mb-3 -translate-x-1/2 rounded-full bg-card px-3 py-1 text-sm whitespace-nowrap text-muted-foreground shadow-sm ring-1 ring-border">
                  {peakLabel}:{' '}
                  <b className="font-semibold text-foreground">{item.label}</b>
                </span>
              )}
              {Array.from({ length: h * 2 }, (_, k) => (
                <span
                  key={k}
                  className="size-2.5 rounded-full transition-transform duration-200 hover:scale-125 sm:size-3"
                  style={{
                    background: color,
                    // Rows pop in from the bottom up, column by column.
                    animation: `nv-dot-pop 360ms cubic-bezier(.2,.9,.3,1.3) ${
                      i * 60 + (h - 1 - Math.floor(k / 2)) * 70
                    }ms both`,
                  }}
                />
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
}
