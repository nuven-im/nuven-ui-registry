'use client';

import {
  ArrowRight,
  CornerDownLeft,
  type LucideIcon,
  Search,
} from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useEffect, useMemo, useRef, useState, useTransition } from 'react';

import { cn } from '@/shared/lib/utils';
import { Button } from '@/shared/ui/primitives/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '@/shared/ui/primitives/dialog';
import { Input } from '@/shared/ui/primitives/input';

/** One result: a page, a record, an action. Rows are grouped by `group`, in order. */
export type CommandItem = {
  key: string;
  group: string;
  label: string;
  hint?: string;
  href: string;
  icon: LucideIcon;
};
type Row = CommandItem;

/** Lowercase without Turkish dots and accents, so "sirket" finds "Şirketler". */
const fold = (s: string) =>
  s
    .toLocaleLowerCase('tr')
    .replace(/ı/gu, 'i')
    .normalize('NFD')
    .replace(/\p{M}/gu, '');

/**
 * ⌘K / Ctrl+K search for a panel: its pages (filtered as you type, accents ignored), records
 * from `search` (called a moment after typing stops, from 2 characters) and instant rows from
 * `instant` (e.g. "open this ID" when a number is pasted). Arrow keys move, Enter opens.
 * Renders its own "Ara ⌘K" button for the top bar.
 */
export function CommandPalette({
  pages,
  search,
  instant,
  placeholder = 'Ara…',
  description = 'Bir sayfa ya da kayıt adı yaz.',
}: {
  pages: CommandItem[];
  search?: (query: string) => Promise<CommandItem[]>;
  instant?: (query: string) => CommandItem[];
  placeholder?: string;
  description?: string;
}) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [hits, setHits] = useState<Row[]>([]);
  const [active, setActive] = useState(0);
  const [pending, startTransition] = useTransition();
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Companies and partners come from the API, a moment after typing stops.
  useEffect(() => {
    const q = query.trim();
    if (!search || q.length < 2) return;
    const timer = window.setTimeout(() => {
      startTransition(async () => {
        const r = await search(q).catch(() => null);
        if (!r) return;
        setActive(0);
        setHits(r);
      });
    }, 250);
    return () => window.clearTimeout(timer);
  }, [query, search]);

  const rows = useMemo(() => {
    const q = fold(query.trim());
    const matched = q
      ? pages.filter((p) => fold(`${p.label} ${p.hint ?? ''}`).includes(q))
      : pages;
    return [
      ...(instant ? instant(query) : []),
      ...matched.slice(0, q ? 8 : 30),
      ...(query.trim().length >= 2 ? hits : []),
    ];
  }, [query, hits, pages, instant]);

  useEffect(() => {
    listRef.current
      ?.querySelector(`[data-index="${active}"]`)
      ?.scrollIntoView({ block: 'nearest' });
  }, [active]);

  const go = (row: Row | undefined) => {
    if (!row) return;
    setOpen(false);
    setQuery('');
    router.push(row.href);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActive((i) => Math.min(i + 1, rows.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((i) => Math.max(i - 1, 0));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      go(rows[active]);
    }
  };

  return (
    <>
      <Button
        type="button"
        variant="soft"
        shape="rounded"
        onClick={() => setOpen(true)}
        className="h-11 w-11 shrink-0 justify-center gap-2.5 rounded-full bg-card px-0 text-muted-foreground shadow-sm ring-1 ring-border hover:bg-card hover:text-foreground 2xl:w-72 2xl:justify-start 2xl:px-4"
      >
        <Search className="size-4 shrink-0" aria-hidden />
        <span className="flex-1 truncate text-start max-2xl:sr-only">
          {placeholder}
        </span>
        <kbd className="rounded-md bg-muted px-1.5 py-0.5 font-sans text-xs text-muted-foreground max-2xl:hidden">
          ⌘K
        </kbd>
      </Button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="gap-0 overflow-hidden rounded-[2rem] border-0 p-0 shadow-2xl sm:top-[12%] sm:max-w-2xl sm:translate-y-0 [&>button]:hidden">
          <DialogTitle className="sr-only">Ara</DialogTitle>
          <DialogDescription className="sr-only">
            {description}
          </DialogDescription>
          <div className="p-3 pb-0">
            <div className="flex items-center gap-3 rounded-full bg-muted px-5 focus-within:ring-2 focus-within:ring-primary">
              <Search
                className="size-5 shrink-0 text-muted-foreground"
                aria-hidden
              />
              <Input
                autoFocus
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActive(0);
                }}
                onKeyDown={onKeyDown}
                placeholder={placeholder}
                aria-label="Ara"
                className="h-14 rounded-none border-0 bg-transparent px-0 text-base focus:border-transparent focus:ring-0 md:text-base"
              />
              {pending && (
                <span className="shrink-0 text-xs text-muted-foreground">
                  Aranıyor…
                </span>
              )}
            </div>
          </div>
          <div
            ref={listRef}
            role="listbox"
            className="max-h-[min(60vh,32rem)] overflow-y-auto p-3"
          >
            {rows.length === 0 ? (
              <p className="px-3 py-10 text-center text-sm text-muted-foreground">
                {pending ? 'Aranıyor…' : 'Sonuç yok.'}
              </p>
            ) : (
              rows.map((row, i) => (
                <div key={row.key}>
                  {row.group !== rows[i - 1]?.group && (
                    <p className="px-3 pt-4 pb-2 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                      {row.group}
                    </p>
                  )}
                  <Button
                    type="button"
                    variant="ghost"
                    role="option"
                    aria-selected={i === active}
                    data-index={i}
                    onMouseMove={() => setActive(i)}
                    onClick={() => go(row)}
                    className={cn(
                      'h-auto w-full justify-start gap-3.5 rounded-2xl px-2.5 py-2 text-left text-[15px] text-foreground hover:bg-transparent hover:text-foreground active:scale-100',
                      i === active &&
                        'bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground',
                    )}
                  >
                    <span
                      className={cn(
                        'flex size-10 shrink-0 items-center justify-center rounded-xl',
                        i === active
                          ? 'bg-primary-foreground text-primary'
                          : 'bg-secondary text-foreground',
                      )}
                    >
                      <row.icon className="size-[18px]" aria-hidden />
                    </span>
                    <span className="min-w-0 flex-1 truncate font-medium">
                      {row.label}
                    </span>
                    {row.hint && (
                      <span
                        className={cn(
                          'truncate rounded-full px-2.5 py-1 text-xs',
                          i === active
                            ? 'bg-primary-foreground text-primary'
                            : 'bg-muted text-muted-foreground',
                        )}
                      >
                        {row.hint}
                      </span>
                    )}
                    {i === active ? (
                      <CornerDownLeft className="size-4 shrink-0" aria-hidden />
                    ) : (
                      <ArrowRight
                        className="size-4 shrink-0 opacity-0"
                        aria-hidden
                      />
                    )}
                  </Button>
                </div>
              ))
            )}
          </div>
          <div className="flex gap-5 bg-muted px-6 py-3.5 text-xs text-muted-foreground">
            {[
              ['↑↓', 'seç'],
              ['↵', 'aç'],
              ['esc', 'kapat'],
            ].map(([k, l]) => (
              <span key={l} className="flex items-center gap-1.5">
                <kbd className="rounded-md bg-card px-1.5 py-0.5 font-sans font-medium text-foreground shadow-sm">
                  {k}
                </kbd>
                {l}
              </span>
            ))}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
