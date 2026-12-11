import { cn } from '@/shared/lib/utils';
import { Card } from '@/shared/ui/primitives/card';

/** One headline number with a label and an optional hint. */
export function StatTile({
  label,
  value,
  hint,
  emphasis = false,
  className,
}: {
  label: string;
  value: string;
  hint?: string;
  /** The page's main figure: a little larger. */
  emphasis?: boolean;
  className?: string;
}) {
  return (
    <Card className={cn('min-w-0 gap-1 rounded-2xl p-4 sm:p-6', className)}>
      <span className="text-sm text-muted-foreground">{label}</span>
      <span
        className={cn(
          'font-sans font-semibold tracking-tight text-foreground tabular-nums',
          emphasis
            ? 'text-3xl leading-tight sm:text-4xl'
            : 'text-2xl leading-tight sm:text-3xl',
        )}
      >
        {value}
      </span>
      {hint && <span className="text-xs text-muted-foreground">{hint}</span>}
    </Card>
  );
}
