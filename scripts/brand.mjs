// Generates favicons and the social card from the brand mark and hero photograph.
import fs from 'node:fs/promises'
import sharp from 'sharp'
const mark = (bg, a, b) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><path fill="${bg}" d="M0 0h48v48H0z"/><g transform="translate(10.500 8)"><path fill="${a}" d="M10 0h7.200L8.600 32H1.400z"/><path fill="${b}" d="M20.600 0H26l-8.600 32H12z"/></g></svg>`
const svg = mark('#25362b', '#f1efe6', '#a9bda8')
await fs.writeFile('public/favicon.svg', svg)
await sharp(Buffer.from(svg), { density: 600 }).resize(32).png().toFile('public/favicon-32.png')
await sharp(Buffer.from(svg), { density: 600 }).resize(180).png().toFile('public/apple-touch-icon.png')

// Social card, typeset in the brand serif
const { chromium } = await import('playwright')
const b64 = async (f) => (await fs.readFile(f)).toString('base64')
const html = `<style>@font-face{font-family:N;font-weight:380 450;src:url(data:font/woff2;base64,${await b64('src/assets/newsreader-latin.woff2')})}
*{margin:0}body{width:1200px;height:630px;background:#f8f7f2;color:#20231f;font:380 82px/1 N;letter-spacing:-.022em;overflow:hidden;position:relative}
img{position:absolute;right:0;top:0;width:470px;height:630px;object-fit:cover;object-position:60% 40%;clip-path:polygon(0 0,100% 0,100% 100%,0 100%)}
h1{font:inherit;position:absolute;left:64px;bottom:60px}p{position:absolute;left:64px;top:56px;font-size:36px;letter-spacing:.02em;display:flex;gap:14px;align-items:center}</style>
<p><svg height="34" viewBox="0 0 28 32"><path fill="#4d6351" d="M10 0h7.200L8.600 32H1.400z"/><path fill="#a9bda8" d="M20.600 0H26l-8.600 32H12z"/></svg>LUMIDENT</p>
<h1>A more<br>thoughtful<br>approach to<br>modern dentistry</h1><img src="data:image/webp;base64,${await b64('public/img/hero-1200.webp')}">`
const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } })
await page.setContent(html)
await page.evaluate(() => document.fonts.ready)
await page.waitForTimeout(300)
await page.screenshot({ path: 'public/og.jpg', type: 'jpeg', quality: 84 })
await browser.close()
