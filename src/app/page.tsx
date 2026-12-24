import { ArrowRight, Blocks, Megaphone, Palette, Puzzle } from 'lucide-react';
import Link from 'next/link';

import { CodeBlock } from '@/features/catalog/components/copy-button';
import { BASE, getItems } from '@/features/catalog/services/registry.service';
import { Card } from '@/shared/ui/primitives/card';
import { IconTile } from '@/shared/ui/react/icon-tile';
import { PageHeader } from '@/shared/ui/react/page-header';

const CONFIG = `"registries": {
  "@nuven": "${BASE}/r/{name}.json"
}`;

const STEPS = `# Tema (renkler, Poppins, beyaz sidebar)
npx shadcn@latest add @nuven/theme

# Bir bileşen ve bağımlı olduğu her şey
npx shadcn@latest add @nuven/date-picker

# Güncellemek: aynı komut, --overwrite ile
npx shadcn@latest add @nuven/button --overwrite`;

export default function Home() {
  const items = getItems();
  const count = (c: string) =>
    items.filter((i) => i.categories.includes(c)).length;
  const cards = [
    {
      icon: Puzzle,
      title: 'Panel bileşenleri',
      n: count('nuven') + count('charts'),
      href: '/components/page-header',
    },
    {
      icon: Megaphone,
      title: 'Pazarlama sayfaları',
      n: count('marketing'),
      href: '/components/product-tile',
    },
    {
      icon: Blocks,
      title: 'Temel bileşenler',
      n: count('primitives'),
      href: '/components/button',
    },
    { icon: Palette, title: 'Tema', n: 1, href: '/components/theme' },
  ];
  return (
    <div className="flex flex-col gap-10">
      <PageHeader
        title="Nuven UI"
        description="Nuven sitelerinin ve panellerinin ortak bileşenleri. Bir bileşeni burada düzelt, her projede tek komutla güncelle."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((c) => (
          <Card
            key={c.title}
            asChild
            className="group gap-3 rounded-2xl border-0 p-6 transition-colors hover:bg-primary hover:text-primary-foreground"
          >
            <Link href={c.href}>
              <IconTile className="group-hover:bg-primary-foreground group-hover:text-primary">
                <c.icon className="size-5" aria-hidden />
              </IconTile>
              <span className="mt-1 font-sans text-lg font-semibold">
                {c.title}
              </span>
              <span className="flex items-center gap-1 text-sm font-medium">
                {c.n} öğe <ArrowRight className="size-4" aria-hidden />
              </span>
            </Link>
          </Card>
        ))}
      </div>

      <section className="flex flex-col gap-4">
        <h2 className="font-sans text-2xl font-semibold tracking-tight">
          1. Registry’yi tanıt
        </h2>
        <p className="text-muted-foreground">
          Projenin{' '}
          <code className="rounded-md bg-card px-1.5 py-0.5 text-sm">
            components.json
          </code>{' '}
          dosyasına ekle:
        </p>
        <CodeBlock code={CONFIG} title="components.json" />
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="font-sans text-2xl font-semibold tracking-tight">
          2. Bileşen ekle veya güncelle
        </h2>
        <p className="text-muted-foreground">
          Dosyalar her projede aynı yere gider:{' '}
          <code className="rounded-md bg-card px-1.5 py-0.5 text-sm">
            src/shared/ui/primitives
          </code>{' '}
          ve{' '}
          <code className="rounded-md bg-card px-1.5 py-0.5 text-sm">
            src/shared/ui/react
          </code>
          . Bağımlı bileşenler ve npm paketleri kendiliğinden gelir.
        </p>
        <CodeBlock code={STEPS} title="terminal" />
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="font-sans text-2xl font-semibold tracking-tight">
          Kurallar
        </h2>
        <ul className="list-disc space-y-1.5 ps-5 text-muted-foreground">
          <li>
            Bileşenler yalnızca bu repoda değişir; projelerde elle düzenleme
            yapılmaz.
          </li>
          <li>
            Native kontrol yok: tarih için DatePicker, sayı için NumberField,
            seçim için Select.
          </li>
          <li>
            Sidebar her zaman beyaz; gri sayfada beyaz, beyaz kartta gri
            alanlar.
          </li>
          <li>Primary zemin üstünde yazı her zaman primary-foreground.</li>
        </ul>
      </section>
    </div>
  );
}
