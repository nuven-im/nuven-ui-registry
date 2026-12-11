import * as FLAGS from 'country-flag-icons/string/3x2';
import { Globe } from 'lucide-react';

import { cn } from '@/shared/lib/utils';

/**
 * A country's flag as a crisp SVG image (bundled, no outside request), or a
 * globe when the country is unknown.
 */
export function CountryFlag({
  code,
  className,
}: {
  /** Two-letter country code ("TR"); anything else shows the globe. */
  code?: string;
  className?: string;
}) {
  const svg = code ? (FLAGS as Record<string, string>)[code] : undefined;
  if (!svg) {
    return (
      <Globe
        aria-hidden
        className={cn('h-4 w-6 shrink-0 text-muted-foreground', className)}
      />
    );
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element -- inline SVG data, nothing to optimise
    <img
      src={`data:image/svg+xml;utf8,${encodeURIComponent(svg)}`}
      alt=""
      width={24}
      height={16}
      className={cn(
        'h-4 w-6 shrink-0 rounded-sm object-cover ring-1 ring-border',
        className,
      )}
    />
  );
}
