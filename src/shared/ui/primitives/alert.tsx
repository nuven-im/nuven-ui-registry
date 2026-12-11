import { cva, type VariantProps } from 'class-variance-authority';
import * as React from 'react';

import { cn } from '@/shared/lib/utils';

/**
 * A status block in the Nuven style: white card, the icon in a solid colored tile (like a
 * Settings row), title and one quiet line. No tinted backgrounds.
 */
const alertVariants = cva(
  'relative grid w-full grid-cols-[0_1fr] items-center gap-x-4 gap-y-0.5 rounded-2xl p-5 text-sm has-[>svg]:grid-cols-[calc(var(--spacing)*10)_1fr] [&>svg]:row-span-2 [&>svg]:size-10 [&>svg]:rounded-xl [&>svg]:p-2.5',
  {
    variants: {
      variant: {
        /** Neutral information. */
        default:
          'bg-card text-card-foreground [&>svg]:bg-primary [&>svg]:text-primary-foreground',
        /** It worked / it is on. */
        success:
          'bg-success text-success-foreground [&>svg]:bg-success-foreground [&>svg]:text-success *:data-[slot=alert-description]:text-success-foreground',
        /** Waiting on something, or switched off. */
        pending:
          'bg-card text-card-foreground [&>svg]:bg-foreground [&>svg]:text-background',
        /** Something failed. */
        destructive:
          'bg-destructive text-destructive-foreground [&>svg]:bg-destructive-foreground [&>svg]:text-destructive *:data-[slot=alert-description]:text-destructive-foreground',
        /** On a white card: gray block. */
        secondary:
          'bg-background text-foreground [&>svg]:bg-primary [&>svg]:text-primary-foreground',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
);

function Alert({
  className,
  variant,
  ...props
}: React.ComponentProps<'div'> & VariantProps<typeof alertVariants>) {
  return (
    <div
      data-slot="alert"
      role="alert"
      className={cn(alertVariants({ variant }), className)}
      {...props}
    />
  );
}

function AlertTitle({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="alert-title"
      className={cn(
        'col-start-2 min-h-4 text-base font-semibold tracking-tight',
        className,
      )}
      {...props}
    />
  );
}

function AlertDescription({
  className,
  ...props
}: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="alert-description"
      className={cn(
        'col-start-2 grid justify-items-start gap-1 text-sm text-muted-foreground [&_p]:leading-relaxed',
        className,
      )}
      {...props}
    />
  );
}

export { Alert, AlertDescription, AlertTitle };
