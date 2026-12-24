import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { CodeBlock } from '@/features/catalog/components/copy-button';
import { Demo } from '@/features/catalog/components/demo';
import {
  getItem,
  getItems,
  getSource,
  installCommand,
} from '@/features/catalog/services/registry.service';
import { Badge } from '@/shared/ui/primitives/badge';
import { PageHeader } from '@/shared/ui/react/page-header';

type Props = { params: Promise<{ name: string }> };

export const dynamicParams = false;
export const generateStaticParams = () =>
  getItems().map((i) => ({ name: i.name }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const item = getItem((await params).name);
  return item ? { title: item.title, description: item.description } : {};
}

export default async function ItemPage({ params }: Props) {
  const item = getItem((await params).name);
  if (!item) notFound();
  const deps = item.registryDependencies.map((u) =>
    u
      .split('/')
      .pop()!
      .replace(/\.json$/, ''),
  );
  return (
    <div className="flex flex-col gap-8">
      <PageHeader title={item.title} description={item.description} />
      <Demo name={item.name} />

      <section className="flex flex-col gap-3">
        <h2 className="font-sans text-xl font-semibold tracking-tight">
          Kurulum
        </h2>
        <CodeBlock code={installCommand(item.name)} title="terminal" />
        {(deps.length > 0 || item.dependencies.length > 0) && (
          <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
            <span>Birlikte gelir:</span>
            {deps.map((d) => (
              <Link key={d} href={`/components/${d}`}>
                <Badge
                  variant="outline"
                  className="hover:border-primary hover:text-primary"
                >
                  @nuven/{d}
                </Badge>
              </Link>
            ))}
            {item.dependencies.map((d) => (
              <Badge key={d} variant="secondary">
                {d.replace(/@\^?[\d.]+$/, '')}
              </Badge>
            ))}
          </div>
        )}
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="font-sans text-xl font-semibold tracking-tight">Kod</h2>
        {getSource(item).map((f) => (
          <CodeBlock key={f.path} code={f.code} title={f.path} />
        ))}
      </section>
    </div>
  );
}
