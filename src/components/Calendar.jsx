import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { hours } from '../data/site'

const MONTHS_AHEAD = 3
const pad = (n) => String(n).padStart(2, '0')
export const iso = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
export const fromIso = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d) }
export const longDate = (s) => fromIso(s).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
/** Opening hours for a date, with Monday first to match the data. */
export const hoursFor = (d) => hours[(d.getDay() + 6) % 7]
const heads = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

export function Calendar({ value, onChange, describedBy, invalid }) {
  const [today] = useState(() => { const d = new Date(); d.setHours(0, 0, 0, 0); return d })
  const limit = new Date(today.getFullYear(), today.getMonth() + MONTHS_AHEAD + 1, 0)
  const open = (d) => d > today && d <= limit && hoursFor(d).open
  const [view, setView] = useState(() => {
    // Open on the first month with a bookable day: on the 31st, that is next month.
    const d = value ? fromIso(value) : new Date(today)
    while (!value && !open(d)) d.setDate(d.getDate() + 1)
    return new Date(d.getFullYear(), d.getMonth(), 1)
  })
  const count = new Date(view.getFullYear(), view.getMonth() + 1, 0).getDate()
  const days = Array.from({ length: count }, (_, i) => new Date(view.getFullYear(), view.getMonth(), i + 1))
  const [cursor, setCursor] = useState(null)
  const grid = useRef(null)
  const firstOpen = days.find(open)
  const stop = [cursor, value].find((s) => s && days.some((d) => iso(d) === s && open(d))) ?? (firstOpen && iso(firstOpen))

  const months = (view.getFullYear() - today.getFullYear()) * 12 + view.getMonth() - today.getMonth()
  const shift = (n) => { setCursor(null); setView(new Date(view.getFullYear(), view.getMonth() + n, 1)) }

  const want = useRef(false)
  useEffect(() => {
    if (!want.current) return
    want.current = false
    grid.current.querySelector(`[data-d="${cursor}"]`)?.focus()
  }, [cursor, view])

  const onKey = (e) => {
    const jump = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: 7, ArrowUp: -7 }[e.key]
    if (!jump) return
    e.preventDefault()
    const d = fromIso(e.target.dataset.d)
    // Step past closed days so the arrow keys always land on something selectable.
    for (let i = 0; i < 10; i++) {
      d.setDate(d.getDate() + jump)
      if (d <= today || d > limit) return
      if (open(d)) break
    }
    want.current = true
    setCursor(iso(d))
    if (d.getMonth() !== view.getMonth()) setView(new Date(d.getFullYear(), d.getMonth(), 1))
  }

  return (
    <div role="group" aria-label="Preferred date" aria-describedby={describedBy} data-invalid={invalid}>
      <div className="mb-3 flex items-center justify-between">
        <button type="button" aria-label="Previous month" disabled={months <= 0} onClick={() => shift(-1)} className="-ml-3 grid size-11 place-items-center disabled:opacity-30"><ChevronLeft className="size-5" strokeWidth={1.5} aria-hidden="true" /></button>
        <p aria-live="polite" className="serif text-title">{view.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}</p>
        <button type="button" aria-label="Next month" disabled={months >= MONTHS_AHEAD} onClick={() => shift(1)} className="-mr-3 grid size-11 place-items-center disabled:opacity-30"><ChevronRight className="size-5" strokeWidth={1.5} aria-hidden="true" /></button>
      </div>
      <div className="grid grid-cols-7 text-center text-[0.875rem] text-muted" aria-hidden="true">{heads.map((h) => <span key={h} className="py-2">{h}</span>)}</div>
      <div ref={grid} onKeyDown={onKey} className="grid grid-cols-7 gap-px tabular-nums">
        {days.map((d, i) => {
          const s = iso(d)
          const ok = open(d)
          const on = value === s
          return (
            <button
              key={s} type="button" data-d={s} disabled={!ok} aria-pressed={on} tabIndex={s === stop ? 0 : -1}
              aria-label={`${d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })}${ok ? '' : ', unavailable'}`}
              onClick={() => { setCursor(s); onChange(s) }}
              style={i === 0 ? { gridColumnStart: ((d.getDay() + 6) % 7) + 1 } : undefined}
              className={`grid h-12 place-items-center rounded-[2px] transition-colors ${on ? 'bg-deep font-[550] text-on-deep' : ok ? 'bg-paper-2 hover:bg-sage-soft' : 'text-muted/60 line-through decoration-1'}`}
            >
              {d.getDate()}
            </button>
          )
        })}
      </div>
    </div>
  )
}
