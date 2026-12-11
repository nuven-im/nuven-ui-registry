'use client';

import { BookOpen, Github } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';

import { Button } from '@/shared/ui/primitives/button';
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
  useSidebar,
} from '@/shared/ui/primitives/sidebar';
import { Wordmark } from '@/shared/ui/react/wordmark';

type Section = { title: string; items: { name: string; title: string }[] };

/** Closes the phone menu after a pick. */
function NavLink({ href, active, children }: { href: string; active: boolean; children: ReactNode }) {
  const { setOpenMobile } = useSidebar();
  return (
    <SidebarMenuButton
      asChild
      isActive={active}
      className="data-[active=true]:bg-primary data-[active=true]:text-primary-foreground"
    >
      <Link href={href} onClick={() => setOpenMobile(false)}>
        {children}
      </Link>
    </SidebarMenuButton>
  );
}

/** White sidebar with every item, grey page beside it. */
export function Shell({ sections, children }: { sections: Section[]; children: ReactNode }) {
  const path = usePathname();
  return (
    <SidebarProvider>
      <Sidebar className="border-e-0">
        <SidebarHeader className="h-16 justify-center px-4">
          <Link href="/" aria-label="Nuven UI ana sayfa">
            <Wordmark uid="shell" product="UI" />
          </Link>
        </SidebarHeader>
        <SidebarContent className="pb-6">
          <SidebarGroup>
            <SidebarMenu>
              <SidebarMenuItem>
                <NavLink href="/" active={path === '/'}>
                  Kurulum
                </NavLink>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroup>
          {sections.map((s) => (
            <SidebarGroup key={s.title}>
              <SidebarGroupLabel>{s.title}</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {s.items.map((i) => (
                    <SidebarMenuItem key={i.name}>
                      <NavLink
                        href={`/components/${i.name}`}
                        active={path === `/components/${i.name}`}
                      >
                        {i.title}
                      </NavLink>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          ))}
        </SidebarContent>
      </Sidebar>
      <SidebarInset className="min-w-0 bg-background">
        <header className="sticky top-0 z-10 flex h-16 items-center gap-2 border-b border-border bg-card px-4 sm:px-6">
          <SidebarTrigger className="md:hidden" aria-label="Menü" />
          <span className="font-sans font-semibold md:hidden">Nuven UI</span>
          <nav className="ms-auto flex items-center gap-1 text-sm">
            <Button asChild variant="ghost" size="sm">
              <a href="https://docs.nuven.im" target="_blank" rel="noopener">
                <BookOpen /> Belgeler
              </a>
            </Button>
            <Button asChild variant="ghost" size="sm">
              <a href="https://github.com/nuven-im/nuven-ui-registry" target="_blank" rel="noopener">
                <Github /> GitHub
              </a>
            </Button>
          </nav>
        </header>
        <main className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 lg:py-12">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}
