import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

/** `npm run build:local`: totul într-un singur Temelie.html, care se deschide cu dublu clic, fără server. */
const unFisier: Plugin = {
  name: 'un-fisier', enforce: 'post',
  generateBundle(_, bundle) {
    const page = bundle['index.html']; if (page?.type !== 'asset') return
    let html = String(page.source), js = '', css = ''
    for (const [name, f] of Object.entries(bundle)) {
      if (f.type === 'chunk') { js += f.code; delete bundle[name] }
      else if (name.endsWith('.css')) { css += String(f.source); delete bundle[name] }
    }
    html = html.replace(/<script type="module"[^>]*><\/script>/, '').replace(/<link rel="(stylesheet|modulepreload)"[^>]*>/g, '')
    page.source = html.replace('</head>', () => `<style>${css}</style></head>`).replace('</body>', () => `<script>${js.replace(/<\/script/gi, '<\\/script')}</script></body>`)
    page.fileName = 'Temelie.html'
  },
}
const faraCrossorigin: Plugin = { name: 'fara-crossorigin', transformIndexHtml: { order: 'post', handler: h => h.replace(/ crossorigin/g, '') } }

// base relativ: același build merge pe GitHub Pages, Netlify sau din orice folder
export default defineConfig(({ mode }) => mode === 'fisier'
  ? { base: './', plugins: [react(), faraCrossorigin, unFisier], build: { outDir: 'dist-local', assetsInlineLimit: 1e8, cssCodeSplit: false, chunkSizeWarningLimit: 9000, rollupOptions: { output: { format: 'iife', inlineDynamicImports: true } } } }
  : { base: './', plugins: [faraCrossorigin, react()], build: { chunkSizeWarningLimit: 1600 } })
