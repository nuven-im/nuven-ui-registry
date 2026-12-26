// Connects a Nuven project to the registry and brings its shared UI up to date:
//   node scripts/sync.mjs ../nuven-live-chat-website [--dry]
// 1. adds "@nuven" to the project's components.json registries;
// 2. finds every file under src/shared/ui/{primitives,react}, src/shared/hooks and
//    src/shared/lib/utils.ts that is also a registry item;
// 3. runs `shadcn add @nuven/<those> --overwrite`, so they match the registry exactly.
// Files the project has that the registry doesn't are left alone, and so are the items a
// project lists in its own nuven-ui.json as site-specific: { "keep": ["surface", …] }.
// A second copy of the UI under another alias (Business keeps its panel in src/panel) is
// listed as { "mirrors": [{ "dir": "src/panel", "alias": "@/panel" }] }: its files that are
// registry items are rewritten from the registry with "@/shared/" imports pointed at it.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const [, , target, flag] = process.argv;
if (!target)
  throw new Error('usage: node scripts/sync.mjs <project dir> [--dry]');
const project = path.resolve(target);
const BASE = process.env.NUVEN_UI_URL || 'https://ui.nuven.im';

const registry = JSON.parse(
  fs.readFileSync(
    path.join(import.meta.dirname, '..', 'registry.json'),
    'utf8',
  ),
);
const names = new Set(registry.items.map((i) => i.name));

const cfgPath = path.join(project, 'components.json');
const cfg = JSON.parse(fs.readFileSync(cfgPath, 'utf8'));
cfg.registries = { ...cfg.registries, '@nuven': `${BASE}/r/{name}.json` };
if (flag !== '--dry')
  fs.writeFileSync(cfgPath, JSON.stringify(cfg, null, 2) + '\n');

const found = new Set();
for (const dir of [
  'src/shared/ui/primitives',
  'src/shared/ui/react',
  'src/shared/hooks',
]) {
  const abs = path.join(project, dir);
  if (!fs.existsSync(abs)) continue;
  for (const f of fs.readdirSync(abs)) {
    const n = f.replace(/\.(tsx|ts)$/, '');
    if (names.has(n)) found.add(n);
  }
}
const libDir = path.join(project, 'src/shared/lib');
if (fs.existsSync(libDir))
  for (const f of fs.readdirSync(libDir)) {
    const n = f.replace(/\.ts$/, '');
    if (f.endsWith('.ts') && names.has(n)) found.add(n);
  }

// The theme (themes.css + tailwind.config.ts) comes along when the project has one.
if (fs.existsSync(path.join(project, 'src/styles/themes.css')))
  found.add('theme');

const keepPath = path.join(project, 'nuven-ui.json');
const keep = new Set(
  fs.existsSync(keepPath)
    ? (JSON.parse(fs.readFileSync(keepPath, 'utf8')).keep ?? [])
    : [],
);
for (const n of keep) found.delete(n);

const list = [...found].sort();
console.log(
  `${path.basename(project)}: ${list.length} items` +
    (keep.size ? ` (kept: ${[...keep].join(', ')})` : '') +
    `\n${list.join(' ')}`,
);
if (flag === '--dry' || !list.length) process.exit(0);
// Kept items can still arrive as another item's dependency; put them back afterwards.
const keptFiles = new Map();
for (const n of keep)
  for (const dir of [
    'src/shared/ui/primitives',
    'src/shared/ui/react',
    'src/shared/hooks',
  ])
    for (const ext of ['.tsx', '.ts']) {
      const f = path.join(project, dir, n + ext);
      if (fs.existsSync(f)) keptFiles.set(f, fs.readFileSync(f));
    }
execFileSync(
  'npx',
  [
    'shadcn@latest',
    'add',
    ...list.map((n) => `@nuven/${n}`),
    '--overwrite',
    '--yes',
  ],
  { cwd: project, stdio: 'inherit' },
);
for (const [f, buf] of keptFiles) fs.writeFileSync(f, buf);

const mirrors = fs.existsSync(keepPath)
  ? (JSON.parse(fs.readFileSync(keepPath, 'utf8')).mirrors ?? [])
  : [];
for (const m of mirrors) {
  const map = [
    ['ui/primitives', 'registry:ui'],
    ['ui/react', 'registry:component'],
    ['hooks', 'registry:hook'],
  ];
  let n = 0;
  for (const [sub] of map) {
    const dir = path.join(project, m.dir, sub);
    if (!fs.existsSync(dir)) continue;
    for (const f of fs.readdirSync(dir)) {
      const name = f.replace(/\.(tsx|ts)$/, '');
      if (!names.has(name)) continue;
      const res = await fetch(`${BASE}/r/${name}.json`);
      if (!res.ok) throw new Error(`${name}: ${res.status}`);
      const item = await res.json();
      const content = item.files[0].content.replaceAll(
        "'@/shared/",
        `'${m.alias}/`,
      );
      fs.writeFileSync(path.join(dir, f), content);
      n++;
    }
  }
  console.log(`${m.dir}: ${n} files from the registry`);
}
