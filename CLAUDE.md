# ui-kit

A React and TypeScript design system, imported by other projects. The library is in `src/`, its
showcase page in `showcase/`.

## Rules

- Every new addition to the kit must also be shown on the showcase page, in its own `Section`.
- The showcase imports the kit by name (`ui-kit`), never by relative path.
- Keep the showcase plain: no gradients, glass effects, drop shadows, emojis, hero banner or
  marketing copy.
- Every new stylesheet goes in `src/styles/` and is added to `src/styles/index.css` with an
  `@import`. The reset stays first.
