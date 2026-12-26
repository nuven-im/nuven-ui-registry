'use client';

import { type LucideIcon, Menu } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

import { cn } from '@/shared/lib/utils';
import { Button } from '@/shared/ui/primitives/button';
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from '@/shared/ui/primitives/navigation-menu';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/shared/ui/primitives/sheet';

export type TopNavLink = {
  href: string;
  label: string;
  badge?: number;
  /** Shown in a group's menu: an icon tile and a line under the label. */
  icon?: LucideIcon;
  description?: string;
};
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
      <NavigationMenu
        aria-label="Ana menü"
        className="hidden flex-1 justify-center lg:flex"
      >
        <NavigationMenuList>
          {items.map((item) =>
            isGroup(item) ? (
              <NavigationMenuItem key={item.label}>
                <NavigationMenuTrigger
                  className={cn(
                    pill(item.items.some((l) => l.href === current)),
                    'w-auto gap-1.5 data-[state=open]:bg-card data-[state=open]:text-foreground data-[state=open]:hover:text-foreground',
                  )}
                >
                  {item.label}
                  <Badge
                    n={item.items.reduce((n, l) => n + (l.badge ?? 0), 0)}
                  />
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul
                    className={cn(
                      'grid gap-1 p-2',
                      item.items.length > 3
                        ? 'w-[36rem] grid-cols-2'
                        : 'w-[22rem]',
                    )}
                  >
                    {item.items.map((l) => (
                      <li key={l.href}>
                        <NavigationMenuLink asChild active={l.href === current}>
                          <Link
                            href={l.href}
                            className={cn(
                              'flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-secondary',
                              l.href === current && 'bg-secondary',
                            )}
                          >
                            {l.icon && (
                              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                                <l.icon className="size-5" aria-hidden />
                              </span>
                            )}
                            <span className="flex min-w-0 flex-col gap-0.5">
                              <span className="flex items-center font-semibold">
                                {l.label}
                                <Badge n={l.badge} />
                              </span>
                              {l.description && (
                                <span className="text-sm leading-snug text-muted-foreground">
                                  {l.description}
                                </span>
                              )}
                            </span>
                          </Link>
                        </NavigationMenuLink>
                      </li>
                    ))}
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>
            ) : (
              <NavigationMenuItem key={item.href}>
                <NavigationMenuLink asChild active={item.href === current}>
                  <Link
                    href={item.href}
                    aria-current={item.href === current ? 'page' : undefined}
                    className={cn(
                      'inline-flex items-center justify-center transition-colors',
                      pill(item.href === current),
                    )}
                  >
                    {item.label}
                    <Badge n={item.badge} />
                  </Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
            ),
          )}
        </NavigationMenuList>
      </NavigationMenu>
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
