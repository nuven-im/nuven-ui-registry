// Fails when a project's shared UI differs from the registry:
//   node check.mjs <project dir>          (also served at https://ui.nuven.im/check.mjs)
// Every file under src/shared/ui/{primitives,react}, src/shared/hooks and src/shared/lib that
// is a registry item must match the registry's copy byte for byte (ignoring trailing
// whitespace), except the items the project's nuven-ui.json lists under "keep".
// Fix a failure with `node scripts/sync.mjs <project>` in nuven-ui-registry, or, when the
// project's version is the better one, move the change into the registry first.
import fs from 'node:fs';
import path from 'node:path';

const project = path.resolve(process.argv[2] ?? '.');
const BASE = process.env.NUVEN_UI_URL || 'https://ui.nuven.im';
const LOCAL = process.env.NUVEN_UI_DIR; // read public/r from a local registry checkout instead

const keepPath = path.join(project, 'nuven-ui.json');
const keep = new Set(
  fs.existsSync(keepPath)
    ? (JSON.parse(fs.readFileSync(keepPath, 'utf8')).keep ?? [])
    : [],
);

const item = async (name) => {
  if (LOCAL) {
    const f = path.join(LOCAL, 'public/r', `${name}.json`);
    return fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : null;
  }
  const res = await fetch(`${BASE}/r/${name}.json`);
  return res.ok ? res.json() : null;
};

// Both sides go through the project's own Prettier, so formatting alone never counts as drift.
let prettier = null;
try {
  prettier = await import(
    path.join(project, 'node_modules/prettier/index.mjs')
  );
} catch {
  /* no Prettier installed: compare as is */
}
const format = async (src, file) => {
  if (!prettier) return src;
  try {
    const options = (await prettier.resolveConfig(file)) ?? {};
    return await prettier.format(src, { ...options, filepath: file });
  } catch {
    return src;
  }
};
// shadcn drops a file's opening doc comment on install, so it is not compared.
const norm = (s) =>
  s
    .replace(/^\s*\/\*\*[\s\S]*?\*\/\s*/u, '')
    .replace(/\r\n/g, '\n')
    .replace(/[ \t]+$/gm, '')
    .trimEnd();
const drift = [];
let checked = 0;
for (const dir of [
  'src/shared/ui/primitives',
  'src/shared/ui/react',
  'src/shared/hooks',
  'src/shared/lib',
]) {
  const abs = path.join(project, dir);
  if (!fs.existsSync(abs)) continue;
  for (const f of fs.readdirSync(abs).sort()) {
    if (!/\.(tsx?|ts)$/.test(f)) continue;
    const name = f.replace(/\.(tsx?|ts)$/, '');
    if (keep.has(name)) continue;
    const it = await item(name);
    const file = it?.files?.find((x) => x.path.endsWith(`/${f}`));
    if (!file) continue;
    checked++;
    const local = path.join(abs, f);
    const [theirs, ours] = await Promise.all([
      format(file.content, local),
      format(fs.readFileSync(local, 'utf8'), local),
    ]);
    if (norm(theirs) !== norm(ours)) drift.push(`${dir}/${f}`);
  }
}
console.log(
  `${path.basename(project)}: ${checked} registry files checked, ${drift.length} differ`,
);
for (const d of drift) console.log(`  ✗ ${d}`);
if (drift.length) {
  console.log(
    '\nSync: node scripts/sync.mjs <project> (in nuven-ui-registry), or keep it in nuven-ui.json.',
  );
  process.exit(1);
}
