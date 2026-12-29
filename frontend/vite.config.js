import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { approvedPages } from './scripts/content/pages.mjs'

export default defineConfig({
  plugins: [
    approvedPages(),
    react(),
    tailwindcss()
  ],
  build: {
    rollupOptions: {
      // `consultation` is the popup for the static city guide and blog pages (scripts/content/build.mjs)
      input: { index: 'index.html', consultation: 'src/consultation/static.js' }
    }
  },
  server: {
    host: true,
    port: 3000
  }
})
