import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// base relativ: același build merge pe GitHub Pages, Netlify sau din orice folder
export default defineConfig({ base: './', plugins: [{ name: 'fara-crossorigin', transformIndexHtml: { order: 'post', handler: (h: string) => h.replace(/ crossorigin/g, '') } }, react()], build: { chunkSizeWarningLimit: 1600 } })
