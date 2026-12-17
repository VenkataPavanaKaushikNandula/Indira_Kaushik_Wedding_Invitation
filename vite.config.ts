import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import { wedding } from './src/config/wedding'

/** Full web address (from wedding.ts), so WhatsApp can find the preview image. */
const siteUrl = (process.env.SITE_URL || wedding.site.url || '').replace(/\/?$/, '/')

const escapeHtml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

function weddingMeta(): Plugin {
  return {
    name: 'wedding-meta',
    transformIndexHtml(html) {
      const abs = siteUrl === '/' ? '' : siteUrl
      return html
        .replace(/%TITLE%/g, escapeHtml(wedding.site.title))
        .replace(/%DESCRIPTION%/g, escapeHtml(wedding.site.description))
        .replace(/%LANG%/g, wedding.site.lang)
        .replace(/%SITE_URL%/g, abs)
        .replace(/%OG_IMAGE%/g, `${abs}og-image.jpg`)
    },
  }
}

/** Fonts ship as .woff2 only (every current browser); the old .woff copies are left out. */
function woff2Only(): Plugin {
  return {
    name: 'woff2-only',
    enforce: 'pre',
    transform(code, id) {
      if (!id.includes('@fontsource') || !id.endsWith('.css')) return null
      return code.replace(/,\s*url\([^)]*\.woff\)\s*format\(['"]woff['"]\)/g, '')
    },
  }
}

export default defineConfig({
  // Relative base: works for any GitHub Pages repo name, no edits needed.
  base: './',
  plugins: [react(), weddingMeta(), woff2Only()],
  // The finished website goes into docs/ — GitHub Pages can serve that folder as-is.
  build: { target: 'es2019', assetsInlineLimit: 0, outDir: 'docs', emptyOutDir: true },
})
