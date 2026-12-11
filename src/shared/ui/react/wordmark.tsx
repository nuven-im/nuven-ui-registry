import { cn } from '@/shared/lib/utils';

import { Mark } from './mark';

/**
 * The mark followed by "Nuven" and an optional product name in the primary colour
 * ("Business", "Docs").
 */
export function Wordmark({
  uid,
  product,
  className,
}: {
  uid: string;
  product?: string;
  className?: string;
}) {
  return (
    <span className={cn('inline-flex items-center gap-2', className)}>
      <Mark uid={uid} className="size-7" />
      <span className="font-sans text-lg font-semibold tracking-tight whitespace-nowrap">
        Nuven
        {product && <span className="text-primary"> {product}</span>}
      </span>
    </span>
  );
}
