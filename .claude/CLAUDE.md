# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

NYSDS (New York State Design System) — a Lit 3 web components monorepo providing accessible (WCAG 2.2 AA) UI components, design tokens, and styles for NYS digital products. All components are prefixed with `nys-`.

## Commands

### Build
- `npm run build` — Root build: `tsc --emitDeclarationOnly && vite build`
- `npm run build:packages` — Build all packages in dependency order
- `npm run build:all` — Full production build (clean, lint, build, analyze, manifests)

### Test
- `npm run test` — Web Test Runner across 6 browser targets (Playwright)
- `npm run test:build` — Full build then test
- Per-package: `cd packages/nys-<name> && npm test`

### Lint & Dev
- `npm run lint` / `npm run lint:fix` — ESLint + Stylelint
- `npm run storybook` — Storybook on port 6006
- `npm run gen` — Scaffold a new component

## Testing

**Do not run tests yourself.** Instead, prompt the user to run tests to avoid unnecessary token consumption. When tests need to be run:
- Suggest the user run `npm run test` or the appropriate per-package test command
- Let the user decide whether to run tests and share the output if needed

## GitHub

**Never commit, push, or post to GitHub.** That covers commits, pull requests, issues, issue or PR comments and reviews. Developers commit and post their own work. Keep notes, drafts and question lists in a local file or a Claude Doc, and leave changes in the working tree.

## Architecture

### Monorepo Layout
- `packages/` — workspace packages (tokens, styles, nys-* components, mcp-server)
- `src/index.ts` — Barrel export of all components

### Foundation Packages (built first)
- **tokens** — Design tokens (DTCG format), outputs CSS variables
- **styles** — CSS variables, utility classes, themes; exports `nysds.min.css`

### Component Package Structure
Each `packages/nys-<name>/` contains:
- `src/nys-<name>.ts` — LitElement component
- `src/nys-<name>.scss` — Styles (CSS custom properties)
- `src/nys-<name>.test.ts` — Tests (Mocha, @open-wc/testing)
- `src/nys-<name>.stories.ts` — Storybook stories (generated; never edit by hand)
- `vite.config.js` — Extends root `defaultConfig`

### Stories are generated from JSDoc

Never edit `nys-<name>.stories.ts` by hand. Examples live only in `@example` blocks in the component's `.ts` JSDoc, so the same example is never kept in two places. After changing an `@example`, regenerate the stories:

```bash
npm run cem
node src/scripts/generate-stories.mjs nys-<name>
npx prettier --write packages/nys-<name>/src/nys-<name>.stories.ts
```

### Build Pipeline
Each package: `tsc --emitDeclarationOnly` → `vite build`. Package vite configs inherit `emptyOutDir: false` to preserve .d.ts files.

## Key Conventions

- Components extend `LitElement` from Lit 3
- Styles use design tokens from `@nysds/tokens`
- TypeScript strict mode
- CI runs on PRs to develop/main
- `nys-label` is for form components only. Elsewhere, render label/description text as plain markup in the component's own shadow DOM.

### Lifecycle: derive state in `willUpdate`

State computed from another reactive property goes in `willUpdate(changedProperties)`, never in `updated()` or `firstUpdated()`. Setting a reactive property after the render completed makes Lit schedule a second update and log a `change-in-update` warning (https://lit.dev/msg/change-in-update) — double work per change, and a source of flicker or update loops.

```ts
// Correct — derived before the render that consumes it
willUpdate(changedProperties: Map<string | number | symbol, unknown>) {
  if (changedProperties.has("value")) {
    this._selectedLabel = this._options.find((o) => o.value === this.value)?.label ?? "";
  }
}

// Wrong — lands after the render, forcing another one
updated(changedProperties: Map<string | number | symbol, unknown>) {
  if (changedProperties.has("value")) {
    this._selectedLabel = ...;
  }
}
```

Reserve `updated()`/`firstUpdated()` for work that genuinely needs the rendered DOM: measuring layout, syncing a native element, `ElementInternals` calls. Two follow-ons:

- **Reading slotted content:** do it from the slot's `@slotchange` handler, not `firstUpdated()`. `slotchange` fires outside the update cycle, so state set there is free — and the component then also handles content added later.
- **Post-render measurement** that must set state (e.g. flipping a dropdown above the input) goes inside `this.updateComplete.then(...)` so the write lands after the cycle closes.

A field that `render()` never reads does not need `@state` — a plain private field avoids scheduling updates at all.

### CSS Custom Property Naming

Private custom properties are named `--_nys-<component>-<property-name>--<delimiter>` — the CSS property name comes first, and any variant/part qualifier is appended after a double dash.

```scss
// Correct
--_nys-processlistitem-font-size--description;
--_nys-processlist-color--step;
--_nys-processlistitem-padding-top; // unqualified: no suffix needed

// Wrong
--_nys-processlistitem-description-font-size;
--_nys-processlist-step-color;
```

This applies to declarations and to variant override blocks in light-DOM stylesheets.

## MCP Server

Located at `packages/mcp-server/`. Exposes components, tokens, and docs to AI assistants.

- **Package:** `@nysds/mcp-server`
- **Data source:** `dist/custom-elements.json` (generated by `npm run cem`)
- **Build:** `npm run build --workspace=packages/mcp-server`
- **Test:** `npx @modelcontextprotocol/inspector packages/mcp-server/dist/index.js`
- **Implementation plan:** See `PRD.md`
