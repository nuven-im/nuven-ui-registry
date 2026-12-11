import type { ReactNode } from 'react';

import { cn } from '@/shared/lib/utils';

type Props = {
  /** Small line above the title (Apple's "New" / product name). */
  kicker?: ReactNode;
  title: ReactNode;
  /** One or two sentences under the title. */
  body?: ReactNode;
  /** Links or buttons under the copy. */
  actions?: ReactNode;
  /** The picture: an icon, a code, a mock-up. Sits under the copy. */
  visual?: ReactNode;
  /** Fills the whole tile behind the copy (e.g. an interactive picture). */
  background?: ReactNode;
  /** `blue` fills the tile with the brand blue and turns the type white. */
  tone?: 'white' | 'blue' | 'soft';
  /** Bigger type for the tile that opens the page. */
  size?: 'hero' | 'default';
  as?: 'div' | 'article' | 'li';
  headingLevel?: 'h1' | 'h2' | 'h3';
  className?: string;
};

/**
 * A product tile in Apple's style: a rounded panel, centred headline, a short
 * line and a picture. Still — nothing moves.
 */
export function ProductTile({
  kicker,
  title,
  body,
  actions,
  visual,
  background,
  tone = 'white',
  size = 'default',
  as: Tag = 'div',
  headingLevel: H = 'h2',
  className,
}: Props) {
  const blue = tone === 'blue' || tone === 'soft';
  return (
    <Tag
      className={cn(
        'flex flex-col items-center overflow-hidden rounded-3xl px-6 text-center',
        size === 'hero' ? 'pt-14 pb-12 sm:pt-20' : 'pt-12 pb-10 sm:px-10',
        tone === 'white' && 'bg-card',
        blue && 'bg-primary text-primary-foreground',
        background &&
          'relative isolate [&_a]:pointer-events-auto [&_button]:pointer-events-auto [&>:not([data-tile-bg])]:pointer-events-none',
        className,
      )}
    >
      {background && (
        <div data-tile-bg className="absolute inset-0 -z-10">
          {background}
        </div>
      )}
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
      <H
        className={cn(
          'font-sans font-semibold text-balance',
          size === 'hero'
            ? 'max-w-2xl text-5xl tracking-tight md:text-7xl'
            : 'max-w-xl text-3xl tracking-tight md:text-5xl',
          !blue && 'text-foreground',
        )}
      >
        {title}
      </H>
      {body && (
        <p
          className={cn(
            size === 'hero' ? 'mt-4 max-w-2xl' : 'mt-3 max-w-md',
            'text-lg text-pretty md:text-xl',
            blue ? 'text-primary-foreground/85' : 'text-muted-foreground',
          )}
        >
          {body}
        </p>
      )}
      {actions && (
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          {actions}
        </div>
      )}
      {visual && <div className="mt-10 w-full">{visual}</div>}
    </Tag>
  );
}
