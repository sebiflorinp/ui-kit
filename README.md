# ui-kit

Personal design system for React and TypeScript projects.

[Showcase](https://sebiflorinp.github.io/ui-kit/)

## Install

In a React 19 project, pin a release tag:

    npm install github:sebiflorinp/ui-kit#v0.1.0

The package builds itself on install.
The repo is public, so no access setup is needed.

```ts
import { version } from 'ui-kit'
import 'ui-kit/styles.css' // all the kit's styles, once, at the app's entry
```

## Spacing

Classes `s-p-*`, `s-px-*`, `s-py-*`, `s-pt-*`, `s-pr-*`, `s-pb-*`, `s-pl-*`, the same with `m` for
margin, and `s-gap-*`. Steps: `0`, `xs`, `sm`, `md`, `lg`, `xl`, `2xl`. To change a step, override
`--space-<step>` on `:root`, after importing the stylesheet.

`src/styles/spacing.css` is generated: edit `scripts/generate-spacing.mjs`, then run
`npm run generate:spacing`.

## Develop

    npm install
    npm run dev           # showcase page
    npm run build
    npm run typecheck
    npm run lint
    npm run format:check
