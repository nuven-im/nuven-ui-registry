import type { ReactNode } from 'react';

import { Container, Section } from '@/shared/ui/react/design-system';
import { ProductTile } from '@/shared/ui/react/product-tile';

/**
 * The opening of every inner page, in the home page's language: a breadcrumb,
 * then one white product tile with the kicker, the headline and a short lead.
 */
export function PageHero({
  breadcrumb,
  kicker,
  title,
  lead,
  actions,
}: {
  breadcrumb?: ReactNode;
  kicker?: ReactNode;
  title: ReactNode;
  lead?: ReactNode;
  actions?: ReactNode;
}) {
  return (
    <Section className="pt-4 pb-2.5">
      <Container className="flex flex-col gap-4">
        {breadcrumb}
        <ProductTile
          size="hero"
          headingLevel="h1"
          kicker={kicker}
          title={title}
          body={lead}
          actions={actions}
        />
      </Container>
    </Section>
  );
}
