'use client';

import { ChevronRight, ExternalLink, type LucideIcon } from 'lucide-react';
import Link from 'next/link';
import { useState, type ReactNode } from 'react';

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubItem,
  useSidebar,
} from '@/shared/ui/primitives/sidebar';

import { cn } from '@/shared/lib/utils';

import { Mark } from './mark';

export type AppSidebarItem = {
  /** Unique within the sidebar. */
  key: string;
  label: string;
  icon?: LucideIcon;
  /** Instead of an icon: any small mark, e.g. a colored square with an initial. */
  leading?: ReactNode;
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
  /** Buttons shown at the right on hover (e.g. "add" or a "…" menu); they hide the badge then. */
  actions?: ReactNode;
  /** Rows nested under this one (a tree: spaces → folders → lists), folded with a chevron. */
  children?: AppSidebarItem[];
  /** Start folded (only for rows with children). */
  defaultCollapsed?: boolean;
};

export type AppSidebarGroup = {
  /** Small gray heading; omit for a group without one. */
  label?: string;
  items: AppSidebarItem[];
  /** A small button at the right of the label (e.g. "add"). Shown even when the group is empty. */
  action?: ReactNode;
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
          .filter((g) => g.items.length || g.action)
          .map((g, i) => (
            <SidebarGroup
              key={g.label ?? i}
              className={dense ? 'py-1' : 'py-1.5'}
            >
              {g.label && <SidebarGroupLabel>{g.label}</SidebarGroupLabel>}
              {g.action && (
                <SidebarGroupAction asChild>{g.action}</SidebarGroupAction>
              )}
              <SidebarGroupContent>
                <SidebarMenu className={dense ? 'gap-0.5' : undefined}>
                  {g.items.map((item) => (
                    <AppSidebarRow
                      key={item.key}
                      item={item}
                      dense={dense}
                      onNavigate={close}
                    />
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

/** One row with its badge or hover actions, and its nested rows (recursively). */
function AppSidebarRow({
  item,
  dense,
  onNavigate,
  nested = false,
}: {
  item: AppSidebarItem;
  dense: boolean;
  onNavigate: () => void;
  nested?: boolean;
}) {
  const [collapsed, setCollapsed] = useState(item.defaultCollapsed ?? false);
  const kids = item.children ?? [];
  const Item = nested ? SidebarMenuSubItem : SidebarMenuItem;
  return (
    <Item>
      {/* The row itself: badge and hover actions sit on it, not on the nested rows below. */}
      <div className="group/menu-row relative">
        <AppSidebarButton
          item={item}
          dense={dense || nested}
          onNavigate={onNavigate}
          toggle={
            item.children
              ? {
                  open: !collapsed,
                  onToggle: () => setCollapsed((c) => !c),
                }
              : undefined
          }
        />
        {item.badge !== undefined && item.badge !== null && (
          <SidebarMenuBadge
            className={
              item.actions ? 'group-hover/menu-row:opacity-0' : undefined
            }
          >
            {item.badge}
          </SidebarMenuBadge>
        )}
        {item.actions && <SidebarMenuAction>{item.actions}</SidebarMenuAction>}
      </div>
      {kids.length > 0 && !collapsed && (
        <SidebarMenuSub>
          {kids.map((k) => (
            <AppSidebarRow
              key={k.key}
              item={k}
              dense={dense}
              onNavigate={onNavigate}
              nested
            />
          ))}
        </SidebarMenuSub>
      )}
    </Item>
  );
}

function AppSidebarButton({
  item,
  dense,
  onNavigate,
  toggle,
}: {
  item: AppSidebarItem;
  dense: boolean;
  onNavigate: () => void;
  /** Rows with children: a chevron that folds them. */
  toggle?: { open: boolean; onToggle: () => void };
}) {
  const size = cn(
    dense && 'h-8 text-[13px]',
    // Room for the hover actions so the label never runs under them.
    item.actions && 'pe-14',
  );
  const inner = (
    <>
      {toggle && (
        <span
          role="button"
          tabIndex={0}
          aria-label={toggle.open ? 'Daralt' : 'Genişlet'}
          aria-expanded={toggle.open}
          className="-ms-1 flex size-4 shrink-0 items-center justify-center rounded text-muted-foreground"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggle.onToggle();
          }}
          onKeyDown={(e) => {
            if (e.key !== 'Enter' && e.key !== ' ') return;
            e.preventDefault();
            e.stopPropagation();
            toggle.onToggle();
          }}
        >
          <ChevronRight
            className={cn(
              'size-3.5 transition-transform',
              toggle.open && 'rotate-90',
            )}
            aria-hidden
          />
        </span>
      )}
      {item.icon ? <item.icon aria-hidden /> : item.leading}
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
