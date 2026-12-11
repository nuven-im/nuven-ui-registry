import { cn } from '@/shared/lib/utils';

/** Eyebrow above a headline: a short topic line in a calm accent. */
export function Kicker({ className, ...props }: React.ComponentProps<'p'>) {
  return (
    <p
      className={cn(
        'inline-flex items-center text-base font-semibold tracking-tight text-primary',
        className,
      )}
      {...props}
    />
  );
}
