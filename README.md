# Nuven UI registry

The shared components of every Nuven site and panel, served as a
[shadcn registry](https://ui.shadcn.com/docs/registry) at **https://ui.nuven.im**.

## Use it in a project

Add to `components.json`:

```json
"registries": {
  "@nuven": "https://ui.nuven.im/r/{name}.json"
}
```

```sh
npx shadcn@latest add @nuven/theme              # colours, Poppins, white sidebar
npx shadcn@latest add @nuven/date-picker        # a component and everything it needs
npx shadcn@latest add @nuven/button --overwrite # update after a change here
```

Files land where every Nuven project keeps them: `src/shared/ui/primitives`,
`src/shared/ui/react`, `src/shared/hooks`, `src/shared/lib`.

## Change a component

1. Edit it under `src/shared/ui/…` (the site shows it live at `/components/<name>`).
2. Add a description to `src/registry/meta.json` and a demo to `src/registry/demos.tsx` for new items.
3. `npm run build` regenerates `registry.json` and `public/r/*.json` from the sources.
4. Push; Railway deploys. Then run the `add … --overwrite` command in each project.
