import { useEffect, useRef, useState } from 'react'
import { Check, MessageCircle } from 'lucide-react'
import { Link } from '../components/Link'
import { Field } from '../components/Field'
import { Heading, Rise } from '../components/Text'
import { PageHead } from '../components/Shared'
import { StudioMap } from '../components/StudioMap'
import { Photo } from '../components/Img'
import { check } from '../lib/form'
import { site, hours } from '../data/site'

const openers = ['I’d like to book a first consultation.', 'I have toothache. Can you see me today?', 'I have a question about costs.']

function WhatsApp() {
  const [msg, setMsg] = useState(openers[0])
  const [note, setNote] = useState(false)
  return (
    <div>
      <Heading className="text-title">Message us on WhatsApp</Heading>
      <p className="mt-3 text-ink-2">Pick an opening line, or write your own later. Demo number <span className="whitespace-nowrap tabular-nums">{site.whatsapp.label}</span>.</p>
      <div className="mt-5 grid gap-2" role="group" aria-label="Opening message">
        {openers.map((o) => <button key={o} type="button" aria-pressed={msg === o} onClick={() => { setMsg(o); setNote(false) }} className="chip">{o}</button>)}
      </div>
      {site.demo
        ? <button type="button" onClick={() => setNote(true)} className="btn mt-5 max-sm:w-full"><MessageCircle className="size-5" strokeWidth={1.5} aria-hidden="true" />Open WhatsApp</button>
        : <a href={`https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(msg)}`} target="_blank" rel="noreferrer" className="btn mt-5 max-sm:w-full"><MessageCircle className="size-5" strokeWidth={1.5} aria-hidden="true" />Open WhatsApp</a>}
      <p role="status" className="mt-4 min-h-14 text-ink-2">{note && `This is a demonstration number, so no chat opens. On a live site, WhatsApp would start with: “${msg}”`}</p>
    </div>
  )
}

function ContactForm() {
  const blank = { name: '', email: '', topic: '' }
  const [v, setV] = useState(blank)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)
  const form = useRef(null)
  const ok = useRef(null)
  useEffect(() => { if (sent) ok.current.focus() }, [sent])
  const input = (k) => ({ name: k, value: v[k], error: errors[k], onChange: (e) => { setV({ ...v, [k]: e.target.value }); setErrors(({ [k]: _, ...r }) => r) } })
  const submit = (e) => {
    e.preventDefault()
    const bad = check(v, ['name', 'email', 'topic'])
    setErrors(bad)
    if (Object.keys(bad).length) return requestAnimationFrame(() => form.current.querySelector('[aria-invalid="true"]')?.focus())
    setSent(true)
  }
  if (sent) return (
    <div ref={ok} tabIndex={-1} className="outline-none">
      <span className="grid size-12 place-items-center bg-sage text-paper"><Check className="size-6" strokeWidth={1.5} aria-hidden="true" /></span>
      <h2 className="mt-6 text-section">Your message is complete</h2>
      <p className="mt-4 max-w-[46ch] text-lead text-ink-2">The front desk of a real studio would reply within one working day. This is a demonstration, so nothing was sent or saved.</p>
      <button type="button" className="link mt-5" onClick={() => { setV(blank); setSent(false) }}>Write another message</button>
    </div>
  )
  return (
    <form ref={form} noValidate onSubmit={submit}>
      <Heading className="text-section">Write to the front desk</Heading>
      <p className="mt-4 max-w-[52ch] text-ink-2">A demonstration form: nothing is sent or saved. Please use made-up details, and never put medical information in a web form like this one.</p>
      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        <Field label="Name" autoComplete="name" {...input('name')} />
        <Field label="Email" type="email" inputMode="email" autoComplete="email" {...input('email')} />
        <Field label="Message" as="textarea" className="sm:col-span-2" {...input('topic')} />
      </div>
      <button type="submit" className="btn mt-7 max-sm:w-full">Send demo message</button>
    </form>
  )
}

export default function Contact() {
  // Set after mount so the prerendered page does not freeze the build day.
  const [today, setToday] = useState(-1)
  useEffect(() => setToday((new Date().getDay() + 6) % 7), [])
  return (
    <>
      <PageHead title="Come in, call, or write first" lead="The front desk is the quickest way to an answer. For anything that needs an appointment, use the request form.">
        <Link to="/book" className="btn mt-7">Request an appointment</Link>
      </PageHead>

      <section className="grid md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]" aria-label="Location and hours">
        <figure className="relative h-[24rem] md:h-auto md:min-h-[38rem]">
          <div className="absolute inset-0"><StudioMap /></div>
          <figcaption className="absolute bottom-0 left-0 bg-paper px-4 py-2 text-[0.9375rem] text-ink-2">Illustrated map of a fictional address</figcaption>
        </figure>
        <div className="on-deep flex flex-col justify-between gap-12 bg-deep px-(--gutter) py-12 text-on-deep md:px-8 md:py-16 lg:px-12">
          <div>
            <h2 className="text-title">Find us</h2>
            <address className="mt-4 text-lead text-on-deep-2 not-italic">{site.address.slice(1).map((l) => <span key={l} className="block">{l}</span>)}</address>
            <p className="mt-4 text-lead">
              <a href={site.phone.href} className="inline-block py-1 tabular-nums underline underline-offset-4">{site.phone.label}</a><br />
              <a href={`mailto:${site.email}`} className="inline-block py-1 underline underline-offset-4">{site.email}</a>
            </p>
            <p className="mt-3 text-[0.9375rem] text-on-deep-2">Fictional details. The phone numbers are reserved for drama use and connect to nobody.</p>
          </div>
          <div>
            <h2 className="text-title">Opening hours</h2>
            <dl className="mt-4 tabular-nums">
              {hours.map((h, i) => (
                <div key={h.day} className={`flex justify-between border-t border-on-deep/20 py-2.5 ${i === today ? 'font-[600]' : 'text-on-deep-2'}`}>
                  <dt>{h.day}{i === today && ' (today)'}</dt>
                  <dd>{h.open ? `${h.open} to ${h.close}` : 'Closed'}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="wrap section grid gap-x-20 gap-y-16 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <ContactForm />
        <WhatsApp />
      </section>

      <section className="bg-paper-2">
        <div className="wrap grid-12 items-center gap-y-8 py-16 md:py-24">
          <Photo name="cast" alt="A plaster cast of a full set of teeth on a white table" sizes="(min-width: 768px) 40vw, 92vw" ratio="3/2" className="col-span-12 md:col-span-5" />
          <div className="col-span-12 md:col-span-6 md:col-start-7">
            <Heading className="text-section">In pain today?</Heading>
            <Rise>
              <p className="mt-5 max-w-[48ch] text-lead text-ink-2">Call as early as you can. We hold time each day for urgent appointments. For heavy bleeding, trouble breathing or spreading swelling, go straight to emergency medical care.</p>
            </Rise>
          </div>
        </div>
      </section>
    </>
  )
}
