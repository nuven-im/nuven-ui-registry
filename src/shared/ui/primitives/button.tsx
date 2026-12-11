import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { LoaderCircleIcon } from 'lucide-react';
import * as React from 'react';

import { cn } from '@/shared/lib/utils';

/**
 * shadcn/ui Button in Apple's language: rounded pills, sentence case, one
 * blue for the main action and quiet fills for everything else. A press
 * gives a little; nothing jumps. Colours come from styles/themes.css.
 */
const buttonVariants = cva(
  "relative inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap font-normal tracking-tight outline-none transition-[background-color,border-color,color,opacity,transform] duration-200 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 focus-visible:ring-3 focus-visible:ring-primary [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        /** The one main action: Apple blue. */
        default: 'bg-primary text-primary-foreground hover:bg-primary',
        destructive:
          'bg-destructive text-destructive-foreground hover:bg-destructive',
        /** Round icon button, as in iOS navigation bars. */
        hud: 'inline-flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-card text-primary transition-colors hover:bg-primary hover:text-primary-foreground active:scale-95 disabled:cursor-default disabled:text-muted-foreground disabled:opacity-60 [&_svg]:size-4',
        /** Secondary action: a blue outline that fills softly on hover. */
        outline:
          'border border-primary bg-transparent text-primary hover:bg-primary hover:text-primary-foreground',
        secondary:
          'bg-card text-foreground hover:bg-primary hover:text-primary-foreground',
        ghost:
          'text-muted-foreground hover:bg-primary hover:text-primary-foreground active:scale-[0.97]',
        /** A filter chip that is switched on. */
        selected: 'border border-primary bg-muted text-primary',
        /** Quiet blue action on a card. */
        soft: 'bg-accent text-accent-foreground hover:bg-accent',
        link: 'text-primary underline-offset-4 hover:underline',
      },
      size: {
        default: 'h-9 px-4 text-sm',
        sm: 'h-7 gap-1.5 px-3 text-xs',
        lg: 'h-11 px-6 text-base',
        xl: 'h-12 px-7 text-base',
        icon: 'size-9',
        /** Size comes from the `hud` variant itself. */
        hud: '',
      },
      shape: {
        circle: 'rounded-full',
        rounded: 'rounded-full',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
      shape: 'circle',
    },
  },
);

interface ButtonProps
  extends React.ComponentProps<'button'>, VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  isLoading?: boolean;
}

function Button({
  className,
  variant,
  children,
  shape,
  size,
  asChild = false,
  isLoading,
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot : 'button';

  return (
    <Comp
      data-slot="button"
      data-loading={isLoading ? 'active' : 'inactive'}
      className={cn(buttonVariants({ variant, size, shape }), className)}
      {...props}
    >
      {isLoading && !asChild ? (
        <>
          <LoaderCircleIcon className="animate-spin" aria-hidden />
          {children}
        </>
      ) : (
        children
      )}
    </Comp>
  );
}

export { Button, buttonVariants };
export type { ButtonProps };
