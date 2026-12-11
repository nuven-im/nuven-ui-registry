import { Slot } from '@radix-ui/react-slot';

import { cn } from '@/shared/lib/utils';

type Props = React.ComponentProps<'div'> & {
  /** Render the child list (ul, ol) as the grid. */
  asChild?: boolean;
  /**
   * On phones, lay the cards out as a swipeable row (as in the App Store) instead
   * of a stacked list. For sets of independent cards, not for ordered lists.
   */
  rail?: boolean;
};

/**
 * A grid of separate tiles, one small gap apart (put `Surface cell` items
 * inside). With `rail`, phones get a horizontal, snapping row where the next
 * card peeks in from the edge.
 */
export function CellGrid({ asChild, rail, className, ...props }: Props) {
  const Comp = asChild ? Slot : 'div';
  return (
    <Comp
      className={cn(
        rail
          ? [
              'max-sm:-mx-5 max-sm:flex max-sm:snap-x max-sm:snap-mandatory max-sm:scroll-px-5 max-sm:gap-5 max-sm:overflow-x-auto max-sm:px-5 max-sm:[scrollbar-width:none] max-sm:[&::-webkit-scrollbar]:hidden',
              'max-sm:*:w-[84%] max-sm:*:shrink-0 max-sm:*:snap-start',
              'sm:grid sm:gap-5',
            ]
          : 'grid gap-5',
        className,
      )}
      {...props}
    />
  );
}
