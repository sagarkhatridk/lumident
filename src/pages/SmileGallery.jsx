import { useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, X } from 'lucide-react'
import { Img, Photo } from '../components/Img'
import { Heading, Rise } from '../components/Text'
import { BookingCta, PageHead } from '../components/Shared'
import images from '../data/images.json'
import { smiles } from '../data/content'

const kinds = ['All', 'Portraits', 'Close-ups', 'In the studio']
const checks = [
  ['Is the light the same?', 'A brighter “after” makes any tooth look whiter. Look at the skin and the background: if they changed too, so did the lamp.'],
  ['Is the angle the same?', 'A small tilt of the head hides crowding and evens out edges. Fair pairs are taken straight on, with the lips in the same position.'],
  ['When was “after”?', 'Gums settle and teeth can drift. A photograph taken a year later tells you more than one taken the same afternoon.'],
  ['Did the patient agree?', 'A clinic should be able to confirm written consent for every face and every tooth it publishes.'],
]

export default function SmileGallery() {
  const [kind, setKind] = useState('All')
  const [at, setAt] = useState(0)
  const box = useRef(null)
  const list = kind === 'All' ? smiles : smiles.filter((s) => s.kind === kind)
  const now = list[at] ?? list[0]
  const step = (d) => setAt((at + d + list.length) % list.length)

  return (
    <>
      <PageHead title="Smiles, without the before-and-after" lead="A real practice would show consented patient photographs here. LUMIDENT is a concept, so these are illustrative stock portraits. None of these people is a patient, and none of these smiles is our work." />
      <section className="wrap pb-(--section)" aria-label="Illustrative gallery">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter images">
          {kinds.map((k) => <button key={k} type="button" aria-pressed={kind === k} onClick={() => { setKind(k); setAt(0) }} className="chip">{k}</button>)}
        </div>
        <p className="sr-only" aria-live="polite">{list.length} images shown</p>
        <ul key={kind} className="mt-8 columns-2 gap-3 md:mt-12 md:gap-6 lg:columns-3">
          {list.map((s, i) => {
            const m = images[s.image]
            return (
              <li key={s.image} className="mb-3 break-inside-avoid md:mb-6">
                <button type="button" onClick={() => { setAt(i); box.current.showModal() }} className="group block w-full" aria-label={`Enlarge: ${s.alt}`}>
                  <Photo name={s.image} alt="" eager={i < 3} sizes="(min-width: 1024px) 31vw, 46vw" ratio={`${m.w}/${m.h}`} imgClass="transition-transform duration-1000 ease-(--ease-light) group-hover:scale-[1.03]" />
                </button>
              </li>
            )
          })}
        </ul>
      </section>

      <dialog
        ref={box}
        aria-label="Enlarged image"
        className="lightbox on-deep h-dvh w-full"
        onClick={(e) => e.target === e.currentTarget && box.current.close()}
        onKeyDown={(e) => { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1) }}
      >
        <div className="flex h-full flex-col bg-deep text-on-deep">
          <div className="flex justify-end p-3"><button type="button" aria-label="Close" onClick={() => box.current.close()} className="grid size-12 place-items-center"><X className="size-6" strokeWidth={1.5} aria-hidden="true" /></button></div>
          <div className="min-h-0 flex-1 px-4 md:px-16"><Img key={now.image} name={now.image} alt={now.alt} sizes="90vw" className="!object-contain" style={{ backgroundColor: 'transparent' }} /></div>
          <div className="flex items-center justify-between gap-4 p-4 md:px-16 md:py-6">
            <p aria-live="polite" className="text-on-deep-2"><span className="tabular-nums">{at + 1} of {list.length}</span><br />Illustrative image, not a patient</p>
            <div className="flex gap-2">
              <button type="button" aria-label="Previous image" onClick={() => step(-1)} className="grid size-12 place-items-center border border-on-deep/40 hover:bg-deep-2"><ArrowLeft className="size-5" strokeWidth={1.5} aria-hidden="true" /></button>
              <button type="button" aria-label="Next image" onClick={() => step(1)} className="grid size-12 place-items-center border border-on-deep/40 hover:bg-deep-2"><ArrowRight className="size-5" strokeWidth={1.5} aria-hidden="true" /></button>
            </div>
          </div>
        </div>
      </dialog>

      <section className="bg-paper-2">
        <div className="wrap section grid gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Heading className="max-w-[13ch] text-section">How to read anyone’s smile gallery</Heading>
            <Rise as="p" className="mt-6 max-w-[42ch] text-lead text-ink-2">Before-and-after photographs are easy to flatter. Four questions worth asking, wherever you end up being treated.</Rise>
          </div>
          <dl>
            {checks.map(([q, a]) => (
              <Rise key={q} className="border-t border-rule py-8 first:border-t-0 first:pt-0">
                <dt className="serif text-title">{q}</dt>
                <dd className="mt-3 max-w-[54ch] text-ink-2">{a}</dd>
              </Rise>
            ))}
          </dl>
        </div>
      </section>
      <BookingCta treatment="cosmetic-dentistry" title="Bring a photograph of a smile you like" />
    </>
  )
}
