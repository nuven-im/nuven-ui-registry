import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
export const BASE = (
  process.env.NEXT_PUBLIC_URL || 'https://ui.nuven.im'
).replace(/\/$/, '');

export type RegistryItem = {
  name: string;
  type: string;
  title: string;
  description: string;
  categories: string[];
  dependencies: string[];
  registryDependencies: string[];
  files: { path: string; type: string; target?: string }[];
};

/** The order and names of the sidebar sections. */
export const CATEGORIES: { key: string; title: string }[] = [
  { key: 'theme', title: 'Başlangıç' },
  { key: 'lib', title: 'Başlangıç' },
  { key: 'nuven', title: 'Panel bileşenleri' },
  { key: 'dashboard', title: 'Pano (dashboard)' },
  { key: 'charts', title: 'Grafikler ve istatistik' },
  { key: 'marketing', title: 'Pazarlama sayfaları' },
  { key: 'primitives', title: 'Temel bileşenler' },
  { key: 'hooks', title: 'Hook’lar' },
];

export function getItems(): RegistryItem[] {
  return (
    JSON.parse(fs.readFileSync(path.join(ROOT, 'registry.json'), 'utf8')) as {
      items: RegistryItem[];
    }
  ).items;
}

export const getItem = (name: string) =>
  getItems().find((i) => i.name === name);

export function getSource(item: RegistryItem) {
  return item.files.map((f) => ({
    path: f.target ?? f.path,
    code: fs.readFileSync(path.join(ROOT, f.path), 'utf8'),
  }));
}

/** Sidebar sections: Başlangıç first, then Nuven, primitives, hooks. */
export function getSections() {
  const items = getItems();
  const titles = [...new Set(CATEGORIES.map((c) => c.title))];
  return titles.map((title) => ({
    title,
    items: items
      .filter((i) =>
        CATEGORIES.some(
          (c) => c.title === title && i.categories.includes(c.key),
        ),
      )
      .map((i) => ({ name: i.name, title: i.title })),
  }));
}

export const installCommand = (name: string) =>
  `npx shadcn@latest add @nuven/${name}`;
