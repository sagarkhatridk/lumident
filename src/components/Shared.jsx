import { ChevronRight } from 'lucide-react'
import { Link } from './Link'
import { Heading, Rise } from './Text'
import { Img } from './Img'
import { Mark } from './Logo'
import { useReveal } from '../lib/motion'

/** Opening of every inner page: title and lead on one shared baseline. */
export function PageHead({ title, lead, children }) {
  return (
    <div className="wrap grid gap-x-12 gap-y-6 pt-12 pb-14 md:pt-20 md:pb-20 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)] lg:items-end">
      <Heading as="h1" className="max-w-[17ch] text-page">{title}</Heading>
      <Rise delay={150}>
        <p className="max-w-[46ch] text-lead text-ink-2">{lead}</p>
        {children}
      </Rise>
    </div>
  )
}

const asks = [
  ['A missing tooth', 'dental-implants'],
  ['Straightening', 'clear-aligners'],
  ['A lighter shade', 'teeth-whitening'],
  ['A chipped tooth', 'cosmetic-dentistry'],
  ['A check-up, after a while', 'general-dentistry'],
]

/** Closing invitation. Each answer opens the request form with that treatment chosen. */
export function BookingCta({ treatment, image, title = 'What would you like to talk about?' }) {
  const ref = useReveal()
  return (
    <section className="relative isolate overflow-clip bg-paper-2">
      {/* A picture where the page has one to spare, otherwise the brand's two panes of light. */}
      <div ref={ref} className={`opens absolute inset-y-0 right-0 -z-10 w-[46%] md:block ${image ? 'hidden' : 'max-md:opacity-50'}`}>
        <div className="blind absolute inset-0 overflow-clip">
          {image ? <Img name={image} alt="" sizes="46vw" className="object-[50%_65%]" /> : <Mark className="absolute -top-[5%] right-[6%] h-[110%] w-auto text-paper" />}
        </div>
      </div>
      <div className="wrap section">
        <div className="max-w-2xl md:max-w-[50%] md:pr-10">
          <Heading>{title}</Heading>
          {treatment ? (
            <Rise>
              <p className="mt-6 max-w-[44ch] text-lead text-ink-2">Ask your questions first. A consultation is a conversation, and you can take the plan home before deciding.</p>
              <Link to={`/book?treatment=${treatment}`} className="btn mt-8">Request a consultation</Link>
            </Rise>
          ) : (
            <Rise>
              <ul className="mt-8 border-t border-field-edge/50">
                {asks.map(([label, slug]) => (
                  <li key={slug} className="border-b border-field-edge/50">
                    <Link to={`/book?treatment=${slug}`} className="group flex items-center justify-between py-4 text-lg transition-colors hover:text-sage">
                      {label}
                      <ChevronRight className="size-5 text-sage transition-transform duration-300 ease-(--ease-light) group-hover:translate-x-1.5" strokeWidth={1.5} aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
              <Link to="/book" className="btn mt-8">Book a Consultation</Link>
            </Rise>
          )}
        </div>
      </div>
    </section>
  )
}
