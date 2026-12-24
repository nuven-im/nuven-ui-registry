import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';

import { VisitBeacon } from '@/features/analytics/visit-beacon';
import { Shell } from '@/features/catalog/components/shell';
import {
  BASE,
  getSections,
} from '@/features/catalog/services/registry.service';
import '@/styles/globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(BASE),
  title: { default: 'Nuven UI', template: '%s — Nuven UI' },
  description:
    'Nuven sitelerinin ve panellerinin ortak bileşenleri: shadcn registry olarak tek yerden.',
  icons: { icon: '/favicon.ico', apple: '/icon.png' },
};

export const viewport: Viewport = {
  themeColor: '#ffffff',
  colorScheme: 'light',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="tr" className="antialiased">
      <body className="min-h-svh overflow-x-hidden bg-background font-sans text-foreground">
        <Shell sections={getSections()}>{children}</Shell>
        <VisitBeacon />
      </body>
    </html>
  );
}
