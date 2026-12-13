import { fileURLToPath } from 'node:url'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  base: '/ui-kit/',
  plugins: [react()],
  resolve: {
    // Import the kit by name, as a consuming app would, without building it first.
    alias: [
      { find: /^ui-kit$/, replacement: fileURLToPath(new URL('../src/index.ts', import.meta.url)) },
      {
        find: /^ui-kit\/styles\.css$/,
        replacement: fileURLToPath(new URL('../src/styles/index.css', import.meta.url)),
      },
    ],
  },
})
