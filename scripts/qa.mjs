// Checks every route at every width against a running preview server, and saves screenshots.
// Usage: npm run preview -- --port 4180, then npm run qa [-- width,width] [-- /route]
import { chromium } from 'playwright'
import fs from 'node:fs/promises'

const BASE = process.env.QA_URL || 'http://localhost:4180'
const widths = (process.argv[2] || '1440,1024,768,390,360').split(',').map(Number)
const heights = { 1440: 900, 1024: 768, 768: 1024, 390: 844, 360: 740 }
const slugs = ['cosmetic-dentistry', 'dental-implants', 'clear-aligners', 'teeth-whitening', 'general-dentistry', 'preventive-care', 'restorative-dentistry']
const routes = process.argv[3]?.split(',') || ['/', '/treatments', '/our-dentists', '/smile-gallery', '/patient-experience', '/about', '/contact', '/book', '/credits', '/nowhere', ...slugs.map((s) => `/treatments/${s}`)]
await fs.mkdir('screenshots', { recursive: true })

const browser = await chromium.launch()
const problems = []
let checked = 0

// One context per width; a small pool of pages works through every width and route.
const contexts = Object.fromEntries(await Promise.all(widths.map(async (width) => [width, await browser.newContext({ viewport: { width, height: heights[width] || 900 }, reducedMotion: 'reduce', hasTouch: width < 800, isMobile: width < 800 })])))
const queue = widths.flatMap((width) => routes.map((route) => ({ width, route })))

async function worker() {
  for (let job; (job = queue.shift()); ) {
    const { width, route } = job
    const page = await contexts[width].newPage()
    const say = (m) => problems.push(`${width} ${route}: ${m}`)
    page.on('console', (m) => ['error', 'warning'].includes(m.type()) && !(route === '/nowhere' && m.text().includes('404')) && say(`console ${m.text().slice(0, 300)}`))
    page.on('pageerror', (e) => say(`exception ${e.message.slice(0, 300)}`))
    page.on('requestfailed', (r) => r.failure()?.errorText !== 'net::ERR_ABORTED' && say(`failed ${r.url()}`))
    page.setDefaultTimeout(15000)
    await page.goto(BASE + route, { waitUntil: 'load' })
    // Load every visible image up front, so the screenshots are complete. Real lazy
    // loading is covered by "photos are ready before they open" in qa-flow.mjs.
    await page.evaluate(() => { for (const i of document.images) if (i.offsetParent) i.loading = 'eager' })
    await page.waitForFunction(() => [...document.images].every((i) => !i.offsetParent || i.complete))
    await page.evaluate(async () => {
      for (const i of document.images) if (i.offsetParent) { i.decoding = 'sync'; await Promise.race([i.decode().catch(() => {}), new Promise((r) => setTimeout(r, 250))]) }
      await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)))
    })
    const found = await page.evaluate(() => {
      const out = []
      const w = document.documentElement.clientWidth
      const vis = (el) => el.checkVisibility({ visibilityProperty: true, opacityProperty: true })
      if (document.documentElement.scrollWidth > w) out.push(`page scrolls sideways: ${document.documentElement.scrollWidth}`)
      for (const el of document.querySelectorAll('main *, footer *, header *')) {
        if (!vis(el) || el.closest('svg, dialog, ul.no-bar, .btn, [aria-hidden=true]')) continue
        const r = el.getBoundingClientRect()
        if (r.width && (r.right > w + 1 || r.left < -1) && el.matches('p,h1,h2,h3,li,a,button,input,textarea,dt,dd')) out.push(`outside viewport: ${el.tagName} "${el.textContent.slice(0, 40)}" ${Math.round(r.left)}..${Math.round(r.right)}`)
        if (!el.matches('.sr-only') && el.matches('h1,h2,h3,p,button') && !el.querySelector('.acc-mark') && el.scrollWidth > el.clientWidth + 2 && el.clientWidth) out.push(`text overflow: ${el.tagName} "${el.textContent.slice(0, 40)}"`)
      }
      if (document.querySelectorAll('h1').length !== 1) out.push(`h1 count ${document.querySelectorAll('h1').length}`)
      let last = 0
      for (const h of document.querySelectorAll('main h1, main h2, main h3, main h4')) { const l = +h.tagName[1]; if (l > last + 1) out.push(`heading jump to ${h.tagName} "${h.textContent.slice(0, 30)}"`); last = l }
      for (const i of document.images) { if (!i.hasAttribute('alt')) out.push(`no alt ${i.src}`); if (i.complete && !i.naturalWidth) out.push(`broken ${i.src}`) }
      const ids = [...document.querySelectorAll('[id]')].map((e) => e.id)
      ids.filter((x, i) => ids.indexOf(x) !== i).forEach((x) => out.push(`duplicate id ${x}`))
      if (w < 800) for (const b of document.querySelectorAll('button, a.btn, a.link, input')) { const r = b.getBoundingClientRect(); if (vis(b) && r.height && r.height < 32) out.push(`small target ${Math.round(r.height)}px "${b.textContent.slice(0, 30)}"`) }
      return out
    })
    found.forEach(say)
    await page.screenshot({ path: `screenshots/${route === '/' ? 'home' : route.slice(1).replace(/\//g, '--')}-${width}.jpg`, fullPage: true, type: 'jpeg', quality: 72 })
    checked++
    await page.close()
  }
}
await Promise.all(Array.from({ length: 6 }, worker))
await browser.close()
console.log(`${checked} page checks, ${problems.length} problems`)
problems.forEach((p) => console.log(' -', p))
process.exitCode = problems.length ? 1 : 0
