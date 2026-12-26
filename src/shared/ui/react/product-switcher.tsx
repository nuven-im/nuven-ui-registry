'use client';

import { Check, ChevronsUpDown, type LucideIcon } from 'lucide-react';
import Link from 'next/link';

import { cn } from '@/shared/lib/utils';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/shared/ui/primitives/dropdown-menu';
import { Mark } from '@/shared/ui/react/mark';

export type Product = {
  key: string;
  title: string;
  description?: string;
  href: string;
  icon?: LucideIcon;
  badge?: number;
};

/** The logo with the current panel's name; a click lists the other panels to switch to. */
export function ProductSwitcher({
  products,
  current,
  label = 'Paneller',
}: {
  products: Product[];
  current: string;
  label?: string;
}) {
  const cur = products.find((p) => p.key === current) ?? products[0];
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label="Panel seç"
        className="group flex cursor-pointer items-center gap-3 rounded-full py-1.5 ps-1.5 pe-3 outline-none hover:bg-card"
      >
        <Mark className="size-10 shrink-0" />
        <span className="truncate text-2xl font-semibold tracking-tight">
          {cur.title}
        </span>
        <ChevronsUpDown
          className="size-4 shrink-0 text-muted-foreground"
          aria-hidden
        />
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="start"
        sideOffset={8}
        className="w-72 rounded-3xl p-2"
      >
        <DropdownMenuLabel className="px-3 pt-1 pb-2 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
          {label}
        </DropdownMenuLabel>
        {products.map((p) => (
          <DropdownMenuItem
            key={p.key}
            asChild
            className={cn(
              'gap-3 rounded-2xl p-2 pe-3',
              p.key === cur.key && 'bg-secondary',
            )}
          >
            <Link href={p.href}>
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                {p.icon ? (
                  <p.icon className="size-5" aria-hidden />
                ) : (
                  p.title.slice(0, 1)
                )}
              </span>
              <span className="flex min-w-0 flex-1 flex-col">
                <span className="truncate font-semibold">{p.title}</span>
                {p.description && (
                  <span className="truncate text-xs text-muted-foreground">
                    {p.description}
                  </span>
                )}
              </span>
              {p.badge ? (
                <span className="rounded-full bg-destructive px-1.5 text-xs font-semibold text-destructive-foreground tabular-nums">
                  {p.badge}
                </span>
              ) : null}
              {p.key === cur.key && (
                <Check className="text-primary" aria-hidden />
              )}
            </Link>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
