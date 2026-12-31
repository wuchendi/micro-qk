import { microApp } from '@cdlab/micro-shared/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react(), microApp('react')],
})
