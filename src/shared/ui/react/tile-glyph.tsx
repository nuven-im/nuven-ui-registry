import type { ReactNode } from 'react';

import { cn } from '@/shared/lib/utils';

/** The picture on a product tile: one large icon on a soft blue disc. */
export function TileGlyph({
  children,
  inverted,
  className,
}: {
  children: ReactNode;
  /** On a blue tile: a white disc with a blue icon. */
  inverted?: boolean;
  className?: string;
}) {
  return (
    <div
      aria-hidden
      className={cn(
        'mx-auto grid size-28 place-items-center rounded-full sm:size-32 [&_svg]:size-12 sm:[&_svg]:size-14',
        inverted
          ? 'bg-primary-foreground text-primary'
          : 'bg-primary text-primary-foreground',
        className,
      )}
    >
      {children}
    </div>
  );
}
