// Exercises the interactive parts of the site with motion on. Needs the preview server running.
import { chromium } from 'playwright'
import assert from 'node:assert/strict'

const BASE = process.env.QA_URL || 'http://localhost:4180'
const browser = await chromium.launch()
const tests = {}
const desktop = { viewport: { width: 1440, height: 900 } }
const phone = { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true }

const book = (opts) => async (page) => {
  const posts = []
  page.on('request', (r) => r.method() !== 'GET' && posts.push(r.url()))
  await page.goto(BASE + '/book')
  await page.getByRole('button', { name: 'Continue' }).click()
  await page.getByText('Choose a treatment, or').waitFor()
  await page.getByRole('radio', { name: 'Clear aligners' }).click()
  await page.getByRole('button', { name: 'Continue' }).click()
  await page.getByRole('heading', { name: 'When would suit you?' }).waitFor()
  await page.getByRole('button', { name: 'Continue' }).click()
  await page.getByText('Choose a day.').waitFor()
  await page.getByRole('button', { name: 'Next month' }).click()
  assert.equal(await page.locator('[data-d][aria-label^="Sunday"]:not([disabled])').count(), 0, 'Sundays are closed')
  await page.locator('[data-d]:not([disabled])').first().click()
  await page.getByRole('button', { name: 'Continue' }).click()
  await page.getByText('Choose a time.').waitFor()
  await page.getByRole('radiogroup', { name: 'Preferred time' }).getByRole('radio').first().click()
  await page.getByRole('button', { name: 'Continue' }).click()
  await page.getByRole('button', { name: 'Send demo request' }).click()
  assert.equal(await page.locator('[id$="-error"]').count(), 3, 'three empty-field errors')
  await page.waitForFunction(() => document.activeElement.id === 'name') // focus moves to the first error
  await page.getByLabel('Patient name').fill('Sample Person')
  await page.getByLabel('Email').fill('not-an-email')
  await page.getByLabel('Phone').fill('12')
  await page.getByRole('button', { name: 'Send demo request' }).click()
  assert.equal(await page.locator('[id$="-error"]').count(), 2, 'bad email and phone are caught')
  await page.screenshot({ path: `screenshots/flow-book-errors-${opts}.jpg`, type: 'jpeg', quality: 80 })
  await page.getByLabel('Email').fill('sample@example.com')
  await page.getByLabel('Phone').fill('020 7946 0100')
  await page.getByRole('button', { name: 'Back' }).click()
  assert.equal(await page.locator('[data-d][aria-pressed="true"]').count(), 1, 'date survives going back')
  await page.screenshot({ path: `screenshots/flow-book-date-${opts}.jpg`, type: 'jpeg', quality: 80 })
  await page.getByRole('button', { name: 'Continue' }).click()
  await page.getByRole('button', { name: 'Send demo request' }).click()
  await page.getByRole('heading', { name: 'Thank you, Sample' }).waitFor()
  await page.waitForTimeout(400)
  await page.screenshot({ path: `screenshots/flow-book-done-${opts}.jpg`, type: 'jpeg', quality: 80 })
  assert.deepEqual(posts, [], 'nothing is sent')
  assert.equal(await page.evaluate(() => localStorage.length + sessionStorage.length + document.cookie.length), 0, 'nothing is stored')
}
tests['booking, desktop'] = [desktop, book('1440')]
tests['booking, phone'] = [phone, book('390')]

tests['booking by keyboard'] = [desktop, async (page) => {
  await page.goto(BASE + '/book?treatment=dental-implants')
  await page.locator('[role=radio][aria-checked=true]', { hasText: 'Dental implants' }).focus()
  await page.keyboard.press('ArrowDown')
  assert.match(await page.evaluate(() => document.activeElement.textContent), /Clear aligners/)
  await page.getByRole('button', { name: 'Continue' }).press('Enter')
  const day = page.locator('[data-d][tabindex="0"]')
  await day.focus()
  const a = await page.evaluate(() => document.activeElement.dataset.d)
  for (let i = 0; i < 6; i++) await page.keyboard.press('ArrowDown')
  const b = await page.evaluate(() => document.activeElement.dataset.d)
  assert.ok(b > a, `arrow keys cross months: ${a} to ${b}`)
  await page.keyboard.press('Enter')
  assert.equal(await page.locator('[data-d][aria-pressed="true"]').getAttribute('data-d'), b)
}]

