import { useRef, useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Link } from '../components/Link'
import { Img, Photo } from '../components/Img'
import { Heading, Rise } from '../components/Text'
import { Accordion } from '../components/Accordion'
import { BookingCta } from '../components/Shared'
import { ShadeStudy } from '../components/ShadeStudy'
import { useGsap, usePreload } from '../lib/motion'
import { treatments } from '../data/treatments'
import { dentists, steps, faqs, testimonials, smiles } from '../data/content'

const headline = ['A more', 'thoughtful', 'approach to', 'modern dentistry']

function Hero() {
  const ref = useGsap(({ gsap }, el) => {
    const st = { trigger: el, start: 'top top', end: 'bottom top', scrub: true }
    gsap.to('[data-a]', { yPercent: 7, ease: 'none', scrollTrigger: st })
    gsap.to('[data-b]', { yPercent: -16, ease: 'none', scrollTrigger: st })
  }, '(min-width: 1024px)')
  return (
    <section ref={ref} className="relative overflow-clip lg:h-[calc(100svh-5rem)] lg:max-h-[62rem] lg:min-h-[36rem]">
      <div className="hero-img relative h-[52svh] min-h-72 overflow-clip lg:absolute lg:inset-y-0 lg:right-[21.5%] lg:h-auto lg:w-[32.5%]">
        <div data-a className="h-full w-full lg:-mt-[4%] lg:h-[108%]">
          <Img name="hero" alt="A woman smiling towards a window, dappled sunlight across her face" sizes="(min-width: 1024px) 45vw, 100vw" eager className="object-[60%_32%] lg:object-[62%_40%]" />
        </div>
      </div>
      <div data-b className="hero-img absolute right-0 bottom-[-6%] hidden h-[62%] w-[19.5%] overflow-clip lg:block" style={{ animationDelay: '0.3s' }}>
        <Img name="chair-light" alt="A pale upholstered chair beside a curtain in striped afternoon light" sizes="20vw" eager />
      </div>

      <div className="wrap relative lg:flex lg:h-full lg:flex-col lg:justify-end lg:pb-[clamp(2.5rem,6vh,4.5rem)]">
        <div className="pt-8 pb-14 lg:w-[45%] lg:py-0">
          <h1 className="text-hero">
            {headline.map((l, i) => <span key={l} className="hero-line lg:whitespace-nowrap" style={{ '--i': i }}><span>{l}{i < 3 ? ' ' : ''}</span></span>)}
          </h1>
          <div className="hero-fade mt-6 lg:mt-8">
            <p className="max-w-[36ch] text-lead text-ink-2">An independent studio for unhurried, clearly explained dental care.</p>
            <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-3">
              <Link to="/book" className="btn">Book a Consultation</Link>
              <Link to="/treatments" className="link">Explore treatments</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Intro() {
  return (
    <section className="wrap section grid-12 gap-y-12">
      <div className="col-span-12 lg:col-span-9">
        <Heading className="text-page">Good dentistry is mostly looking closely, then deciding what can be left alone.</Heading>
      </div>
      <Photo name="room-window" alt="A white treatment room with a dental chair, lamp and window blinds" sizes="(min-width: 768px) 34vw, 82vw" ratio="4/5" drift={5} className="col-span-10 md:col-span-5 lg:col-span-4 lg:col-start-2" />
      <Rise className="col-span-12 self-end md:col-span-6 md:col-start-7 lg:col-span-5 lg:col-start-7">
        <p className="text-lead">LUMIDENT is a small studio of four dentists. We book longer appointments, take plenty of photographs and explain what we find in words you would use yourself.</p>
        <p className="mt-5 text-ink-2">Then we give you a written plan and time to think. Some of those plans recommend treatment. Quite a few recommend a better toothbrush and a visit in the spring.</p>
        <Link to="/about" className="link mt-6">How the studio works</Link>
      </Rise>
    </section>
  )
}

function TreatmentIndex() {
  const [on, setOn] = useState(0)
  const near = usePreload()
  return (
    <section ref={near} className="bg-paper-2">
      <div className="wrap section">
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-4">
          <Heading className="max-w-[16ch] text-section">Treatments, from the routine to the complex</Heading>
          <Link to="/treatments" className="link">Compare all treatments</Link>
        </div>
        <div className="mt-12 grid gap-x-16 lg:mt-16 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
          <ul className="border-t border-rule">
            {treatments.map((t, i) => (
              <li key={t.slug} className="border-b border-rule">
                <Link to={`/treatments/${t.slug}`} onMouseEnter={() => setOn(i)} onFocus={() => setOn(i)} className="group grid grid-cols-[4.5rem_minmax(0,1fr)] items-center gap-x-5 py-4 lg:block lg:py-5">
                  <span className="block aspect-square overflow-clip lg:hidden"><Img name={t.image} alt="" sizes="72px" /></span>
                  <span className="min-w-0">
                    <span className={`serif block text-[clamp(1.5rem,1rem+1.9vw,2.625rem)] leading-[1.15] transition-[color,transform] duration-500 ease-(--ease-light) ${on === i ? 'lg:translate-x-4 lg:text-ink' : 'lg:text-muted'}`}>{t.name}</span>
                    <span className="mt-1 block text-[0.9688rem] leading-snug text-ink-2 lg:hidden">{t.line}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="relative hidden lg:block" aria-hidden="true">
            <div className="sticky top-28">
              <div className="relative aspect-[4/5] max-h-[68vh] w-full overflow-clip bg-paper-3">
                {treatments.map((t, i) => (
                  <div key={t.slug} className="absolute inset-0 transition-[clip-path] duration-900 ease-(--ease-light)" style={{ zIndex: on === i ? 2 : 1, clipPath: on === i ? 'polygon(0 0, 128% 0, 100% 100%, -28% 100%)' : 'polygon(0 0, 0 0, -28% 100%, -28% 100%)', transitionDelay: on === i ? '0s' : '0.9s', transitionDuration: on === i ? '0.9s' : '0s' }}>
                    <Img name={t.image} alt="" sizes="38vw" />
                  </div>
                ))}
              </div>
              <p className="mt-4 max-w-[40ch] text-ink-2">{treatments[on].line}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Studio() {
  return (
    <section className="pt-(--section)" aria-labelledby="studio-title">
      <div className="wrap grid gap-x-16 gap-y-5 pb-12 md:grid-cols-2 md:items-end md:pb-16">
        <Heading id="studio-title" className="max-w-[13ch] text-section">Rooms with windows, and doors that close</Heading>
        <Rise><p className="max-w-[48ch] text-lead text-ink-2">Three treatment rooms, each with daylight and a door. You will not hear another patient’s appointment, and nobody will hear yours.</p></Rise>
      </div>
      <Photo name="room-wide" alt="A wide, white treatment room with a single dental chair by the window" sizes="100vw" drift={6} className="h-[56svh] md:h-[82vh] md:max-h-[56rem]" />
      <div className="wrap grid-12 gap-y-12 pt-8 pb-(--section) md:pt-0">
        <figure className="col-span-8 md:col-span-4 md:col-start-2 md:-mt-24 lg:col-span-3 lg:col-start-2">
          <Photo name="waiting" alt="Two black leather chairs against a plain white wall" sizes="(min-width: 768px) 30vw, 65vw" ratio="3/4" />
          <figcaption className="mt-4 max-w-[30ch] text-ink-2">A waiting room for two, because we rarely keep anyone waiting.</figcaption>
        </figure>
        <figure className="col-span-8 col-start-5 md:col-span-3 md:col-start-7 md:mt-16 lg:col-span-3 lg:col-start-6">
          <Photo name="scanner" alt="A white panoramic dental X-ray machine" sizes="(min-width: 768px) 25vw, 65vw" ratio="4/5" delay={100} />
          <figcaption className="mt-4 max-w-[30ch] text-ink-2">Imaging down the hall, used when it would change the plan.</figcaption>
        </figure>
        <figure className="col-span-8 md:col-span-3 md:col-start-10 md:mt-40 lg:col-span-3 lg:col-start-10">
          <Photo name="lamp" alt="A gloved hand adjusting an overhead examination lamp" sizes="(min-width: 768px) 25vw, 65vw" ratio="3/4" delay={200} />
          <figcaption className="mt-4 max-w-[30ch] text-ink-2">Lamps set to a neutral white, then switched off to check by the window.</figcaption>
        </figure>
      </div>
    </section>
  )
}

function Team() {
  const [lead, ...rest] = dentists
  return (
    <section className="wrap section">
      <div className="grid-12 gap-y-10">
        <Photo name={lead.image} alt={lead.alt} sizes="(min-width: 1024px) 42vw, 92vw" ratio="4/5" drift={4} className="col-span-12 self-start md:col-span-5" imgClass="object-[50%_20%]" />
        <div className="col-span-12 flex flex-col justify-between gap-12 md:col-span-6 md:col-start-7">
          <div>
            <Heading className="max-w-[14ch] text-section">You will meet the person who treats you</Heading>
            <Rise>
              <blockquote className="serif mt-8 max-w-[26ch] text-title text-sage">“{lead.quote}”</blockquote>
              <p className="mt-4"><span className="font-[550]">{lead.name}</span><br /><span className="text-ink-2">{lead.role}</span></p>
            </Rise>
          </div>
          <ul className="grid grid-cols-3 gap-x-4 lg:gap-x-6">
            {rest.map((d, i) => (
              <li key={d.id}>
                <Link to={`/our-dentists#${d.id}`} className="group block">
                  <Photo name={d.image} alt={d.alt} sizes="(min-width: 768px) 16vw, 30vw" ratio="3/4" delay={i * 90} imgClass="object-[50%_20%] transition-transform duration-700 ease-(--ease-light) group-hover:scale-[1.04]" />
                  <span className="mt-3 block leading-snug font-[550]">{d.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="mt-10 flex flex-wrap items-baseline justify-between gap-x-10 gap-y-2">
        <Link to="/our-dentists" className="link">Read their profiles</Link>
        <p className="text-[0.9375rem] text-muted">Fictional profiles, shown with stock photography.</p>
      </div>
    </section>
  )
}

function Smiles() {
  const rail = useRef(null)
  const near = usePreload()
  const by = (d) => rail.current.scrollBy({ left: d * rail.current.clientWidth * 0.6, behavior: 'smooth' })
  const shown = [1, 8, 2, 6, 10, 5, 3].map((n) => smiles.find((s) => s.image === `smile-${n}`))
  return (
    <section ref={near} className="section overflow-clip pt-0!" aria-labelledby="smiles-title">
      <div className="wrap grid gap-x-16 gap-y-5 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] md:items-end">
        <Heading id="smiles-title" className="max-w-[15ch] text-section">A good result still looks like you</Heading>
        <Rise>
          <p className="max-w-[46ch] text-ink-2">These are illustrative portraits, not patients, and not results. We show them because they are the point: different teeth, different faces, nobody looking “done”.</p>
        </Rise>
      </div>
      <ul ref={rail} tabIndex={0} aria-label="Illustrative portraits, scrollable" className="no-bar mt-12 flex snap-x snap-proximity items-end gap-4 overflow-x-auto scroll-smooth px-(--gutter) pb-1 md:mt-16 md:gap-7 min-[1600px]:px-[calc((100vw-100rem)/2+var(--gutter))]" style={{ scrollPaddingInline: 'var(--gutter)' }}>
        {shown.map((s, i) => (
          <li key={s.image} className={`shrink-0 snap-start ${['w-[68vw] md:w-[27vw]', 'w-[78vw] md:w-[36vw]', 'w-[60vw] md:w-[22vw]'][i % 3]}`}>
            <Photo name={s.image} alt={s.alt} sizes="(min-width: 768px) 36vw, 78vw" ratio={['4/5', '4/3', '3/4'][i % 3]} imgClass="object-[50%_30%]" />
          </li>
        ))}
      </ul>
      <div className="wrap mt-8 flex items-center justify-between gap-6">
        <Link to="/smile-gallery" className="link">Open the smile gallery</Link>
        <div className="flex gap-2">
          <button type="button" aria-label="Scroll portraits back" onClick={() => by(-1)} className="chip grid size-12 place-items-center p-0!"><ArrowLeft className="size-5" strokeWidth={1.5} aria-hidden="true" /></button>
          <button type="button" aria-label="Scroll portraits forward" onClick={() => by(1)} className="chip grid size-12 place-items-center p-0!"><ArrowRight className="size-5" strokeWidth={1.5} aria-hidden="true" /></button>
        </div>
      </div>
    </section>
  )
}

function Process() {
  return (
    <section className="on-deep bg-deep text-on-deep">
      <div className="wrap section grid gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Heading className="max-w-[12ch] text-section">From first hello to the follow-up call</Heading>
          <Photo name="consult-desk" alt={steps[0].alt} sizes="(min-width: 1024px) 40vw, 92vw" ratio="3/2" className="mt-10" />
          <Link to="/patient-experience" className="link mt-8">See the full patient experience</Link>
        </div>
        <ol className="lg:pt-2">
          {steps.map((s, i) => (
            <Rise as="li" key={s.id} className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-4 border-t border-on-deep/20 py-8 first:border-t-0 first:pt-0 md:grid-cols-[4.5rem_minmax(0,1fr)] md:py-10">
              <span className="serif text-title text-sage-soft tabular-nums" aria-hidden="true">{i + 1}</span>
              <div>
                <h3 className="text-title">{s.title}</h3>
                <p className="mt-3 max-w-[48ch] text-on-deep-2">{s.short}</p>
              </div>
            </Rise>
          ))}
        </ol>
      </div>
    </section>
  )
}

function Testimonials() {
  const [i, setI] = useState(0)
  const n = testimonials.length
  const t = testimonials[i]
  return (
    <section className="wrap section grid-12 gap-y-10" aria-label="Sample testimonials">
      <div className="col-span-12 lg:col-span-10" aria-live="polite">
        {/* Every quote shares one grid cell, so the section never changes height. */}
        <div className="grid">
          {testimonials.map((x, k) => (
            <blockquote key={x.q} aria-hidden={k !== i} className={`serif col-start-1 row-start-1 max-w-[25ch] text-section transition-[opacity,transform] duration-600 ease-(--ease-light) ${k === i ? 'opacity-100' : 'invisible translate-y-3 opacity-0'}`}>“{x.q}”</blockquote>
          ))}
        </div>
      </div>
      <div className="col-span-12 flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
        <div>
          <p className="font-[550]">{t.who}</p>
          <p className="mt-1 max-w-[52ch] text-[0.9375rem] text-muted">Written for this concept to show how patient feedback would appear. No real patient said this.</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="mr-3 text-ink-2 tabular-nums">{i + 1} of {n}</span>
          <button type="button" aria-label="Previous testimonial" onClick={() => setI((i + n - 1) % n)} className="chip grid size-12 place-items-center p-0!"><ArrowLeft className="size-5" strokeWidth={1.5} aria-hidden="true" /></button>
          <button type="button" aria-label="Next testimonial" onClick={() => setI((i + 1) % n)} className="chip grid size-12 place-items-center p-0!"><ArrowRight className="size-5" strokeWidth={1.5} aria-hidden="true" /></button>
        </div>
      </div>
    </section>
  )
}

function Faq() {
  return (
    <section className="wrap pb-(--section)">
      <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]">
        <div>
          <Heading className="max-w-[12ch] text-section">Questions people ask first</Heading>
          <p className="mt-5 max-w-[36ch] text-ink-2">Something else on your mind? <Link to="/contact" className="underline underline-offset-4 hover:text-sage">Write to the front desk</Link>.</p>
        </div>
        <Accordion items={faqs.slice(0, 5)} />
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <Intro />
      <TreatmentIndex />
      <Studio />
      <ShadeStudy />
      <Team />
      <Smiles />
      <Process />
      <Testimonials />
      <Faq />
      <BookingCta image="white-light" />
    </>
  )
}
