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

## Base reset

`ui-kit/styles.css` also resets the page: `border-box` sizing, no margins on the body, headings,
paragraphs and figures, the sans font at `md` size with line height 1.5 in dark gray on white,
inherited fonts in form controls, and images no wider than their container. Its selectors have no
specificity (`::before` and `::after` aside), so any class overrides it.

## Typography

`t-sans` is Inter, bundled in the stylesheet (Latin and Latin Extended).

Global classes: `t-sans`, `t-mono`; `t-xs` to `t-2xl` (size); `t-regular`, `t-medium`,
`t-semibold`, `t-bold` (weight). To change a value, override its variable (`--font-sans`,
`--font-size-md`, `--font-weight-bold`, ...) in `:root`, in CSS loaded after `ui-kit/styles.css`.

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

## Spacing

Classes `s-p-*`, `s-px-*`, `s-py-*`, `s-pt-*`, `s-pr-*`, `s-pb-*`, `s-pl-*`, the same with `m` for
margin, and `s-gap-*`. Steps: `0`, `xs`, `sm`, `md`, `lg`, `xl`, `2xl`. To change a step, override
`--space-<step>` on `:root`, after importing the stylesheet.

`src/styles/spacing.css` is generated: edit `scripts/generate-spacing.mjs`, then run
`npm run generate:spacing`.

## Layout

- Flex: `l-flex` or `l-inline-flex`, with `l-row`, `l-col`, `l-wrap`, `l-nowrap`, `l-justify-*` and
  `l-items-*`; on items, `l-flex-1`, `l-flex-auto`, `l-flex-none`.
- Grid: `l-grid`, `l-cols-1` to `l-cols-12`; on items, `l-span-1` to `l-span-12`. A span larger than the column
  count adds extra columns.

Set gaps with `s-gap-*`. `src/styles/layout.css` is generated: edit `scripts/generate-layout.mjs`,
then run `npm run generate:layout`.

## Borders

Width classes `b-0`, `b-1`, `b-2`, `b-4` (the same for `bt`, `br`, `bb`, `bl`) draw a solid
border; `b-dashed`, `b-dotted` and `b-solid` change the style of a width class. Radius:
`b-rounded-none`, `-sm`, `-md`, `-lg`, `-full`. A one-side class such as `bt-1` also
removes the element's native borders on the other sides. A style class needs a width class. Color
comes from `c-border-*`. To change a value,
override `--border-width-<1|2|4>` or `--radius-<sm|md|lg|full>` on `:root`, after importing the
stylesheet.

`src/styles/borders.css` is generated: `npm run generate:borders`.

## Develop

`npm run generate` rewrites all generated stylesheets.

    npm install
    npm run dev           # showcase page
    npm run build
    npm run typecheck
    npm run lint
    npm run format:check
