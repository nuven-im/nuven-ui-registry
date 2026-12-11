'use client';

import { CircleAlert, CircleCheck, Info } from 'lucide-react';
import { useSyncExternalStore } from 'react';

import { cn } from '@/shared/lib/utils';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/shared/ui/primitives/alert-dialog';

/**
 * Feedback for the user, always as an alert dialog (never a toast).
 *
 *   notify.success('Kaydedildi.')
 *   notify.error(err.message)
 *   notify.info('Sohbeti başka biri üstlendi.', { title: 'Sohbet alındı' })
 *
 * Messages queue up and show one at a time; mount <NotifyHost /> once in the root layout.
 */
type Kind = 'success' | 'error' | 'info';
type Notice = { id: number; kind: Kind; title: string; body?: string };

const DEFAULT_TITLE: Record<Kind, string> = {
  success: 'Tamam',
  error: 'Bir sorun oluştu',
  info: 'Bilgi',
};

let queue: Notice[] = [];
let nextId = 0;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

/** "Kaydedildi. Değişiklikler…" → title "Kaydedildi", body "Değişiklikler…". */
function split(kind: Kind, message: string): Pick<Notice, 'title' | 'body'> {
  const text = message.trim();
  if (kind === 'error') return { title: DEFAULT_TITLE.error, body: text };
  const m = /^([^]{2,60}?[.!?])\s+([^]+)$/u.exec(text);
  if (m) return { title: m[1].replace(/\.$/u, ''), body: m[2] };
  return { title: text.replace(/\.$/u, '') || DEFAULT_TITLE[kind] };
}

const push =
  (kind: Kind) =>
  (message: string, opts: { title?: string } = {}) => {
    const n = opts.title
      ? { title: opts.title, body: message }
      : split(kind, message);
    // The same message twice in a row (e.g. a failing poll) shows once.
    const last = queue[queue.length - 1];
    if (
      last &&
      last.kind === kind &&
      last.title === n.title &&
      last.body === n.body
    )
      return;
    queue = [...queue, { id: ++nextId, kind, ...n }];
    emit();
  };

export const notify = {
  success: push('success'),
  error: push('error'),
  info: push('info'),
};

const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => listeners.delete(l);
};

const ICON = { success: CircleCheck, error: CircleAlert, info: Info };

export function NotifyHost() {
  const current = useSyncExternalStore(
    subscribe,
    () => queue[0] ?? null,
    () => null,
  );
  const dismiss = () => {
    queue = queue.slice(1);
    emit();
  };
  const Icon = current ? ICON[current.kind] : Info;
  return (
    <AlertDialog open={!!current} onOpenChange={(o) => !o && dismiss()}>
      {current && (
        <AlertDialogContent key={current.id} className="max-w-sm">
          <AlertDialogHeader className="items-center text-center sm:items-center sm:text-center">
            <span
              className={cn(
                'mb-1 flex size-12 items-center justify-center rounded-full',
                current.kind === 'error'
                  ? 'bg-destructive text-destructive-foreground'
                  : 'bg-primary text-primary-foreground',
              )}
            >
              <Icon className="size-6" />
            </span>
            <AlertDialogTitle>{current.title}</AlertDialogTitle>
            {current.body ? (
              <AlertDialogDescription>{current.body}</AlertDialogDescription>
            ) : (
              <AlertDialogDescription className="sr-only">
                {current.title}
              </AlertDialogDescription>
            )}
          </AlertDialogHeader>
          <AlertDialogFooter className="sm:justify-center">
            <AlertDialogAction className="w-full sm:w-full" onClick={dismiss}>
              Tamam
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      )}
    </AlertDialog>
  );
}
