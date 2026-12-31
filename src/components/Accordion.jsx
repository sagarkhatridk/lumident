import { useId, useState } from 'react'
import { Plus } from 'lucide-react'

export function Accordion({ items, level: H = 'h3' }) {
  const [open, setOpen] = useState(0)
  const id = useId()
  return (
    <div className="border-t border-rule">
      {items.map(([q, a], i) => (
        <div key={q} className="border-b border-rule">
          <H className="!font-sans !tracking-normal">
            <button
              type="button"
              aria-expanded={open === i}
              aria-controls={`${id}-${i}`}
              onClick={() => setOpen(open === i ? -1 : i)}
              className="flex w-full items-start justify-between gap-6 py-6 text-left text-lg font-[550] leading-snug transition-colors hover:text-sage md:text-xl"
            >
              {q}
              <Plus className="acc-mark mt-0.5 size-6 shrink-0 text-sage" strokeWidth={1.5} aria-hidden="true" />
            </button>
          </H>
          <div id={`${id}-${i}`} className="acc-body" data-open={open === i}>
            <div><p className="max-w-[62ch] pb-7 text-ink-2">{a}</p></div>
          </div>
        </div>
      ))}
    </div>
  )
}
