'use client';

import { BookOpen, Github } from 'lucide-react';
import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';

import { Button } from '@/shared/ui/primitives/button';
import { SidebarInset, SidebarProvider } from '@/shared/ui/primitives/sidebar';
import { AppSidebar } from '@/shared/ui/react/app-sidebar';
import { Container, Section } from '@/shared/ui/react/design-system';
import { TopBar } from '@/shared/ui/react/top-bar';

type Section = { title: string; items: { name: string; title: string }[] };

/** The registry site: the same AppSidebar and TopBar the Nuven panels use. */
export function Shell({
  sections,
  children,
}: {
  sections: Section[];
  children: ReactNode;
}) {
  const path = usePathname();
  const titles: Record<string, string> = { '/': 'Kurulum' };
  for (const s of sections)
    for (const i of s.items) titles[`/components/${i.name}`] = i.title;

  return (
    <SidebarProvider>
      <AppSidebar
        dense
        product="UI"
        groups={[
          {
            items: [
              {
                key: 'setup',
                label: 'Kurulum',
                href: '/',
                active: path === '/',
              },
            ],
          },
          ...sections.map((s) => ({
            label: s.title,
            items: s.items.map((i) => ({
              key: i.name,
              label: i.title,
              href: `/components/${i.name}`,
              active: path === `/components/${i.name}`,
            })),
          })),
        ]}
      />
      <SidebarInset className="min-w-0 bg-background">
        <TopBar product="UI" titles={titles}>
          <nav className="ms-auto flex items-center gap-1 text-sm">
            <Button asChild variant="ghost" size="sm">
              <a href="https://docs.nuven.im" target="_blank" rel="noopener">
                <BookOpen /> Belgeler
              </a>
            </Button>
            <Button asChild variant="ghost" size="sm">
              <a
                href="https://github.com/nuven-im/nuven-ui-registry"
                target="_blank"
                rel="noopener"
              >
                <Github /> GitHub
              </a>
            </Button>
          </nav>
        </TopBar>
        <Section className="py-5 sm:py-6">
          <Container>{children}</Container>
        </Section>
      </SidebarInset>
    </SidebarProvider>
  );
}
