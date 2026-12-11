'use client';

import { ChevronLeft, ChevronRight, Lightbulb } from 'lucide-react';
import { useState } from 'react';

import { Button } from '@/shared/ui/primitives/button';
import { Card } from '@/shared/ui/primitives/card';
import { SidebarFooter } from '@/shared/ui/primitives/sidebar';

export type Tip = { title: string; body: string };

/**
 * The tip card at the bottom of the sidebar: one tip at a time, starting at the tip of the day,
 * with arrows to page through them.
 */
export function SidebarTip({ tips }: { tips: Tip[] }) {
  // Tip of the day (UTC): the server and the browser start on the same one.
  const [i, setI] = useState(
    () => Math.floor(Date.now() / 86_400_000) % Math.max(1, tips.length),
  );
  if (!tips.length) return null;
  const tip = tips[i % tips.length];
  const go = (d: number) => setI((n) => (n + d + tips.length) % tips.length);

  return (
    <SidebarFooter className="p-3 group-data-[collapsible=icon]:hidden">
      <Card className="gap-3 bg-background p-4">
        <div className="flex items-center gap-2.5">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <Lightbulb aria-hidden className="size-[18px]" />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="text-xs font-medium text-muted-foreground">
              İpucu {(i % tips.length) + 1}/{tips.length}
            </span>
            <span className="text-sm font-semibold">{tip.title}</span>
          </span>
        </div>
        <p
          aria-live="polite"
          className="min-h-[4.5rem] text-xs leading-relaxed text-muted-foreground"
        >
          {tip.body}
        </p>
        <div className="flex items-center justify-between">
          <span aria-hidden className="flex gap-1">
            {tips.map((t, n) => (
              <span
                key={t.title}
                className={
                  n === i % tips.length
                    ? 'h-1.5 w-4 rounded-full bg-primary'
                    : 'size-1.5 rounded-full bg-border'
                }
              />
            ))}
          </span>
          <span className="flex gap-1">
            <Button
              type="button"
              variant="secondary"
              size="icon"
              className="size-7"
              aria-label="Önceki ipucu"
              onClick={() => go(-1)}
            >
              <ChevronLeft className="size-4" />
            </Button>
            <Button
              type="button"
              variant="secondary"
              size="icon"
              className="size-7"
              aria-label="Sonraki ipucu"
              onClick={() => go(1)}
            >
              <ChevronRight className="size-4" />
            </Button>
          </span>
        </div>
      </Card>
    </SidebarFooter>
  );
}
