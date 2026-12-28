'use client';

import { type ReactNode, useState } from 'react';

import { formatNumber } from '@/shared/lib/format';
import { Button } from '@/shared/ui/primitives/button';
import { Card } from '@/shared/ui/primitives/card';
import { Tabs, TabsList, TabsTrigger } from '@/shared/ui/primitives/tabs';

export type TopRow = {
  label: string;
  value: number;
  /** A short leading mark, e.g. a country flag. */
  icon?: ReactNode;
  /** Secondary text after the label (e.g. "/sss"). */
  hint?: string;
};

type TopTab = { key: string; label: string; rows: TopRow[] };

const LIMIT = 7;

/**
 * A ranked list with an in-row bar (Vercel-style): label left, count and share right, a faint
 * neon bar behind showing the share. Several tabs (e.g. device / browser / OS) can share one
 * card. Long lists collapse to the top 7 with a "show all" toggle.
 */
export function TopListCard({
  title,
  tabs,
  unit,
}: {
  title: string;
  tabs: TopTab[];
  /** e.g. "giriş" — read with values by screen readers. */
  unit: string;
}) {
  const [selected, setSelected] = useState(tabs[0]?.key);
  const [expanded, setExpanded] = useState(false);
  const tab = tabs.find((t) => t.key === selected) ?? tabs[0];
  const rows = tab?.rows ?? [];
  const total = rows.reduce((a, r) => a + r.value, 0);
  const max = Math.max(1, ...rows.map((r) => r.value));
  const visible = expanded ? rows : rows.slice(0, LIMIT);

  return (
    <Card className="gap-0 overflow-hidden rounded-[2rem] py-0 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border px-5 py-3.5">
        {tabs.length > 1 ? (
          <>
            <h2 className="sr-only">{title}</h2>
            <Tabs
              value={tab?.key}
              onValueChange={(v) => {
                setSelected(v);
                setExpanded(false);
              }}
            >
              <TabsList aria-label={title}>
                {tabs.map((t) => (
                  <TabsTrigger key={t.key} value={t.key} className="h-8 px-3.5">
                    {t.label}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
          </>
        ) : (
          <h2 className="font-sans text-xl font-semibold tracking-tight">
            {title}
          </h2>
        )}
        <span className="text-xs text-muted-foreground">{unit}</span>
      </div>

      {rows.length === 0 ? (
        <p className="px-5 py-8 text-center text-sm text-muted-foreground">
          Bu aralıkta veri yok.
        </p>
      ) : (
        <ul className="flex flex-col gap-1 p-2">
          {visible.map((r) => (
            <li
              key={r.label}
              className="relative flex items-center justify-between gap-3 overflow-hidden rounded-2xl px-3 py-2.5 text-sm"
            >
              <span
                aria-hidden
                className="absolute inset-y-0 left-0 rounded-lg bg-muted"
                style={{ width: `${(r.value / max) * 100}%` }}
              />
              <span className="relative flex min-w-0 items-center gap-2">
                {r.icon && (
                  <span aria-hidden className="flex shrink-0 items-center">
                    {r.icon}
                  </span>
                )}
                <span className="truncate">{r.label}</span>
                {r.hint && (
                  <span className="truncate font-mono text-xs text-muted-foreground">
                    {r.hint}
                  </span>
                )}
              </span>
              <span className="relative flex shrink-0 items-baseline gap-2 tabular-nums">
                <span className="font-semibold">{formatNumber(r.value)}</span>
                <span className="w-9 text-right text-xs text-muted-foreground">
                  %{total > 0 ? Math.round((r.value / total) * 100) : 0}
                </span>
                <span className="sr-only">{unit}</span>
              </span>
            </li>
          ))}
        </ul>
      )}

      {rows.length > LIMIT && (
        <Button
          type="button"
          variant="ghost"
          onClick={() => setExpanded((v) => !v)}
          className="h-auto justify-start rounded-none border-t border-border px-5 py-2.5 font-semibold"
        >
          {expanded ? 'Daha az göster' : `Tümünü göster (${rows.length})`}
        </Button>
      )}
    </Card>
  );
}
