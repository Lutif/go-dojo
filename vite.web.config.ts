import { resolve } from 'path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from 'tailwindcss'
import autoprefixer from 'autoprefixer'

export default defineConfig({
  root: resolve('src/web'),
  // Relative URLs, so the build works from any path of a static host.
  base: './',
  resolve: {
    alias: {
      '@': resolve('src/renderer/src')
    }
  },
  plugins: [react()],
  css: {
    postcss: {
      plugins: [tailwindcss, autoprefixer]
    }
  },
  worker: { format: 'es' },
  build: {
    outDir: resolve('dist/web'),
    emptyOutDir: true,
    chunkSizeWarningLimit: 4000
  },
  server: { port: 1213, strictPort: true },
  preview: { port: 1214, strictPort: true }
})
