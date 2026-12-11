import * as React from 'react';

import { cn } from '@/shared/lib/utils';

function Input({
  className,
  type,
  value,
  size = 'default',
  ...props
}: { size?: 'default' | 'lg' } & Omit<React.ComponentProps<'input'>, 'size'>) {
  return (
    <input
      type={type}
      data-slot="input"
      data-size={size || 'default'}
      {...(value !== undefined
        ? {
            value,
            ...(props.onChange ? {} : { readOnly: true }),
          }
        : {})}
      className={cn(
        'flex w-full min-w-0 rounded-full border border-transparent bg-background px-4 py-1 text-base text-foreground caret-primary outline-none selection:bg-primary selection:text-primary-foreground file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-1 focus:ring-primary disabled:cursor-not-allowed disabled:opacity-50 data-[size=default]:h-11 data-[size=lg]:h-12 md:text-sm',
        'aria-invalid:border-destructive aria-invalid:ring-destructive',
        className,
      )}
      {...props}
    />
  );
}

export { Input };
