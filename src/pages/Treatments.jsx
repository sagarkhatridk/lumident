import { Link } from '../components/Link'
import { Photo } from '../components/Img'
import { Heading, Rise } from '../components/Text'
import { BookingCta, PageHead } from '../components/Shared'
import { treatments } from '../data/treatments'

// Each entry gets its own placement, so seven treatments never read as a card grid.
const layout = [
  { photo: 'md:col-span-7', text: 'md:col-span-4 md:col-start-9', ratio: '3/2' },
  { photo: 'md:col-span-4 md:col-start-8 md:row-start-1', text: 'md:col-span-5 md:col-start-2 md:row-start-1', ratio: '3/4' },
  { photo: 'md:col-span-5 md:col-start-2', text: 'md:col-span-4 md:col-start-8', ratio: '4/5' },
  { photo: 'md:col-span-7 md:col-start-6 md:row-start-1 lg:col-span-8 lg:col-start-5', text: 'md:col-span-5 md:col-start-1 md:row-start-1 lg:col-span-4', ratio: '16/10' },
  { photo: 'md:col-span-6', text: 'md:col-span-4 md:col-start-8', ratio: '3/2' },
  { photo: 'md:col-span-6 md:col-start-7 md:row-start-1', text: 'md:col-span-4 md:col-start-2 md:row-start-1', ratio: '4/3' },
  { photo: 'md:col-span-5', text: 'md:col-span-5 md:col-start-7', ratio: '1/1' },
]

export default function Treatments() {
  return (
    <>
      <PageHead title="Seven kinds of care, one way of deciding" lead="For every treatment we explain what it involves, who it tends to suit and when we would suggest waiting. General information only: your own advice comes after an examination." />
      <nav aria-label="Treatments on this page" className="wrap">
        <ul className="flex flex-wrap gap-x-7 gap-y-1 border-y border-rule py-4">
          {treatments.map((t) => <li key={t.slug}><a href={`#${t.slug}`} className="inline-block py-2 text-ink-2 underline decoration-transparent underline-offset-4 transition-colors hover:text-ink hover:decoration-current">{t.name}</a></li>)}
        </ul>
      </nav>
      <div className="wrap grid gap-y-20 py-16 md:gap-y-32 md:py-28">
        {treatments.map((t, i) => {
          const l = layout[i]
          return (
            <article key={t.slug} id={t.slug} className="group grid-12 gap-y-6">
              <Link to={`/treatments/${t.slug}`} tabIndex={-1} aria-hidden="true" className={`col-span-12 block ${l.photo}`}>
                <Photo name={t.image} alt="" sizes="(min-width: 768px) 60vw, 92vw" ratio={l.ratio} imgClass="transition-transform duration-1000 ease-(--ease-light) group-hover:scale-[1.03]" eager={i === 0} />
              </Link>
              <div className={`col-span-12 self-end ${l.text}`}>
                <Heading className="text-section">{t.name}</Heading>
                <Rise>
                  <p className="mt-4 max-w-[40ch] text-lead text-ink-2">{t.line}</p>
                  <Link to={`/treatments/${t.slug}`} className="link mt-5">What it involves<span className="sr-only">: {t.name.toLowerCase()}</span></Link>
                </Rise>
              </div>
            </article>
          )
        })}
      </div>
      <BookingCta image="mug" title="Not sure which one you need? Start with the problem." />
    </>
  )
}
