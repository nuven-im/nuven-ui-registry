'use client';

import { ArrowRight, type LucideIcon, Menu } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

import { TONES, type Tone } from '@/shared/lib/tones';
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

/** Icon tile colours, in order, for the items of a group's menu. */
const TILE_TONES: Tone[] = ['blue', 'green', 'pink', 'orange'];

const pill = (on: boolean) =>
  cn(
    'h-11 shrink-0 whitespace-nowrap rounded-full px-4 text-[15px] font-medium',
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
        <div className="hidden flex-1 justify-center xl:flex">
          <NavigationMenu aria-label="Ana menü">
            <NavigationMenuList className="gap-1">
              {items.map((item) =>
                isGroup(item) ? (
                  <NavigationMenuItem key={item.label}>
                    <NavigationMenuTrigger
                      className={cn(
                        pill(item.items.some((l) => l.href === current)),
                        'w-auto data-popup-open:bg-card data-popup-open:text-foreground data-popup-open:hover:bg-card',
                      )}
                    >
                      {item.label}
                      <Badge
                        n={item.items.reduce((n, l) => n + (l.badge ?? 0), 0)}
                      />
                    </NavigationMenuTrigger>
                    <NavigationMenuContent>
                      <div className="grid w-[46rem] grid-cols-[15rem_1fr] gap-2">
                        {/* The big tile: the group's first page, with the group's own text. */}
                        <NavigationMenuLink
                          render={<Link href={item.items[0].href} />}
                          className="group/hero relative flex min-h-64 flex-col items-start justify-end gap-2 overflow-hidden rounded-[1.25rem] in-data-[slot=navigation-menu-content]:rounded-[1.25rem] p-5 text-white hover:bg-transparent focus:bg-transparent"
                          style={{
                            background:
                              'linear-gradient(160deg, hsl(22 92% 62%) 0%, hsl(14 80% 70%) 25%, hsl(214 60% 52%) 60%, hsl(226 71% 24%) 100%)',
                            animation:
                              'nv-nav-item 480ms cubic-bezier(.22,1,.36,1) both',
                          }}
                        >
                          <span
                            aria-hidden
                            className="absolute -end-14 -top-14 size-40 rotate-[30deg] rounded-[2.75rem] border-[1rem] border-[hsl(30_100%_90%)] transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover/hero:scale-110 group-hover/hero:rotate-[50deg]"
                          />
                          {item.icon && (
                            <span className="relative mb-auto flex size-11 items-center justify-center rounded-xl bg-white text-primary shadow-sm">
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
                          <span className="relative mt-1 inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-primary transition-transform duration-300 group-hover/hero:translate-x-1">
                            {item.items.length} sayfa
                            <ArrowRight className="size-3.5" aria-hidden />
                          </span>
                        </NavigationMenuLink>
                        <ul
                          className={cn(
                            'grid gap-1',
                            'content-start',
                            item.items.length > 3 && 'grid-cols-2',
                          )}
                        >
                          {item.items.map((l, k) => {
                            const tone = TILE_TONES[k % TILE_TONES.length];
                            return (
                              <li
                                key={l.href}
                                style={{
                                  animation: `nv-nav-item 420ms cubic-bezier(.22,1,.36,1) ${k * 45}ms both`,
                                }}
                              >
                                <NavigationMenuLink
                                  active={l.href === current}
                                  render={<Link href={l.href} />}
                                  className="group/item items-start gap-3 rounded-2xl p-3 in-data-[slot=navigation-menu-content]:rounded-2xl hover:bg-secondary data-active:bg-secondary"
                                >
                                  <span
                                    className="flex size-10 shrink-0 items-center justify-center rounded-xl text-white shadow-sm"
                                    style={{ background: TONES[tone].solid }}
                                  >
                                    {l.icon ? (
                                      <l.icon
                                        className="size-5 text-white"
                                        aria-hidden
                                      />
                                    ) : (
                                      <span className="text-sm font-semibold">
                                        {l.label.slice(0, 1)}
                                      </span>
                                    )}
                                  </span>
                                  <span className="flex min-w-0 flex-1 flex-col gap-1">
                                    <span className="flex items-center gap-1 font-semibold transition-colors group-hover/item:text-primary">
                                      {l.label}
                                      <Badge n={l.badge} />
                                      <ArrowRight
                                        className="ms-auto size-4 -translate-x-2 text-primary opacity-0 transition-all duration-300 group-hover/item:translate-x-0 group-hover/item:opacity-100"
                                        aria-hidden
                                      />
                                    </span>
                                    {l.description && (
                                      <span className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                                        {l.description}
                                      </span>
                                    )}
                                  </span>
                                </NavigationMenuLink>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                      <style>
                        {
                          '@keyframes nv-nav-item{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}'
                        }
                      </style>
                    </NavigationMenuContent>
                  </NavigationMenuItem>
                ) : (
                  <NavigationMenuItem key={item.href}>
                    <NavigationMenuLink
                      active={item.href === current}
                      render={
                        <Link
                          href={item.href}
                          aria-current={
                            item.href === current ? 'page' : undefined
                          }
                        />
                      }
                      className={cn(
                        'inline-flex justify-center gap-0 p-0 hover:bg-card data-active:bg-foreground data-active:hover:bg-foreground',
                        pill(item.href === current),
                      )}
                    >
                      {item.label}
                      <Badge n={item.badge} />
                    </NavigationMenuLink>
                  </NavigationMenuItem>
                ),
              )}
            </NavigationMenuList>
          </NavigationMenu>
        </div>
        <div className="ms-auto flex shrink-0 items-center gap-2 xl:ms-0">
          {actions}
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                className="size-11 rounded-full xl:hidden"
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