tests['mobile menu'] = [phone, async (page) => {
  await page.goto(BASE + '/')
  const open = page.getByRole('button', { name: 'Open menu' })
  await open.click()
  await page.waitForTimeout(900)
  await page.screenshot({ path: 'screenshots/flow-menu-390.jpg', type: 'jpeg', quality: 80 })
  await page.keyboard.press('Escape')
  assert.equal(await page.locator('dialog.menu[open]').count(), 0, 'Escape closes')
  assert.equal(await page.evaluate(() => document.activeElement.getAttribute('aria-label')), 'Open menu', 'focus returns')
  await open.click()
  await page.getByRole('navigation', { name: 'Mobile' }).getByRole('link', { name: 'Smile Gallery' }).click()
  await page.waitForURL('**/smile-gallery')
  await page.waitForTimeout(900)
  assert.equal(await page.locator('dialog.menu[open]').count(), 0, 'closes on navigation')
}]

tests['navigation and history'] = [desktop, async (page) => {
  await page.goto(BASE + '/')
  await page.evaluate(() => scrollTo(0, 3000))
  for (const [name, path, title] of [['Treatments', '/treatments', 'Treatments, LUMIDENT'], ['Our Dentists', '/our-dentists', 'Our Dentists, LUMIDENT'], ['Smile Gallery', '/smile-gallery', 'Smile Gallery, LUMIDENT'], ['Patient Experience', '/patient-experience', 'Patient Experience, LUMIDENT'], ['About', '/about', 'About, LUMIDENT'], ['Home', '/', 'LUMIDENT, Premium Dental Studio']]) {
    const link = page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name, exact: true })
    await link.click()
    await page.waitForFunction((t) => document.title === t, title)
    await page.waitForTimeout(850)
    assert.equal(new URL(page.url()).pathname, path)
    assert.equal(await page.evaluate(() => scrollY), 0, `${name} starts at the top`)
    assert.equal(await link.getAttribute('aria-current'), 'page')
  }
  await page.goBack()
  await page.waitForFunction(() => document.title === 'About, LUMIDENT')
  await page.goto(BASE + '/our-dentists#lucia-fenn')
  await page.waitForTimeout(500)
  assert.ok(await page.evaluate(() => Math.abs(document.getElementById('lucia-fenn').getBoundingClientRect().top) < 250), 'anchors land')
}]

tests['every link resolves'] = [desktop, async (page) => {
  const seen = new Set(['/'])
  const todo = ['/']
  while (todo.length) {
    const p = todo.shift()
    const r = await page.request.get(BASE + p.split('#')[0])
    const html = await r.text()
    assert.ok(!html.includes('data-route="/404"') && html.includes(`data-route="${p.split(/[?#]/)[0]}"`), `broken link ${p}`)
    const hash = p.split('#')[1]
    if (hash) assert.ok(html.includes(`id="${hash}"`), `missing anchor ${p}`)
    for (const [, h] of html.matchAll(/<a[^>]* href="([^"]+)"/g)) {
      const abs = h.startsWith('#') ? p.split('#')[0] + h : h
      if (abs.startsWith('/') && !seen.has(abs)) { seen.add(abs); todo.push(abs) }
    }
  }
  return `${seen.size} internal links`
}]

tests['reveals finish when scrolled'] = [desktop, async (page) => {
  const errors = []
  page.on('pageerror', (e) => errors.push(e.message))
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))
  await page.goto(BASE + '/')
  await page.waitForTimeout(1800)
  await page.screenshot({ path: 'screenshots/motion-hero-1440.png' })
  const h = await page.evaluate(() => document.documentElement.scrollHeight)
  for (let y = 0, i = 0; y < h; y += 450, i++) {
    await page.mouse.wheel(0, 450)
    await page.waitForTimeout(170)
    if (i % 5 === 2) await page.screenshot({ path: `screenshots/motion-${String(i).padStart(2, '0')}-1440.jpg`, type: 'jpeg', quality: 70 })
  }
  await page.waitForTimeout(300)
  // Items further along the sideways portrait rail open only when that rail is scrolled
  const left = await page.evaluate(() => [...document.querySelectorAll('[data-reveal], .words, .opens')].filter((e) => !e.closest('ul.no-bar') && e.checkVisibility() && !e.classList.contains('is-in')).map((e) => e.textContent.slice(0, 40) || e.className))
  assert.deepEqual(left, [])
  assert.deepEqual(errors, [])
}]

