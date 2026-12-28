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
    <Card
      className={cn('min-w-0 gap-2 rounded-[2rem] p-6 shadow-sm', className)}
    >
      <span className="text-lg font-semibold tracking-tight">{label}</span>
      <span
        className={cn(
          'font-sans font-medium tracking-tight text-foreground tabular-nums',
          emphasis
            ? 'text-4xl leading-tight sm:text-5xl'
            : 'text-4xl leading-tight',
        )}
      >
        {value}
      </span>
      {hint && <span className="text-sm text-muted-foreground">{hint}</span>}
    </Card>
  );
}
