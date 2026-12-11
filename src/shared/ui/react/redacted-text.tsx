'use client';

import type { ReactNode } from 'react';
import { useState } from 'react';

import { cn } from '@/shared/lib/utils';

/**
 * Text blacked out like a redacted document; it shows while the surrounding `group` (a tile)
 * is hovered, or after a tap / Enter on the text itself. The words are always in the page, so
 * screen readers and search engines read them; only their look changes.
 */
export function RedactedText({
  children,
  onBlue,
}: {
  children: ReactNode;
  /** On a blue tile: white bars. */
  onBlue?: boolean;
}) {
  const [open, setOpen] = useState(false);
  return (
    <span
      role="button"
      tabIndex={0}
      aria-pressed={open}
      data-open={open || undefined}
      onClick={() => setOpen((o) => !o)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          setOpen((o) => !o);
        }
      }}
      className={cn(
        'cursor-pointer rounded-md [box-decoration-break:clone] leading-[1.45] text-transparent transition-colors duration-300 outline-none [-webkit-box-decoration-break:clone] motion-reduce:transition-none',
        onBlue ? 'bg-primary-foreground' : 'bg-foreground',
        'group-hover:bg-transparent group-hover:text-inherit',
        'focus-visible:bg-transparent focus-visible:text-inherit',
        'data-open:bg-transparent data-open:text-inherit',
      )}
    >
      {children}
    </span>
  );
}
