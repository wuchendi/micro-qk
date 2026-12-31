import { qiankun } from '@qiankunjs/bundler-plugin/vite'
import type { Plugin } from 'vite'

import type { MicroAppName } from './index.ts'
import { microAppBase } from './index.ts'

/** Dev server options, nsl assigns the port. */
export const server = { allowedHosts: ['.a.wd.ds.cc'] }

/** Everything a Vite app needs to be loaded by the host. */
export function microApp(name: MicroAppName): Plugin[] {
  return [
    qiankun(),
    {
      name: 'micro-qk:app',
      config: (_config, { command }) => ({
        // In dev every app has its own host, builds are served from the host's domain.
        base: command === 'build' ? microAppBase(name) : '/',
        server,
      }),
    },
  ]
}
