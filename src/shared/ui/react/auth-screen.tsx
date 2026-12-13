import { Container, Section } from '@/shared/ui/react/design-system';
import { Mark } from '@/shared/ui/react/mark';
import { Surface } from '@/shared/ui/react/surface';

/** The sign-in page of a Nuven panel: logo, title, a line, and the form under them. */
export function AuthScreen({
  title,
  description,
  children,
}: {
  title: React.ReactNode;
  description?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <main className="flex min-h-dvh flex-col justify-center">
      <Section className="py-12">
        <Container className="max-w-sm">
          <Surface className="flex flex-col p-7 sm:p-8">
            <Mark className="mb-6 size-12" />
            <h1 className="mb-2 font-sans text-3xl font-semibold tracking-tight">
              {title}
            </h1>
            {description && (
              <p className="mb-8 text-sm text-muted-foreground">
                {description}
              </p>
            )}
            {children}
          </Surface>
        </Container>
      </Section>
    </main>
  );
}
