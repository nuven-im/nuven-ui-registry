'use client';

import { Check } from 'lucide-react';

import { cn } from '@/shared/lib/utils';
import { Button } from '@/shared/ui/primitives/button';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/shared/ui/primitives/popover';

/** Nuven's label colors. */
export const COLOR_SWATCHES = [
  '#0071e3',
  '#7c3aed',
  '#db2777',
  '#dc2626',
  '#ea580c',
  '#f59e0b',
  '#16a34a',
  '#0891b2',
  '#8e8e93',
  '#1d1d1f',
];

/** A round color button that opens a grid of swatches. */
export function ColorPicker({
  value,
  onChange,
  label,
  swatches = COLOR_SWATCHES,
  className,
}: {
  value: string;
  onChange: (color: string) => void;
  label: string;
  swatches?: string[];
  className?: string;
}) {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant="ghost"
          type="button"
          aria-label={label}
          className={cn(
            'size-9 shrink-0 rounded-full border-4 border-background p-0',
            className,
          )}
          style={{ backgroundColor: value }}
        />
      </PopoverTrigger>
      <PopoverContent align="start" className="w-auto p-3">
        <div className="grid grid-cols-5 gap-2">
          {swatches.map((c) => (
            <Button
              key={c}
              variant="ghost"
              type="button"
              aria-label={c}
              onClick={() => onChange(c)}
              className="size-8 rounded-full p-0 text-white hover:text-white"
              style={{ backgroundColor: c }}
            >
              {c === value && <Check className="size-4" aria-hidden />}
            </Button>
          ))}
        </div>
      </PopoverContent>
    </Popover>
  );
}
