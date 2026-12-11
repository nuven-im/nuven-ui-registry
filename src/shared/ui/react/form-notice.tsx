import { CircleAlert, CircleCheck } from 'lucide-react';

import { cn } from '@/shared/lib/utils';

/** A one-line result under a form: green when it worked, red when it didn't. */
export function FormNotice({
  tone,
  children,
  className,
}: {
  tone: 'success' | 'error';
  children: React.ReactNode;
  className?: string;
}) {
  const Icon = tone === 'success' ? CircleCheck : CircleAlert;
  return (
    <p
      role={tone === 'error' ? 'alert' : 'status'}
      className={cn(
        'flex items-start gap-2 text-sm',
        tone === 'success' ? 'text-primary' : 'text-destructive',
        className,
      )}
    >
      <Icon className="mt-0.5 size-4 shrink-0" aria-hidden />
      <span>{children}</span>
    </p>
  );
}
