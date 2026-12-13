import { cn } from '@/shared/lib/utils';

/** A thin bar showing value out of max (subtasks done, checklist progress). */
export function ProgressBar({
  value,
  max,
  className,
}: {
  value: number;
  max: number;
  className?: string;
}) {
  return (
    <div
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={value}
      className={cn(
        'h-1.5 w-full overflow-hidden rounded-full bg-card',
        className,
      )}
    >
      <div
        className="h-full rounded-full bg-primary transition-[width]"
        style={{ width: `${max ? (value / max) * 100 : 0}%` }}
      />
    </div>
  );
}
