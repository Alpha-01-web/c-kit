import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { paths, site } from './src/site'

// Builds sitemap.xml and robots.txt from src/site.ts
const seoFiles: Plugin = {
  name: 'seo-files',
  generateBundle() {
    const urls = paths.map(p => `  <url><loc>${new URL(p, site.url)}</loc></url>`).join('\n')
    this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n` })
    this.emitFile({ type: 'asset', fileName: 'robots.txt', source: `User-agent: *\nAllow: /\nSitemap: ${new URL('/sitemap.xml', site.url)}\n` })
  },
}
export default defineConfig({ plugins: [react(), tailwindcss(), seoFiles] })
