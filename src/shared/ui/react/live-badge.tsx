import { formatNumber } from '@/shared/lib/format';
import { cn } from '@/shared/lib/utils';

/** "● 3 kişi şu an sitede" — a pulsing neon dot with the live count. */
export function LiveBadge({
  count,
  className,
}: {
  count: number;
  className?: string;
}) {
  return (
    <p
      className={cn(
        'inline-flex items-center gap-2.5 rounded-lg bg-card px-3 py-1.5 text-sm ring-1 ring-border ring-inset',
        className,
      )}
      aria-live="polite"
    >
      <span className="relative flex size-2.5" aria-hidden>
        {count > 0 && (
          <span className="absolute inset-0 animate-ping rounded-full bg-primary" />
        )}
        <span
          className={cn(
            'relative size-2.5 rounded-full',
            count > 0 ? 'bg-primary' : 'bg-muted-foreground',
          )}
        />
      </span>
      <span>
        <strong className="font-sans font-bold tabular-nums">
          {formatNumber(count)}
        </strong>{' '}
        <span className="text-muted-foreground">kişi şu an sitede</span>
      </span>
    </p>
  );
}
