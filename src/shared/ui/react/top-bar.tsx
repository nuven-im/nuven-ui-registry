'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { SidebarTrigger } from '@/shared/ui/primitives/sidebar';
import { Nav } from '@/shared/ui/react/design-system';
import { Mark } from '@/shared/ui/react/mark';

/**
 * The panel's top bar, on every screen size: the sidebar toggle and the current page's title
 * (the logo stands in for the title on phones, where the sidebar is hidden).
 */
export function TopBar({
  product,
  titles,
  children,
  account,
  announcement,
}: {
  product: string;
  /** Page titles by path; the longest matching prefix wins. */
  titles: Record<string, string>;
  children?: React.ReactNode;
  /** The account menu, at the far right on every screen size. */
  account?: React.ReactNode;
  /** The blue strip above the bar (see AnnouncementBar); it takes over the safe-area padding. */
  announcement?: React.ReactNode;
}) {
  const pathname = usePathname();
  const key =
    Object.keys(titles)
      .filter((p) =>
        p === '/'
          ? pathname === '/'
          : pathname === p || pathname.startsWith(`${p}/`),
      )
      .sort((a, b) => b.length - a.length)[0] ?? '/';
  return (
    <header
      className={`sticky top-0 z-40 shrink-0 border-b border-border bg-card ${announcement ? '' : 'pt-[env(safe-area-inset-top)]'}`}
    >
      {announcement}
      <Nav aria-label="Panel" containerClassName="flex h-14 items-center gap-3">
        <SidebarTrigger
          aria-label="Menüyü aç veya kapat"
          className="size-10 cursor-pointer rounded-full max-md:order-last"
        />
        <Link href="/" className="flex items-center gap-2.5 md:hidden">
          <Mark uid="top-bar" className="size-8" />
          <span className="flex flex-col leading-tight">
            <span className="font-sans font-semibold tracking-tight">
              Nuven
            </span>
            <span className="text-xs text-muted-foreground">{product}</span>
          </span>
        </Link>
        <span aria-hidden className="h-5 w-px bg-border max-md:hidden" />
        <h2 className="truncate font-sans text-base font-semibold tracking-tight max-md:hidden">
          {titles[key]}
        </h2>
        <div className="ml-auto flex items-center gap-2">
          {children && (
            <div className="flex items-center gap-2 max-md:hidden">
              {children}
            </div>
          )}
          {account}
        </div>
      </Nav>
    </header>
  );
}
