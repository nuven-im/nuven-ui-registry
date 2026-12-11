import { Slot } from '@radix-ui/react-slot';

import { cn } from '@/shared/lib/utils';

type Props = React.ComponentProps<'div'> & {
  /** Render the child element (li, a, Link, details…) as the surface. */
  asChild?: boolean;
  /** Clickable or featured card: lifts gently on hover. */
  interactive?: boolean;
  /** A cell inside a CellGrid: square, edged by shared hairlines. */
  cell?: boolean;
};

/**
 * The site's panel, as on Apple's product pages: a soft grey plate with a
 * continuous rounded corner. No border, no glow — the shape alone separates
 * it from the page. Interactive panels rise a hair and cast a faint shadow.
 */
export function Surface({
  asChild,
  interactive,
  cell,
  className,
  ...props
}: Props) {
  const Comp = asChild ? Slot : 'div';
  return (
    <Comp
      data-slot="surface"
      data-interactive={interactive || undefined}
      className={cn(
        'relative overflow-hidden bg-card',
        cell ? 'shadow-xs' : 'rounded-2xl',
        interactive &&
          'transition-[transform,background-color] duration-300 ease-out' +
            (cell ? ' hover:bg-muted' : ' hover:scale-[1.01]'),
        className,
      )}
      {...props}
    />
  );
}
