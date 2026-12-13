import { defineConfig } from 'vite'

export default defineConfig({
  build: {
    cssCodeSplit: true,
    lib: {
      // The stylesheet is its own entry, so the JavaScript and types never import CSS.
      entry: { index: 'src/index.ts', styles: 'src/styles/index.css' },
      formats: ['es'],
      fileName: (_format, name) => `${name}.js`,
      cssFileName: 'styles',
    },
    rolldownOptions: {
      external: ['react', 'react/jsx-runtime'],
    },
  },
})
