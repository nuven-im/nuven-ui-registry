'use client';

import { DEMOS } from '@/registry/demos';
import { NotifyHost } from '@/shared/ui/react/notify';

/** The live example of one item, on the grey page colour; nothing when it has none. */
export function Demo({ name }: { name: string }) {
  const Render = DEMOS[name];
  if (!Render) return null;
  return (
    <div className="flex min-h-56 items-center justify-center rounded-2xl bg-background p-6 sm:p-10">
      <Render />
      <NotifyHost />
    </div>
  );
}

