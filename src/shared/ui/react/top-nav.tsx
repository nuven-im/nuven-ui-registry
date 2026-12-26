'use client';

import { ChevronDown, Menu } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

import { cn } from '@/shared/lib/utils';
import { Button } from '@/shared/ui/primitives/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/shared/ui/primitives/dropdown-menu';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/shared/ui/primitives/sheet';

export type TopNavLink = { href: string; label: string; badge?: number };
/** A link, or a labelled group that opens as a menu. */
export type TopNavItem = TopNavLink | { label: string; items: TopNavLink[] };

const isGroup = (i: TopNavItem): i is { label: string; items: TopNavLink[] } =>
  'items' in i;

/** The longest href matching the path ('/' only matches itself). */
function activeHref(items: TopNavItem[], pathname: string) {
  return items
    .flatMap((i) => (isGroup(i) ? i.items : [i]))
    .map((l) => l.href)
    .filter((h) =>
      h === '/'
        ? pathname === '/'
        : pathname === h || pathname.startsWith(`${h}/`),
    )
    .sort((a, b) => b.length - a.length)[0];
}

function Badge({ n }: { n?: number }) {
  if (!n) return null;
  return (
    <span className="ms-1.5 rounded-full bg-destructive px-1.5 text-xs font-semibold text-destructive-foreground tabular-nums">
      {n}
    </span>
  );
}

const pill = (on: boolean) =>
  cn(
    'h-11 rounded-full px-4 text-[15px] font-medium',
    on
      ? 'bg-foreground text-background shadow-md hover:bg-foreground hover:text-background'
      : 'text-foreground hover:bg-card hover:text-foreground',
  );

/**
 * A dashboard's top bar: brand at the start, pill links in the middle (groups open as
 * menus; the current page is a dark pill), actions at the end. Phones get a sheet menu.
 */
export function TopNav({
  brand,
  items,
  actions,
  className,
}: {
  brand: React.ReactNode;
  items: TopNavItem[];
  actions?: React.ReactNode;
  className?: string;
}) {
  const pathname = usePathname();
  const current = activeHref(items, pathname);
  const [open, setOpen] = useState(false);
  const links = items.flatMap((i) => (isGroup(i) ? i.items : [i]));

  return (
    <header className={cn('flex h-20 items-center gap-4', className)}>
      <div className="flex min-w-0 shrink-0 items-center">{brand}</div>
      <nav
        aria-label="Ana menü"
        className="hidden flex-1 justify-center lg:flex"
      >
        <ul className="flex items-center gap-1">
          {items.map((item) =>
            isGroup(item) ? (
              <li key={item.label}>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="ghost"
                      className={pill(
                        item.items.some((l) => l.href === current),
                      )}
                    >
                      {item.label}
                      <Badge
                        n={item.items.reduce((n, l) => n + (l.badge ?? 0), 0)}
                      />
                      <ChevronDown className="size-4" aria-hidden />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent
                    align="center"
                    className="min-w-52 rounded-2xl p-1.5"
                  >
                    {item.items.map((l) => (
                      <DropdownMenuItem
                        key={l.href}
                        asChild
                        className="rounded-xl"
                      >
                        <Link
                          href={l.href}
                          className={cn(l.href === current && 'font-semibold')}
                        >
                          {l.label}
                          <Badge n={l.badge} />
                        </Link>
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
              </li>
            ) : (
              <li key={item.href}>
                <Button
                  asChild
                  variant="ghost"
                  className={pill(item.href === current)}
                >
                  <Link
                    href={item.href}
                    aria-current={item.href === current ? 'page' : undefined}
                  >
                    {item.label}
                    <Badge n={item.badge} />
                  </Link>
                </Button>
              </li>
            ),
          )}
        </ul>
      </nav>
      <div className="ms-auto flex shrink-0 items-center gap-2 lg:ms-0">
        {actions}
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button
              variant="outline"
              size="icon"
              className="size-11 rounded-full lg:hidden"
              aria-label="Menüyü aç"
            >
              <Menu aria-hidden />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-72">
            <SheetHeader>
              <SheetTitle>Menü</SheetTitle>
            </SheetHeader>
            <ul className="flex flex-col gap-1 px-4">
              {links.map((l) => (
                <li key={l.href}>
                  <Button
                    asChild
                    variant="ghost"
                    className={cn(
                      'w-full justify-start',
                      pill(l.href === current),
                    )}
                  >
                    <Link href={l.href} onClick={() => setOpen(false)}>
                      {l.label}
                      <Badge n={l.badge} />
                    </Link>
                  </Button>
                </li>
              ))}
            </ul>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
