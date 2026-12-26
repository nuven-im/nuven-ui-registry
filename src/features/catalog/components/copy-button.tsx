'use client';

import { Check, Copy } from 'lucide-react';
import { useState } from 'react';

import { Button } from '@/shared/ui/primitives/button';

/** Copies `text`; shows a tick for a moment. */
export function CopyButton({
  text,
  label = 'Kopyala',
}: {
  text: string;
  label?: string;
}) {
  const [done, setDone] = useState(false);
  return (
    <Button
      type="button"
      size="sm"
      variant={done ? 'secondary' : 'default'}
      onClick={() => {
        void navigator.clipboard.writeText(text);
        setDone(true);
        setTimeout(() => setDone(false), 1500);
      }}
    >
      {done ? <Check /> : <Copy />}
      {done ? 'Kopyalandı' : label}
    </Button>
  );
}

/** A dark code block with a copy button. */
export function CodeBlock({ code, title }: { code: string; title?: string }) {
  return (
    <div className="overflow-hidden rounded-2xl bg-foreground text-background">
      <div className="flex items-center justify-between gap-3 px-4 pt-3">
        <span className="truncate font-mono text-xs opacity-70">{title}</span>
        <CopyButton text={code} />
      </div>
      <pre className="max-h-[32rem] overflow-auto p-4 font-mono text-[13px] leading-relaxed">
        <code>{code}</code>
      </pre>
    </div>
  );
}
