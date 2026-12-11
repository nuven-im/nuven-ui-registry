import { DocsLink } from './docs-link';
import { cn } from '@/shared/lib/utils';

/** A page's large title, one quiet line under it, and an optional item on the right. */
export function PageHeader({
  title,
  description,
  aside,
  docs,
  className,
}: {
  title: string;
  description?: React.ReactNode;
  aside?: React.ReactNode;
  /** docs.nuven.im path explaining this page, e.g. "/business/istatistikler". */
  docs?: string;
  className?: string;
}) {
  return (
    <header
      className={cn(
        'flex flex-wrap items-end justify-between gap-4',
        className,
      )}
    >
      <div className="flex flex-col gap-1.5">
        <h1 className="font-sans text-3xl leading-tight font-semibold tracking-tight">
          {title}
        </h1>
        {description && (
          <p className="max-w-2xl text-base text-muted-foreground">
            {description}
          </p>
        )}
        {docs && <DocsLink to={docs} className="mt-1" />}
      </div>
      {aside}
    </header>
  );
}
