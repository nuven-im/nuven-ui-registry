'use client';

import { Check, Globe } from 'lucide-react';
import Link from 'next/link';

import { cn } from '@/shared/lib/utils';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/shared/ui/primitives/dropdown-menu';

type Option = { href: string; lang: string; label: string; current: boolean };

/** Language picker: a globe button with a menu of languages, each in its own name. */
export function LanguageMenu({
  options,
  label,
  compact = false,
  className,
}: {
  options: Option[];
  /** Accessible name of the button ("Language"). */
  label: string;
  /** Short code on the button (header) instead of the full name (footer). */
  compact?: boolean;
  className?: string;
}) {
  const current = options.find((o) => o.current);
  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger
        aria-label={label}
        className={cn(
          'inline-flex h-8 w-fit cursor-pointer items-center gap-1.5 rounded-full px-2.5 text-xs text-muted-foreground outline-none hover:text-foreground focus-visible:ring-4 focus-visible:ring-primary',
          className,
        )}
      >
        <Globe className="size-4" aria-hidden />
        {compact ? current?.lang.toUpperCase() : current?.label}
      </DropdownMenuTrigger>
      <DropdownMenuContent align={compact ? 'end' : 'start'}>
        {options.map((o) => (
          <DropdownMenuItem key={o.lang} asChild>
            <Link
              href={o.href}
              hrefLang={o.lang}
              lang={o.lang}
              aria-current={o.current ? 'page' : undefined}
            >
              <span className="flex-1">{o.label}</span>
              {o.current && (
                <Check className="size-4 text-primary" aria-hidden />
              )}
            </Link>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