tests['photos are ready before they open'] = [desktop, async (page) => {
  await page.addInitScript(() => {
    window.__late = []
    new MutationObserver((list) => list.forEach(({ target: t }) => {
      const img = t.classList?.contains('is-in') && t.classList.contains('opens') && t.querySelector('img')
      if (img && !img.complete) window.__late.push(img.alt || img.src)
    })).observe(document, { subtree: true, attributes: true, attributeFilter: ['class'] })
  })
  for (const p of ['/', '/treatments', '/smile-gallery', '/about']) {
    await page.goto(BASE + p)
    const h = await page.evaluate(() => document.documentElement.scrollHeight)
    for (let y = 0; y < h; y += 500) { await page.mouse.wheel(0, 500); await page.waitForTimeout(90) }
    assert.deepEqual(await page.evaluate(() => window.__late), [], p)
  }
}]

tests['gallery, lightbox, shade study, quotes, accordion'] = [desktop, async (page) => {
  await page.goto(BASE + '/smile-gallery')
  await page.getByRole('button', { name: 'Close-ups' }).click()
  assert.equal(await page.getByRole('button', { name: /^Enlarge/ }).count(), 3)
  await page.getByRole('button', { name: /^Enlarge/ }).first().click()
  await page.keyboard.press('ArrowRight')
  await page.getByText('2 of 3').waitFor()
  await page.waitForTimeout(500)
  await page.screenshot({ path: 'screenshots/flow-lightbox-1440.jpg', type: 'jpeg', quality: 75 })
  await page.keyboard.press('Escape')
  assert.equal(await page.locator('dialog.lightbox[open]').count(), 0)
  await page.goto(BASE + '/')
  const lamp = page.getByRole('radio', { name: 'Evening lamp' })
  await lamp.scrollIntoViewIfNeeded()
  await lamp.click()
  await page.getByText('Warm and forgiving').waitFor()
  await page.evaluate(() => document.getElementById('shade-title').scrollIntoView())
  await page.waitForTimeout(1500)
  await page.screenshot({ path: 'screenshots/flow-shade-1440.jpg', type: 'jpeg', quality: 80 })
  await page.getByRole('button', { name: 'Next testimonial' }).click()
  await page.getByText('2 of 3').waitFor()
  const q = page.getByRole('button', { name: 'Do you see children?' })
  await q.click()
  assert.equal(await q.getAttribute('aria-expanded'), 'true')
  await page.getByText('Yes, from their first tooth').waitFor()
}]

tests['contact form and WhatsApp'] = [phone, async (page) => {
  await page.goto(BASE + '/contact')
  await page.getByRole('button', { name: 'Send demo message' }).click()
  assert.equal(await page.locator('[id$="-error"]').count(), 3)
  await page.getByLabel('Name').fill('Sample Person')
  await page.getByLabel('Email').fill('sample@example.com')
  await page.getByRole('textbox', { name: 'Message' }).fill('Do you have step-free access?')
  await page.getByRole('button', { name: 'Send demo message' }).click()
  await page.getByText('nothing was sent or saved').waitFor()
  await page.getByRole('button', { name: 'I have a question about costs.' }).click()
  await page.getByRole('button', { name: 'Open WhatsApp' }).click()
  await page.getByText('no chat opens').waitFor()
}]

tests['content without JavaScript'] = [{ ...desktop, javaScriptEnabled: false }, async (page) => {
  await page.goto(BASE + '/treatments/dental-implants')
  assert.ok(await page.getByRole('heading', { level: 1 }).isVisible())
  assert.ok(await page.getByText('A titanium or ceramic post').isVisible())
}]

const only = process.argv[2]
let failed = 0
await Promise.all(Object.entries(tests).filter(([n]) => !only || n.includes(only)).map(async ([name, [opts, fn]]) => {
  const ctx = await browser.newContext(opts)
  const page = await ctx.newPage()
  page.setDefaultTimeout(8000)
  try { const note = await fn(page); console.log('pass', name, note ? `(${note})` : '') }
  catch (e) { failed++; console.log('FAIL', name, '\n    ', String(e.message).split('\n').slice(0, 8).join('\n     ')) }
  await ctx.close()
}))
await browser.close()
console.log(`${failed} failed`)
process.exitCode = failed ? 1 : 0
