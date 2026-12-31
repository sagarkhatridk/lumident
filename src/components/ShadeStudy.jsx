import { useState } from 'react'
import { Img } from './Img'
import { Heading, Rise } from './Text'

const lights = [
  { id: 'day', label: 'North daylight', wash: null, text: 'Even and neutral. Small differences between neighbouring shades are easiest to see, so this is the light we use to choose.' },
  { id: 'office', label: 'Office strip light', wash: 'oklch(89% 0.07 165)', text: 'Often slightly green. Ivory tones turn dull, and a shade that looked lively by the window can seem grey.' },
  { id: 'lamp', label: 'Evening lamp', wash: 'oklch(80% 0.115 68)', text: 'Warm and forgiving. Everything drifts towards honey, which makes it easy to choose a shade that is too light.' },
]

/** One photograph under three lights: why the studio picks shades by the window. */
export function ShadeStudy() {
  const [on, setOn] = useState(0)
  const move = (e) => {
    const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]
    if (!d) return
    e.preventDefault()
    const n = (on + d + lights.length) % lights.length
    setOn(n)
    e.currentTarget.children[n].focus()
  }
  return (
    // The section takes the photograph's own white, so the wash can light the whole room at once.
    <section className="relative isolate overflow-clip bg-shade" aria-labelledby="shade-title">
      <div className="wrap grid gap-x-12 gap-y-7 pt-16 pb-10 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] md:pt-28 md:pb-4">
        <Heading id="shade-title" className="max-w-[15ch] text-section">The same teeth, in three different lights</Heading>
        <Rise>
          <div role="radiogroup" aria-label="Choose a light" onKeyDown={move} className="flex flex-wrap gap-2">
            {lights.map((l, i) => (
              <button key={l.id} type="button" role="radio" aria-checked={on === i} tabIndex={on === i ? 0 : -1} onClick={() => setOn(i)} className="chip">{l.label}</button>
            ))}
          </div>
          <p aria-live="polite" className="mt-5 min-h-30 max-w-[46ch] md:min-h-24">{lights[on].text}</p>
        </Rise>
      </div>
      <div className="h-[19rem] overflow-clip md:h-[min(46vw,42rem)]">
        <Img name="shade-tabs" alt="Tooth shade tabs, from pale ivory to deep honey, standing in a holder" sizes="(min-width: 768px) 100vw, 190vw" className="object-[35%_38%] mask-[linear-gradient(transparent,black_18%)]" style={{ backgroundColor: 'transparent' }} />
      </div>
      {lights.map((l, i) => l.wash && <div key={l.id} aria-hidden="true" className="lightwash pointer-events-none absolute inset-0" style={{ background: l.wash, opacity: on === i ? 1 : 0 }} />)}
    </section>
  )
}
