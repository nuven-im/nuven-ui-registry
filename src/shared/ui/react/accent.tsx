import { cn } from '@/shared/lib/utils';

/**
 * The second half of a headline, set in a softer tone of the same colour — Apple's way of
 * letting one phrase lead and the rest follow without shouting.
 */
export function Accent({ className, ...props }: React.ComponentProps<'span'>) {
  return <span className={cn('opacity-55', className)} {...props} />;
}
