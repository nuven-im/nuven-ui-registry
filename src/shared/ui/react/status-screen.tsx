import { cn } from '@/shared/lib/utils';
import { Spinner } from '@/shared/ui/primitives/spinner';
import { Container, Section } from '@/shared/ui/react/design-system';
import { Mark } from '@/shared/ui/react/mark';

/** A whole-page message in the middle of the screen: a title, a line and actions. */
export function StatusScreen({
  title,
  description,
  actions,
  className,
}: {
  title: React.ReactNode;
  description?: React.ReactNode;
  actions?: React.ReactNode;
  className?: string;
}) {
  return (
    <main className={cn('flex min-h-svh flex-col justify-center', className)}>
      <Section className="py-12">
        <Container className="flex flex-col items-center gap-4 text-center">
          <h1 className="text-xl font-bold tracking-tight">{title}</h1>
          {description && (
            <p className="max-w-md text-sm text-muted-foreground">
              {description}
            </p>
          )}
          {actions && (
            <div className="flex flex-wrap justify-center gap-3">{actions}</div>
          )}
        </Container>
      </Section>
    </main>
  );
}

/**
 * The page while it gets ready (signing in from another Nuven panel, opening a company):
 * the logo and a spinner, so no half-ready page shows first.
 */
export function LoadingScreen({ label = 'Yükleniyor…' }: { label?: string }) {
  return (
    <main
      className="flex min-h-svh flex-col items-center justify-center gap-6"
      aria-busy="true"
    >
      <Mark className="size-12" />
      <span className="flex items-center gap-2 text-sm text-muted-foreground">
        <Spinner className="size-4" />
        {label}
      </span>
    </main>
  );
}
