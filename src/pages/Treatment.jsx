import { useParams } from 'react-router-dom'
import { Link } from '../components/Link'
import { Photo } from '../components/Img'
import { Heading, Rise } from '../components/Text'
import { Accordion } from '../components/Accordion'
import { BookingCta } from '../components/Shared'
import { treatments, bySlug } from '../data/treatments'
import NotFound from './NotFound'

export default function Treatment() {
  const { slug } = useParams()
  const t = bySlug[slug]
  if (!t) return <NotFound />
  const next = treatments[(treatments.indexOf(t) + 1) % treatments.length]
  // Keyed so that state and reveals start fresh when moving between treatments.
  return (
    <div key={slug}>
      <section className="wrap grid-12 gap-y-10 pt-10 pb-(--section) md:pt-16">
        <div className="col-span-12 flex flex-col justify-between gap-10 lg:col-span-6">
          <div>
            <Link to="/treatments" className="text-ink-2 underline underline-offset-4 hover:text-ink">All treatments</Link>
            <Heading as="h1" className="mt-6 max-w-[15ch] text-page">{t.title}</Heading>
          </div>
          <Rise delay={120}>
            <p className="max-w-[50ch] text-lead text-ink-2">{t.intro}</p>
            <Link to={`/book?treatment=${t.slug}`} className="btn mt-8">Request a consultation</Link>
          </Rise>
        </div>
        <Photo name={t.image} alt={t.alt} eager sizes="(min-width: 1024px) 42vw, 92vw" drift={3} className="col-span-12 aspect-[4/3] lg:col-span-5 lg:col-start-8 lg:aspect-[4/5]" />
      </section>

      <section className="bg-paper-2">
        <div className="wrap section grid gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]">
          <Heading className="text-section">What it involves</Heading>
          <Rise className="max-w-[64ch] space-y-5 text-lead">
            {t.involves.map((p) => <p key={p}>{p}</p>)}
          </Rise>
        </div>
      </section>

      <section className="wrap section grid gap-x-16 gap-y-14 md:grid-cols-2">
        <div>
          <Heading className="text-title">Who may benefit</Heading>
          <Rise as="ul" className="mt-6 border-t border-rule text-lead">
            {t.benefit.map((b) => <li key={b} className="border-b border-rule py-4">{b}</li>)}
          </Rise>
        </div>
        <div className="md:pt-24">
          <Heading className="text-title">When we might suggest waiting</Heading>
          <Rise as="p" className="serif mt-6 max-w-[30ch] text-[clamp(1.5rem,1.2rem+1.1vw,2.125rem)] leading-[1.28] text-sage">{t.pause}</Rise>
        </div>
      </section>

      <section className="on-deep bg-deep text-on-deep">
        <div className="wrap section">
          <Heading className="text-section">How it usually goes</Heading>
          <ol className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
            {t.process.map(([h, p], i) => (
              <Rise as="li" key={h} delay={i * 80} className="border-t border-on-deep/30 pt-5">
                <h3 className="text-title">{i + 1}. {h}</h3>
                <p className="mt-3 max-w-[36ch] text-on-deep-2">{p}</p>
              </Rise>
            ))}
          </ol>
        </div>
      </section>

      <section className="wrap section grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]">
        <div>
          <Heading className="max-w-[12ch] text-section">Common questions</Heading>
          <p className="mt-5 max-w-[36ch] text-ink-2">General information, not personal advice. Your dentist will talk through what applies to you.</p>
        </div>
        <Accordion items={t.faqs} />
      </section>

      <BookingCta treatment={t.slug} title={`Talk to us about ${t.name.toLowerCase()}`} />

      <Link to={`/treatments/${next.slug}`} className="group block">
        <div className="wrap flex flex-wrap items-baseline justify-between gap-x-10 gap-y-2 py-12 md:py-16">
          <span className="text-ink-2">Next treatment</span>
          <span className="serif text-section transition-colors duration-300 group-hover:text-sage">{next.name}</span>
        </div>
      </Link>
    </div>
  )
}
