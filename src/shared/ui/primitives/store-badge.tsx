import type { ReactNode } from 'react';

import { cn } from '@/shared/lib/utils';

/**
 * The one shape for every store button (App Store, Google Play): glyph, a
 * small caption and the store name stacked tight on two lines.
 */
export function StoreBadge({
  icon,
  caption,
  name,
  small,
  className,
  children,
  ...rest
}: {
  icon: ReactNode;
  caption: string;
  name: string;
  small?: boolean;
  className?: string;
  children?: ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, 'children'> & {
    href?: string;
    rel?: string;
  }) {
  const Tag = rest.href ? 'a' : 'span';
  return (
    <Tag
      {...rest}
      className={cn(
        'relative inline-flex items-center rounded-xl',
        small ? 'h-10 gap-2 pr-4 pl-3' : 'h-12 gap-2.5 pr-5 pl-3.5',
        className,
      )}
    >
      <span
        aria-hidden
        className={cn(
          'flex shrink-0 items-center justify-center [&>svg]:size-full',
          small ? 'size-[18px]' : 'size-6',
        )}
      >
        {icon}
      </span>
      {/* leading-none comes after the size: tailwind-merge drops it otherwise. */}
      <span className="flex flex-col text-start whitespace-nowrap">
        <span
          className={cn(
            'font-medium opacity-85',
            small ? 'text-[10px]' : 'text-[11px]',
            'leading-none',
          )}
        >
          {caption}
        </span>
        <span
          className={cn(
            'mt-1 font-semibold tracking-tight',
            small ? 'text-[15px]' : 'text-lg',
            'leading-none',
          )}
        >
          {name}
        </span>
      </span>
      {children}
    </Tag>
  );
}
