'use client';

import { X } from 'lucide-react';

import { cn } from '@/shared/lib/utils';
import { Button } from '@/shared/ui/primitives/button';

/**
 * A solid-color pill with white text: a status ("uppercase") or a tag. With `onRemove` it
 * gets a small × (named by `removeLabel`).
 */
export function ColorBadge({
  color,
  children,
  uppercase = false,
  onRemove,
  removeLabel = 'Kaldır',
  className,
}: {
  color: string;
  children: React.ReactNode;
  uppercase?: boolean;
  onRemove?: () => void;
  removeLabel?: string;
  className?: string;
}) {
  return (
    <span
      className={cn(
        'inline-flex h-6 items-center gap-1 rounded-full px-2.5 text-xs text-white',
        uppercase ? 'font-semibold uppercase' : 'font-medium',
        className,
      )}
      style={{ backgroundColor: color }}
    >
      {children}
      {onRemove && (
        <Button
          variant="ghost"
          type="button"
          aria-label={removeLabel}
          onClick={(e) => {
            e.stopPropagation();
            onRemove();
          }}
          className="-me-1 size-4 rounded-full p-0 text-white hover:bg-transparent hover:text-white"
        >
          <X className="size-3" aria-hidden />
        </Button>
      )}
    </span>
  );
}
