// Runs axe (WCAG 2.2 A and AA rules) on every page type, on desktop and phone.
import { chromium } from 'playwright'
import { AxeBuilder } from '@axe-core/playwright'
const BASE = process.env.QA_URL || 'http://localhost:4180'
const routes = ['/', '/treatments', '/treatments/dental-implants', '/our-dentists', '/smile-gallery', '/patient-experience', '/about', '/contact', '/book', '/credits', '/nowhere']
const browser = await chromium.launch()
let bad = 0
const jobs = [1440, 390].flatMap((w) => routes.map((r) => [w, r]))
await Promise.all(Array.from({ length: 5 }, async () => {
  for (let j; (j = jobs.shift()); ) {
    const ctx = await browser.newContext({ viewport: { width: j[0], height: 900 }, reducedMotion: 'reduce' })
    const page = await ctx.newPage()
    await page.goto(BASE + j[1])
    const res = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice']).analyze()
    for (const v of res.violations) { bad++; console.log(j.join(' '), v.impact, v.id, v.nodes.slice(0, 3).map((n) => `${n.target} ${(n.any[0]?.message || '').slice(0, 140)}`)) }
    await ctx.close()
  }
}))
await browser.close()
console.log(`axe: ${bad} violations`)
process.exitCode = bad ? 1 : 0
