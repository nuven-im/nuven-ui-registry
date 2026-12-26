// Writes registry.json from the source files, so the registry and the site never drift:
// every file under src/shared/ui (and the hooks, utils and theme) becomes an item, with its
// npm packages and the other Nuven items it imports worked out from its imports.
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const BASE = (process.env.NEXT_PUBLIC_URL || 'https://ui.nuven.im').replace(
  /\/$/,
  '',
);
const rel = (p) => path.relative(ROOT, p).split(path.sep).join('/');
const read = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8');
const META = JSON.parse(read('src/registry/meta.json'));

/** Short descriptions shown on the site; the first comment in a file is used otherwise. */
const describe = (src) => {
  const m = src.match(/\/\*\*\s*([\s\S]*?)\*\//);
  return m
    ? m[1]
        .replace(/^\s*\*\s?/gm, '')
        .replace(/\s+/g, ' ')
        .trim()
    : '';
};

const groups = [
  {
    dir: 'src/shared/ui/primitives',
    type: 'registry:ui',
    category: 'primitives',
  },
  {
    dir: 'src/shared/ui/react',
    type: 'registry:component',
    category: 'nuven',
    target: true,
  },
  { dir: 'src/shared/hooks', type: 'registry:hook', category: 'hooks' },
  { dir: 'src/shared/lib', type: 'registry:lib', category: 'lib' },
];

const items = [];
const byFile = new Map();

for (const g of groups) {
  for (const f of fs.readdirSync(path.join(ROOT, g.dir)).sort()) {
    if (!/\.(tsx?|ts)$/.test(f)) continue;
    const name = f.replace(/\.(tsx?|ts)$/, '');
    const file = `${g.dir}/${f}`;
    byFile.set(file.replace(/\.(tsx?|ts)$/, ''), name);
    items.push({ name, file, ...g });
  }
}

const PKG_ROOT = (spec) =>
  spec.startsWith('@')
    ? spec.split('/').slice(0, 2).join('/')
    : spec.split('/')[0];
const pkg = JSON.parse(read('package.json'));
const versions = { ...pkg.dependencies };
const BUILTIN = new Set(['react', 'react-dom', 'next']);

const GROUPS = {
  marketing: [
    'dither-veil',
    'glass-header',
    'live-chat',
    'marquee',
    'mini-card',
    'nav-link',
    'page-hero',
    'phones-hero',
    'product-tile',
    'redacted-text',
    'tile-glyph',
    'accent',
    'kicker',
    'lead',
    'heading',
    'section-header',
    'cell-grid',
    'language-menu',
    'wordmark',
  ],
  dashboard: [
    'top-nav',
    'product-switcher',
    'widget-card',
    'funnel-bars',
    'meter-list',
    'dot-columns',
    'step-line',
    'insight-card',
    'delta-pill',
  ],
  panel: [
    'command-palette',
    'photo-picker',
    'list-page',
    'detail-page',
    'inbox-list',
    'status-pill',
    'data-state',
  ],
  charts: [
    'area-chart',
    'breakdown-bars',
    'daily-bars',
    'metric-tabs-card',
    'top-list-card',
    'stat-tile',
  ],
};
const groupOf = (name, fallback) =>
  Object.entries(GROUPS).find(([, list]) => list.includes(name))?.[0] ??
  fallback;

const out = items.map((it) => {
  const src = read(it.file);
  const deps = new Set();
  const reg = new Set(it.name === 'utils' ? [] : ['utils']);
  for (const [, spec] of src.matchAll(/from '([^']+)'/g)) {
    if (spec.startsWith('@/')) {
      const target = 'src/' + spec.slice(2);
      const name = byFile.get(target);
      if (name && name !== it.name) reg.add(name);
    } else if (spec.startsWith('.')) {
      const target = rel(
        path.resolve(path.dirname(path.join(ROOT, it.file)), spec),
      );
      const name = byFile.get(target);
      if (name && name !== it.name) reg.add(name);
    } else {
      const root = PKG_ROOT(spec);
      if (!BUILTIN.has(root))
        deps.add(versions[root] ? `${root}@${versions[root]}` : root);
    }
  }
  const f = { path: it.file, type: it.type };
  if (it.target) f.target = it.file;
  return {
    name: it.name,
    type: it.type,
    title: it.name.replace(
      /(^|-)(\w)/g,
      (_, s, c) => (s ? ' ' : '') + c.toUpperCase(),
    ),
    description: META[it.name] ?? describe(src),
    categories: [groupOf(it.name, it.category)],
    dependencies: [...deps].sort(),
    registryDependencies: [...reg].sort().map((n) => `${BASE}/r/${n}.json`),
    files: [f],
  };
});

out.unshift({
  name: 'theme',
  type: 'registry:file',
  title: 'Theme',
  description: META.theme,
  categories: ['theme'],
  dependencies: ['tailwindcss-animate', 'tailwindcss-radix'],
  registryDependencies: [],
  files: [
    {
      path: 'src/styles/themes.css',
      type: 'registry:file',
      target: 'src/styles/themes.css',
    },
    {
      path: 'tailwind.config.ts',
      type: 'registry:file',
      target: '~/tailwind.config.ts',
    },
  ],
});
// Primitives don't depend on utils by name when they never import it.
for (const o of out) {
  if (!read(o.files[0].path).includes('@/shared/lib/utils'))
    o.registryDependencies = o.registryDependencies.filter(
      (u) => !u.endsWith('/utils.json'),
    );
}

fs.writeFileSync(
  path.join(ROOT, 'registry.json'),
  JSON.stringify(
    {
      $schema: 'https://ui.shadcn.com/schema/registry.json',
      name: 'nuven',
      homepage: BASE,
      items: out,
    },
    null,
    2,
  ) + '\n',
);
console.log(`registry.json: ${out.length} items`);
