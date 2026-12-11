import type { ReactNode } from 'react';

import { cn } from '@/shared/lib/utils';

/**
 * A section's opening as a product tile, the way the home page does it: a
 * centred kicker, headline and lead on a blue (or white) panel, sitting a
 * tile's gap above the section's cards.
 */
export function SectionHeader({
  id,
  kicker,
  title,
  lead,
  tone = 'blue',
  hidden,
  className,
}: {
  /** Id of the headline, for the section's `aria-labelledby`. */
  id?: string;
  kicker?: ReactNode;
  title: ReactNode;
  lead?: ReactNode;
  tone?: 'blue' | 'white';
  /** Keep it for screen readers only (the page title already says it). */
  hidden?: boolean;
  className?: string;
}) {
  const blue = tone === 'blue';
  return (
    <header
      className={cn(
        hidden
          ? 'sr-only'
          : 'mb-5 flex flex-col items-center rounded-3xl px-6 py-12 text-center sm:px-10 sm:py-16',
        !hidden &&
          (blue
            ? 'bg-primary text-primary-foreground'
            : 'bg-card text-foreground'),
        className,
      )}
    >
      {kicker && (
        <p
          className={cn(
            'mb-2 text-lg font-semibold',
            blue ? 'text-primary-foreground/85' : 'text-primary',
          )}
        >
          {kicker}
        </p>
      )}
      <h2
        id={id}
        className="max-w-3xl text-3xl font-semibold tracking-tight text-balance md:text-5xl"
      >
        {title}
      </h2>
      {lead && (
        <p
          className={cn(
            'mt-4 max-w-2xl text-lg text-pretty md:text-xl',
            blue ? 'text-primary-foreground/85' : 'text-muted-foreground',
          )}
        >
          {lead}
        </p>
      )}
    </header>
  );
}
