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

## Colors

`c-<color>` (text), `c-bg-<color>` and `c-border-<color>` (border color only), where `<color>` is
`white`, `black` or `<hue>-<0..9>` from [Open Color](https://yeun.github.io/open-color/), such as
`blue-6`. Override a color by setting its variable after importing the stylesheet:

```css
:root {
  --c-blue-6: #0b5fff;
}
```

`src/styles/colors.css` is generated: `npm run generate:colors`.

## Develop

    npm install
    npm run dev           # showcase page
    npm run build
    npm run typecheck
    npm run lint
    npm run format:check
