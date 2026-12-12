'use client';

import { ExternalLink, type LucideIcon } from 'lucide-react';
import Link from 'next/link';
import type { ReactNode } from 'react';

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from '@/shared/ui/primitives/sidebar';

import { Mark } from './mark';

export type AppSidebarItem = {
  /** Unique within the sidebar. */
  key: string;
  label: string;
  icon?: LucideIcon;
  /** A link. External ones (another site) open in a new tab. */
  href?: string;
  /** Leaves the panel: new tab for a link, and an arrow on the right either way. */
  external?: boolean;
  /** Instead of a link: run this (e.g. switch a view). */
  onSelect?: () => void;
  active?: boolean;
  disabled?: boolean;
  /** Small count on the right (unread, waiting …). */
  badge?: ReactNode;
};

export type AppSidebarGroup = {
  /** Small gray heading; omit for a group without one. */
  label?: string;
  items: AppSidebarItem[];
};

/**
 * The sidebar every Nuven panel uses (admin, business, live chat, docs, UI): the Nuven mark with
 * the product name, an optional control under it (company picker …), then groups of items.
 * Hover and active colors come from the sidebar primitive; don't restyle items per site.
 */
export function AppSidebar({
  product,
  homeHref = '/',
  header,
  groups,
  footer,
  side,
  dense = false,
}: {
  /** The line under "Nuven": "Business", "Canlı Destek", "Docs" … */
  product: string;
  homeHref?: string;
  /** Extra control under the brand, e.g. a company picker. */
  header?: ReactNode;
  groups: AppSidebarGroup[];
  /** E.g. a SidebarTip. */
  footer?: ReactNode;
  side?: 'left' | 'right';
  /** Long lists (docs, the UI site): shorter rows, smaller text, tighter groups. */
  dense?: boolean;
}) {
  const { setOpenMobile } = useSidebar();
  const close = () => setOpenMobile(false);

  return (
    <Sidebar side={side}>
      <SidebarHeader className="px-5 pt-6 pb-2">
        <Link
          href={homeHref}
          className="flex items-center gap-2.5"
          onClick={close}
        >
          <Mark className="size-8" />
          <span className="flex flex-col gap-1 leading-tight">
            <span className="font-sans font-semibold tracking-tight">
              Nuven
            </span>
            <span className="text-xs text-muted-foreground">{product}</span>
          </span>
        </Link>
        {header}
      </SidebarHeader>

      <SidebarContent className="gap-0">
        {groups
          .filter((g) => g.items.length)
          .map((g, i) => (
            <SidebarGroup
              key={g.label ?? i}
              className={dense ? 'py-1' : 'py-1.5'}
            >
              {g.label && <SidebarGroupLabel>{g.label}</SidebarGroupLabel>}
              <SidebarGroupContent>
                <SidebarMenu className={dense ? 'gap-0.5' : undefined}>
                  {g.items.map((item) => (
                    <SidebarMenuItem key={item.key}>
                      <AppSidebarButton
                        item={item}
                        dense={dense}
                        onNavigate={close}
                      />
                      {item.badge !== undefined && item.badge !== null && (
                        <SidebarMenuBadge>{item.badge}</SidebarMenuBadge>
                      )}
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          ))}
      </SidebarContent>
      {footer}
    </Sidebar>
  );
}

function AppSidebarButton({
  item,
  dense,
  onNavigate,
}: {
  item: AppSidebarItem;
  dense: boolean;
  onNavigate: () => void;
}) {
  const size = dense ? 'h-8 text-[13px]' : undefined;
  const inner = (
    <>
      {item.icon && <item.icon aria-hidden />}
      <span>{item.label}</span>
      {item.external && <ExternalLink className="ms-auto" aria-hidden />}
    </>
  );

  if (item.href && !item.disabled) {
    return (
      <SidebarMenuButton asChild isActive={item.active} className={size}>
        {item.external ? (
          <a
            href={item.href}
            target="_blank"
            rel="noopener"
            onClick={onNavigate}
          >
            {inner}
          </a>
        ) : (
          <Link
            href={item.href}
            aria-current={item.active ? 'page' : undefined}
            onClick={onNavigate}
          >
            {inner}
          </Link>
        )}
      </SidebarMenuButton>
    );
  }

  return (
    <SidebarMenuButton
      isActive={item.active}
      className={size}
      disabled={item.disabled}
      onClick={() => {
        item.onSelect?.();
        onNavigate();
      }}
    >
      {inner}
    </SidebarMenuButton>
  );
}
