import { cn } from '@/shared/lib/utils';

/** A change figure in a small pill: ▲ green when up, ▼ red when down, — when flat. */
export function DeltaPill({
  value,
  suffix = '%',
  className,
}: {
  /** The change, e.g. 15 for +15%. */
  value: number;
  suffix?: string;
  className?: string;
}) {
  const up = value > 0;
  const flat = value === 0;
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full bg-card px-2.5 py-1 text-sm font-semibold tabular-nums shadow-sm ring-1 ring-border',
        className,
      )}
    >
      <span
        aria-hidden
        className={cn(
          'text-xs',
          flat
            ? 'text-muted-foreground'
            : up
              ? 'text-success'
              : 'text-destructive',
        )}
      >
        {flat ? '—' : up ? '▲' : '▼'}
      </span>
      {Math.abs(value).toLocaleString('tr-TR', { maximumFractionDigits: 1 })}
      {suffix}
    </span>
  );
}
