import { readdirSync, readFileSync } from 'fs'
import { join, resolve } from 'path'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from 'tailwindcss'
import autoprefixer from 'autoprefixer'

/** Writes licenses.txt: the license of Go and of every npm package in the bundle. */
function licenses(): Plugin {
  return {
    name: 'licenses',
    apply: 'build',
    generateBundle() {
      const packages = new Set<string>()
      for (const id of this.getModuleIds()) {
        const dir = /^\0?(.*\/node_modules\/(?:@[^/]+\/)?[^/]+)\//.exec(id)?.[1]
        if (dir) packages.add(dir)
      }
      const sections = [`Go\n\n${readFileSync(resolve('src/web/public/go/LICENSE.txt'), 'utf-8')}`]
      for (const dir of [...packages].sort()) {
        const { name, version, license } = JSON.parse(readFileSync(join(dir, 'package.json'), 'utf-8'))
        const files = readdirSync(dir).filter((f) => /^(licen[sc]e|thirdpartynotices)/i.test(f))
        if (files.length === 0) this.warn(`${name} has no license file; listing it as ${license}`)
        const texts = files.map((f) => readFileSync(join(dir, f), 'utf-8'))
        sections.push([`${name} ${version} (${license})`, ...texts].join('\n\n'))
      }
      this.emitFile({ type: 'asset', fileName: 'licenses.txt', source: sections.join(`\n\n${'='.repeat(80)}\n\n`) })
    }
  }
}

export default defineConfig({
  root: resolve('src/web'),
  // Relative URLs, so the build works from any path of a static host.
  base: './',
  resolve: {
    alias: {
      '@': resolve('src/renderer/src')
    }
  },
  plugins: [react(), licenses()],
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
