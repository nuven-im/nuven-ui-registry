import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(__dirname, '..');
const registry = JSON.parse(fs.readFileSync(path.join(root, 'registry.json'), 'utf8')) as {
  items: {
    name: string;
    description: string;
    files: { path: string }[];
    registryDependencies: string[];
  }[];
};
const names = new Set(registry.items.map((i) => i.name));

describe('registry.json', () => {
  it('points only at files that exist', () => {
    for (const item of registry.items)
      for (const f of item.files) expect(fs.existsSync(path.join(root, f.path))).toBe(true);
  });

  it('depends only on items it has', () => {
    for (const item of registry.items)
      for (const url of item.registryDependencies)
        expect(names).toContain(url.split('/').pop()!.replace(/\.json$/, ''));
  });

  it('describes every item', () => {
    for (const item of registry.items) expect(item.description).not.toBe('');
  });
});
