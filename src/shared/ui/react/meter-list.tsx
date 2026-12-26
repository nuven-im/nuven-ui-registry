import { hatch, type Tone } from '@/shared/lib/tones';
import { cn } from '@/shared/lib/utils';

export type Meter = {
  label: string;
  /** Shown on the right, already formatted. */
  value: string;
  /** Bar length, 0–1. */
  share: number;
  tone?: Tone;
};

/** Labelled hatched bars, one per row: how a total splits up. */
export function MeterList({
  items,
  className,
}: {
  items: Meter[];
  className?: string;
}) {
  return (
    <ul className={cn('flex flex-col gap-6', className)}>
      {items.map((m) => (
        <li key={m.label} className="flex flex-col gap-3">
          <div className="flex items-baseline justify-between gap-3">
            <span className="text-muted-foreground">{m.label}</span>
            <span className="font-semibold tabular-nums">{m.value}</span>
          </div>
          <div className="h-4 overflow-hidden rounded-full bg-muted">
            <div
              className="h-full rounded-full"
              style={{
                width: `${Math.max(2, Math.min(1, m.share) * 100)}%`,
                background: hatch(m.tone ?? 'blue'),
              }}
            />
          </div>
        </li>
      ))}
    </ul>
  );
}
