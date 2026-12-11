import { cn } from '@/shared/lib/utils';

/**
 * Sticky top bar in Apple's frosted glass: the page shows through, softly
 * blurred, with a single hairline beneath. It stays put and asks nothing —
 * no scroll-triggered changes, no progress bar.
 */
export function GlassHeader({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <header
      className={cn(
        'sticky top-0 z-40 border-b border-border bg-card pt-[env(safe-area-inset-top)]',
        className,
      )}
    >
      {children}
    </header>
  );
}
