import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv, runnerImport, type Plugin } from 'vite'
import { API, plata } from './server/plata.ts'
import { BASE, IMAGINE, SITE } from './src/lib/adresa.ts'

/** `npm run build:local`: totul într-un singur Prispa.html, care se deschide cu dublu clic, fără server. */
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
    page.fileName = 'Prispa.html'
  },
}
const faraCrossorigin: Plugin = { name: 'fara-crossorigin', transformIndexHtml: { order: 'post', handler: h => h.replace(/ crossorigin/g, '') } }

const scapa = (t: string) => t.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
/** Ce arată Facebook, WhatsApp și celelalte când trimiți linkul. Imaginea are nevoie de adresa întreagă. */
const card = (p: { title: string; description: string; path?: string }) => [
  ...Object.entries({
    'og:type': 'website', 'og:site_name': 'Prispa', 'og:locale': 'ro_RO', 'og:title': p.title.replace(/ \| Prispa$/, ''), 'og:description': p.description, ...(p.path !== undefined && { 'og:url': SITE + p.path }),
    'og:image': IMAGINE.url, 'og:image:type': 'image/jpeg', 'og:image:width': `${IMAGINE.width}`, 'og:image:height': `${IMAGINE.height}`, 'og:image:alt': IMAGINE.alt,
  }).map(([k, v]) => `<meta property="${k}" content="${scapa(v)}" />`),
  '<meta name="twitter:card" content="summary_large_image" />',
]
/** Câte un fișier pentru fiecare adresă, cu titlul și descrierea ei, plus sitemap. GitHub Pages arată 404.html pentru restul. */
const pagini: Plugin = {
  name: 'pagini', enforce: 'post', apply: 'build',
  async generateBundle(_, bundle) {
    const page = bundle['index.html']; if (page?.type !== 'asset') return
    const { PAGINI } = (await runnerImport<typeof import('./src/lib/pagini.ts')>('./src/lib/pagini.ts')).module
    const html = String(page.source)
    const scrie = (p: { title: string; description: string; path?: string; closed: boolean }) => html
      .replace(/<title>.*<\/title>/, () => `<title>${scapa(p.title)}</title>`)
      .replace(/<meta name="description"[^>]*>/, () => [
        `<meta name="description" content="${scapa(p.description)}" />`,
        p.path !== undefined && `<link rel="canonical" href="${SITE}${p.path}" />`,
        ...card(p),
        p.closed && '<meta name="robots" content="noindex" />',
      ].filter(Boolean).join('\n'))
    for (const p of PAGINI) {
      if (!p.path) page.source = scrie(p)
      else this.emitFile({ type: 'asset', fileName: `${p.path}index.html`, source: scrie(p) })
    }
    this.emitFile({ type: 'asset', fileName: '404.html', source: scrie({ title: 'Prispa', description: PAGINI[0].description, closed: true }) })
    this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${PAGINI.filter(p => !p.closed).map(p => `<url><loc>${SITE}${p.path}</loc></url>`).join('\n')}\n</urlset>\n` })
    // se citește doar din rădăcina domeniului, deci are efect când site-ul se mută pe domeniul lui
    this.emitFile({ type: 'asset', fileName: 'robots.txt', source: `User-agent: *\nAllow: /\nSitemap: ${SITE}sitemap.xml\n` })
  },
}

/** `npm run dev` răspunde și ca server de plată, cu cheia Stripe de test din `.env.local`. Pe site va rula pe Cloudflare. */
const plataLocal: Plugin = {
  name: 'plata-local', apply: 'serve',
  configureServer(server) {
    const { STRIPE_SECRET_KEY } = loadEnv('development', server.config.root, 'STRIPE_')
    server.middlewares.use(async (req, res, next) => {
      const url = new URL(req.originalUrl ?? '/', `http://${req.headers.host}`)
      if (url.pathname !== BASE + API) return next()
      const r = await plata(new Request(url, { method: req.method, headers: { origin: req.headers.origin ?? '' } }), { STRIPE_SECRET_KEY })
      res.writeHead(r.status, Object.fromEntries(r.headers)).end(await r.text())
    })
  },
}

// Fișierul local merge din orice folder; site-ul, doar la adresa din src/lib/adresa.ts
export default defineConfig(({ mode }) => mode === 'fisier'
  ? { base: './', plugins: [react(), faraCrossorigin, unFisier], build: { outDir: 'dist-local', assetsInlineLimit: 1e8, cssCodeSplit: false, chunkSizeWarningLimit: 9000, rollupOptions: { output: { format: 'iife', inlineDynamicImports: true } } } }
  : { base: BASE, plugins: [faraCrossorigin, react(), pagini, plataLocal], build: { chunkSizeWarningLimit: 1600 } })
