// Turns the client build into static HTML per route, with real content and per-page
// metadata, then writes 404.html, sitemap.xml and robots.txt.
import fs from 'node:fs/promises'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { build } from 'vite'

await build({ logLevel: 'warn', build: { ssr: 'src/entry-server.jsx', outDir: '.ssr', copyPublicDir: false } })
const { render, routes, metaFor, site } = await import(pathToFileURL(path.resolve('.ssr/entry-server.js')))
const fonts = (await fs.readdir('dist/assets')).filter((f) => /^(newsreader-latin|figtree-latin-wght).*woff2$/.test(f))
const preload = fonts.map((f) => `<link rel="preload" href="${process.env.BASE_PATH || '/'}assets/${f}" as="font" type="font/woff2" crossorigin />`)
const template = await fs.readFile('dist/index.html', 'utf8')
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

function page(route) {
  const m = metaFor(route)
  const url = site.url + (m.path === '/' ? '/' : m.path)
  const head = [
    ...preload,
    `<title>${esc(m.title)}</title>`,
    `<meta name="description" content="${esc(m.description)}" />`,
    m.path ? `<link rel="canonical" href="${url}" />` : '<meta name="robots" content="noindex" />',
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="LUMIDENT" />`,
    `<meta property="og:title" content="${esc(m.title)}" />`,
    `<meta property="og:description" content="${esc(m.description)}" />`,
    m.path && `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${site.url}/og.jpg" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="LUMIDENT, a premium dental studio" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
  ].filter(Boolean).join('\n    ')
  return template
    .replace(/<!--head-->[\s\S]*?<!--\/head-->/, () => head)
    .replace('<div id="root"><!--app--></div>', () => `<div id="root" data-route="${route}">${render(route)}</div>`)
}

for (const r of routes) {
  // /about becomes about.html so that both GitHub Pages and vite preview serve it without a redirect
  const file = r === '/' ? 'dist/index.html' : `dist${r}.html`
  await fs.mkdir(path.dirname(file), { recursive: true })
  await fs.writeFile(file, page(r))
}
// /treatments is both a page and a folder, so it needs an index as well
await fs.copyFile('dist/treatments.html', 'dist/treatments/index.html')
await fs.writeFile('dist/404.html', page('/404'))
await fs.writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes.map((r) => `  <url><loc>${site.url}${r}</loc></url>`).join('\n')}\n</urlset>\n`)
await fs.writeFile('dist/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`)
await fs.rm('.ssr', { recursive: true })
console.log(`${routes.length + 1} pages prerendered`)
