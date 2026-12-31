import { cpSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { microAppBase, microApps } from '@cdlab/micro-shared'
import { server } from '@cdlab/micro-shared/vite'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import type { Plugin } from 'vite'
import { defineConfig } from 'vite'

const resolve = (path: string) => fileURLToPath(new URL(path, import.meta.url))

/** Adds the micro apps to dist, so that all of it deploys as one site. Turbo builds them first. */
function bundleMicroApps(): Plugin {
  return {
    name: 'micro-qk:bundle',
    apply: 'build',
    writeBundle() {
      for (const { name } of microApps) {
        cpSync(
          resolve(`../${name}/dist`),
          resolve(`dist${microAppBase(name)}`),
          {
            recursive: true,
          },
        )
      }
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), bundleMicroApps()],
  resolve: { alias: { '@': resolve('./src') } },
  server,
})
