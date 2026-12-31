import angular from '@analogjs/vite-plugin-angular'
import { microApp } from '@cdlab/micro-shared/vite'
import type { Plugin } from 'vite'
import { defineConfig } from 'vite'

/**
 * In dev Angular sets `globalThis.ngDevMode` and reads it back as a bare identifier. Inside
 * the qiankun sandbox the write lands on the app's own global, where a bare read misses it.
 * Builds are not affected, the flag is compiled away there.
 */
function sandboxedNgDevMode(): Plugin {
  return {
    name: 'micro-qk:ng-dev-mode',
    apply: 'serve',
    enforce: 'post',
    config: () => ({
      optimizeDeps: {
        rolldownOptions: {
          transform: { define: { ngDevMode: 'globalThis.ngDevMode' } },
        },
      },
    }),
    transform(code, id) {
      // Dev `define` skips source files, so declare it in the modules that use it.
      if (id.includes('/node_modules/') || !/\bngDevMode\b/.test(code)) return
      return {
        code: `const ngDevMode = globalThis.ngDevMode; ${code}`,
        map: null,
      }
    },
  }
}

export default defineConfig({
  plugins: [
    angular({
      tsconfig: 'tsconfig.json',
      // qiankun fetches stylesheet links itself and Vite answers those with JS in dev.
      externalizeStyles: false,
    }),
    sandboxedNgDevMode(),
    microApp('angular'),
  ],
})
