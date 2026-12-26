'use client';

import { Ellipsis } from 'lucide-react';
import Link from 'next/link';

import { cn } from '@/shared/lib/utils';
import { Button } from '@/shared/ui/primitives/button';
import { Card } from '@/shared/ui/primitives/card';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/shared/ui/primitives/dropdown-menu';

export type WidgetAction = {
  label: string;
  href?: string;
  onSelect?: () => void;
};

/** A dashboard widget: a big rounded card with its title and a round “…” menu of actions. */
export function WidgetCard({
  title,
  actions,
  aside,
  children,
  className,
}: {
  title: React.ReactNode;
  /** Items of the “…” menu (links or callbacks); none hides the button. */
  actions?: WidgetAction[];
  /** Anything beside the title, before the menu (a pill, a filter). */
  aside?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Card className={cn('gap-5 rounded-[2rem] p-6 shadow-sm', className)}>
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
        <div className="flex items-center gap-2">
          {aside}
          {actions?.length ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="outline"
                  size="icon"
                  className="size-11 rounded-full"
                  aria-label="Seçenekler"
                >
                  <Ellipsis aria-hidden />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="rounded-2xl p-1.5">
                {actions.map((a) =>
                  a.href ? (
                    <DropdownMenuItem
                      key={a.label}
                      asChild
                      className="rounded-xl"
                    >
                      <Link href={a.href}>{a.label}</Link>
                    </DropdownMenuItem>
                  ) : (
                    <DropdownMenuItem
                      key={a.label}
                      onSelect={a.onSelect}
                      className="rounded-xl"
                    >
                      {a.label}
                    </DropdownMenuItem>
                  ),
                )}
              </DropdownMenuContent>
            </DropdownMenu>
          ) : null}
        </div>
      </div>
      {children}
    </Card>
  );
}
