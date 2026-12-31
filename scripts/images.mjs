// Downloads the source photos listed in photos.json (once) and writes responsive AVIF/WebP
// files to public/img plus a manifest with intrinsic sizes and a placeholder colour.
import fs from 'node:fs/promises'
import { existsSync } from 'node:fs'
import sharp from 'sharp'

const WIDTHS = [480, 800, 1200, 1800]
const photos = JSON.parse(await fs.readFile('scripts/photos.json', 'utf8'))
await fs.mkdir('assets-src', { recursive: true })
await fs.mkdir('public/img', { recursive: true })
const manifest = {}

async function one([name, { id, sat }]) {
  const src = `assets-src/${name}.jpg`
  if (!existsSync(src)) {
    const r = await fetch(`https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=srgb&w=2200`)
    if (!r.ok) throw new Error(`${name}: ${r.status}`)
    await fs.writeFile(src, Buffer.from(await r.arrayBuffer()))
  }
  const base = await sharp(src).rotate().modulate({ saturation: sat ?? 1 }).toBuffer()
  const { width, height } = await sharp(base).metadata()
  const px = await sharp(base).resize(1, 1).removeAlpha().raw().toBuffer()
  const widths = WIDTHS.filter((w) => w <= width)
  for (const w of widths) {
    const out = `public/img/${name}-${w}`
    if (existsSync(`${out}.avif`) && existsSync(`${out}.webp`)) continue
    const im = sharp(base).resize(w)
    await im.clone().avif({ quality: 52, effort: 4 }).toFile(`${out}.avif`)
    await im.clone().webp({ quality: 74 }).toFile(`${out}.webp`)
  }
  manifest[name] = { w: width, h: height, widths, c: '#' + px.toString('hex') }
}

const queue = Object.entries(photos)
await Promise.all(Array.from({ length: 4 }, async () => { while (queue.length) await one(queue.shift()) }))
const sorted = Object.fromEntries(Object.keys(photos).map((k) => [k, manifest[k]]))
await fs.writeFile('src/data/images.json', JSON.stringify(sorted, null, 1))
console.log(Object.keys(sorted).length, 'photos ready')
