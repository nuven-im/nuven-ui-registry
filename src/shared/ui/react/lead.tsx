import { cn } from '@/shared/lib/utils';

/** Intro paragraph under a headline. */
export function Lead({ className, ...props }: React.ComponentProps<'p'>) {
  return (
    <p
      className={cn(
        'text-lg text-pretty text-muted-foreground md:text-xl',
        className,
      )}
      {...props}
    />
  );
}
