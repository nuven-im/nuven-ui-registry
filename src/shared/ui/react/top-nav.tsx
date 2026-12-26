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
import { Nav as DSNav } from '@/shared/ui/react/design-system';

export type TopNavLink = {
  href: string;
  label: string;
  badge?: number;
  /** Shown in a group's menu: an icon tile and a line under the label. */
  icon?: LucideIcon;
  description?: string;
};
/** A link, or a labelled group that opens as a menu. */
/** A labelled group of links; its menu leads with a featured tile (`description`, `icon`). */
export type TopNavGroup = {
  label: string;
  items: TopNavLink[];
  description?: string;
  icon?: LucideIcon;
};
export type TopNavItem = TopNavLink | TopNavGroup;

const isGroup = (i: TopNavItem): i is TopNavGroup => 'items' in i;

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
    <header className={className}>
      <DSNav
        aria-label="Üst menü"
        containerClassName="flex h-20 items-center gap-4"
      >
        <div className="flex min-w-0 shrink-0 items-center">{brand}</div>
        <div className="hidden flex-1 justify-center lg:flex">
          {/* The shared viewport is centred under the menu (shadcn puts it at the start). */}
          <NavigationMenu
            aria-label="Ana menü"
            className="[&>div:last-child]:left-1/2 [&>div:last-child]:-translate-x-1/2 [&>div:last-child>div]:rounded-3xl [&>div:last-child>div]:shadow-lg"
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
                      <div className="grid w-[40rem] grid-cols-[14rem_1fr] gap-2 xl:w-[46rem]">
                        {/* Featured tile: the group's first page, with the group's own text. */}
                        <NavigationMenuLink asChild>
                          <Link
                            href={item.items[0].href}
                            className="relative flex min-h-56 flex-col justify-end gap-2 overflow-hidden rounded-2xl p-5 text-white hover:bg-transparent hover:text-white focus:bg-transparent focus:text-white"
                            style={{
                              background:
                                'linear-gradient(160deg, hsl(22 92% 62%) 0%, hsl(214 60% 52%) 55%, hsl(226 71% 24%) 100%)',
                            }}
                          >
                            <span
                              aria-hidden
                              className="absolute -end-12 -top-12 size-36 rotate-[30deg] rounded-[2.5rem] border-[0.9rem] border-[hsl(30_100%_90%)]"
                            />
                            {item.icon && (
                              <span className="relative mb-auto flex size-11 items-center justify-center rounded-xl bg-white text-primary">
                                <item.icon className="size-5" aria-hidden />
                              </span>
                            )}
                            <span className="relative text-xl font-semibold tracking-tight">
                              {item.label}
                            </span>
                            {item.description && (
                              <span className="relative text-sm leading-snug text-white">
                                {item.description}
                              </span>
                            )}
                          </Link>
                        </NavigationMenuLink>
                        <ul
                          className={cn(
                            'grid content-start gap-1',
                            item.items.length > 2 && 'grid-cols-2',
                          )}
                        >
                          {item.items.map((l) => (
                            <li key={l.href}>
                              <NavigationMenuLink
                                asChild
                                active={l.href === current}
                              >
                                <Link
                                  href={l.href}
                                  className={cn(
                                    'flex h-full flex-row items-start gap-3 rounded-xl p-3 transition-colors hover:bg-secondary',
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
                      </div>
                    </NavigationMenuContent>
                  </NavigationMenuItem>
                ) : (
                  <NavigationMenuItem key={item.href}>
                    <NavigationMenuLink asChild active={item.href === current}>
                      <Link
                        href={item.href}
                        aria-current={
                          item.href === current ? 'page' : undefined
                        }
                        className={cn(
                          'inline-flex flex-row items-center justify-center gap-0 transition-colors',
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
        </div>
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
      </DSNav>
    </header>
  );
}
