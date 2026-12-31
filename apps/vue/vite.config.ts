import { microApp } from '@cdlab/micro-shared/vite'
import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

// https://link.vuejs.org/feature-flags
const featureFlags = {
  __VUE_OPTIONS_API__: 'true',
  __VUE_PROD_DEVTOOLS__: 'false',
  __VUE_PROD_HYDRATION_MISMATCH_DETAILS__: 'false',
}

export default defineConfig({
  plugins: [vue(), microApp('vue')],
  define: featureFlags,
  optimizeDeps: {
    // `define` does not reach pre-bundled dependencies.
    rolldownOptions: { transform: { define: featureFlags } },
  },
})
