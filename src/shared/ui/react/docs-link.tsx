import { BookOpen } from 'lucide-react';

import { cn } from '@/shared/lib/utils';

const DOCS = 'https://docs.nuven.im';

/** "How does this work?": opens the matching docs.nuven.im page (path + optional #heading) in a new tab. */
export function DocsLink({
  to,
  label = 'Nasıl kullanılır?',
  className,
}: {
  to: string;
  label?: string;
  className?: string;
}) {
  return (
    <a
      href={`${DOCS}${to}`}
      target="_blank"
      rel="noopener"
      className={cn(
        'inline-flex w-fit shrink-0 items-center gap-1.5 text-sm font-medium text-primary underline-offset-4 hover:underline',
        className,
      )}
    >
      <BookOpen className="size-4" aria-hidden />
      {label}
    </a>
  );
}
