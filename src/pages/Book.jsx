import { useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Check } from 'lucide-react'
import { Link } from '../components/Link'
import { Field, FieldError } from '../components/Field'
import { Calendar, fromIso, hoursFor, longDate } from '../components/Calendar'
import { Img } from '../components/Img'
import { check } from '../lib/form'
import { treatments, bySlug } from '../data/treatments'
import { site } from '../data/site'

const stages = [
  { title: 'What can we help with?', keys: ['treatment'] },
  { title: 'When would suit you?', keys: ['date', 'time'] },
  { title: 'How should we reach you?', keys: ['name', 'email', 'phone'] },
]
const all = [...treatments.map((t) => [t.slug, t.name]), ['not-sure', 'Not sure yet']]
const label = (slug) => bySlug[slug]?.name ?? (slug ? 'Not sure yet' : '')
const mins = (t) => { const [h, m] = t.split(':').map(Number); return h * 60 + m }

/** Forty-five minute consultations inside that day's opening hours. */
function slotsFor(date) {
  if (!date) return []
  const { open, close } = hoursFor(fromIso(date))
  const out = []
  for (let m = mins(open); m + 45 <= mins(close); m += 75) out.push(`${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`)
  return out
}

function Radios({ name, options, value, onChange, error, className }) {
  const move = (e) => {
    const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]
    if (!d) return
    e.preventDefault()
    const i = Math.max(0, options.findIndex(([v]) => v === value))
    const n = (i + d + options.length) % options.length
    onChange(options[n][0])
    e.currentTarget.children[n].focus()
  }
  const none = !options.some(([v]) => v === value)
  return (
    <div role="radiogroup" aria-label={name} aria-invalid={error ? 'true' : undefined} aria-describedby={error ? `${name}-error` : undefined} onKeyDown={move} className={className}>
      {options.map(([v, l], i) => (
        <button key={v} type="button" role="radio" aria-checked={value === v} tabIndex={value === v || (none && i === 0) ? 0 : -1} onClick={() => onChange(v)} className="chip">{l}</button>
      ))}
    </div>
  )
}

const blank = { treatment: '', date: '', time: '', name: '', email: '', phone: '', message: '' }

export default function Book() {
  const [params] = useSearchParams()
  const [v, setV] = useState(blank)
  const [stage, setStage] = useState(0)
  const [errors, setErrors] = useState({})
  const [done, setDone] = useState(false)
  const head = useRef(null)
  const form = useRef(null)
  const moved = useRef(false)

  // Read after mount: the prerendered page is shared by every query string.
  const wanted = params.get('treatment')
  useEffect(() => { if (bySlug[wanted]) setV((x) => ({ ...x, treatment: wanted })) }, [wanted])

  useEffect(() => {
    if (!moved.current) return
    head.current?.focus({ preventScroll: true })
    head.current?.scrollIntoView({ block: 'start', behavior: 'instant' })
  }, [stage, done])

  const set = (k, val) => {
    setV((x) => ({ ...x, [k]: val, ...(k === 'date' && !slotsFor(val).includes(x.time) ? { time: '' } : {}) }))
    setErrors(({ [k]: _, ...rest }) => rest)
  }
  const go = (n) => { moved.current = true; setErrors({}); setStage(n) }
  const submit = (e) => {
    e.preventDefault()
    const bad = check(v, stages[stage].keys)
    setErrors(bad)
    if (Object.keys(bad).length) {
      requestAnimationFrame(() => form.current.querySelector('input[aria-invalid="true"], [data-invalid="true"] button[tabindex="0"], [role="radiogroup"][aria-invalid="true"] [tabindex="0"]')?.focus())
      return
    }
    if (stage < 2) return go(stage + 1)
    moved.current = true
    setDone(true)
  }
  const input = (k) => ({ name: k, value: v[k], error: errors[k], onChange: (e) => set(k, e.target.value), onBlur: () => v[k] && setErrors((x) => ({ ...x, ...check(v, [k]) })) })

  const summary = [
    ['Treatment', label(v.treatment), 0],
    ['Day', v.date && longDate(v.date), 1],
    ['Time', v.time, 1],
  ]

  if (done) {
    const first = v.name.trim().split(' ')[0]
    return (
      <section className="wrap grid gap-x-16 gap-y-10 py-14 md:py-24 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <div>
          <span className="grid size-14 place-items-center bg-sage text-paper"><Check className="size-7" strokeWidth={1.5} aria-hidden="true" /></span>
          <h1 ref={head} tabIndex={-1} className="mt-8 max-w-[14ch] scroll-mt-40 text-page">Thank you, {first}. That’s everything.</h1>
          <p className="mt-6 max-w-[48ch] text-lead text-ink-2">In a working practice, the front desk would now check the diary and confirm by email. Because LUMIDENT is a demonstration, your request was not sent, saved or booked.</p>
          <dl className="mt-10 max-w-xl border-t border-rule">
            {[['Treatment', label(v.treatment)], ['Requested for', `${longDate(v.date)}, ${v.time}`], ['Reply to', v.email], ['Phone', v.phone], ...(v.message.trim() ? [['Message', v.message]] : [])].map(([k, x]) => (
              <div key={k} className="grid gap-x-6 border-b border-rule py-4 sm:grid-cols-[9rem_minmax(0,1fr)]"><dt className="text-ink-2">{k}</dt><dd className="font-[550] break-words">{x}</dd></div>
            ))}
          </dl>
          <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3">
            <Link to="/patient-experience" className="btn">See what a first visit is like</Link>
            <button type="button" className="link" onClick={() => { setV(blank); setStage(0); setErrors({}); setDone(false) }}>Start another request</button>
          </div>
        </div>
        <div className="hidden aspect-[3/4] overflow-clip lg:block"><Img name="mug" alt="A wooden toothbrush standing in a handmade white mug" sizes="35vw" /></div>
      </section>
    )
  }

  return (
    <div className="wrap grid gap-x-16 gap-y-10 pt-10 pb-(--section) md:pt-16 lg:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)]">
      <div>
        <h1 className="max-w-[16ch] text-page">Request a consultation</h1>
        <p className="mt-5 max-w-[60ch] border-l-2 border-sage pl-4 text-ink-2">This is a demonstration form for a fictional clinic. Nothing you enter leaves this page or is saved, so please use made-up details.</p>

        <form ref={form} noValidate onSubmit={submit} className="mt-10 border-t border-rule pt-8 md:mt-14 md:pt-10">
          <p className="text-ink-2" aria-live="polite">Step {stage + 1} of 3</p>
          <h2 ref={head} tabIndex={-1} className="mt-3 scroll-mt-28 text-section">{stages[stage].title}</h2>

          {stage === 0 && (
            <div className="mt-8">
              <Radios name="Preferred treatment" options={all} value={v.treatment} error={errors.treatment} onChange={(x) => set('treatment', x)} className="grid gap-2.5 sm:grid-cols-2" />
              <FieldError id="Preferred treatment-error">{errors.treatment}</FieldError>
              {bySlug[v.treatment] && <p className="mt-5 text-ink-2">{bySlug[v.treatment].line}</p>}
            </div>
          )}

          {stage === 1 && (
            <div className="mt-8 grid gap-x-12 gap-y-10 md:grid-cols-2">
              <div>
                <Calendar value={v.date} onChange={(x) => set('date', x)} invalid={!!errors.date} describedBy={errors.date ? 'date-error' : undefined} />
                <FieldError id="date-error">{errors.date}</FieldError>
              </div>
              <div>
                <h3 className="mb-4 !font-sans text-lg font-[550] !tracking-normal">{v.date ? longDate(v.date) : 'Preferred time'}</h3>
                {v.date
                  ? <Radios name="Preferred time" options={slotsFor(v.date).map((s) => [s, s])} value={v.time} error={errors.time} onChange={(x) => set('time', x)} className="grid grid-cols-3 gap-2 text-center tabular-nums *:text-center" />
                  : <p className="text-ink-2">Choose a day to see its times. We are closed on Sundays, and stay open until 20:00 on Wednesdays.</p>}
                <FieldError id="Preferred time-error">{v.date && errors.time}</FieldError>
              </div>
            </div>
          )}

          {stage === 2 && (
            <div className="mt-8 grid gap-x-6 gap-y-6 sm:grid-cols-2">
              <Field label="Patient name" className="sm:col-span-2" autoComplete="name" {...input('name')} />
              <Field label="Email" type="email" inputMode="email" autoComplete="email" {...input('email')} />
              <Field label="Phone" type="tel" inputMode="tel" autoComplete="tel" {...input('phone')} />
              <Field label="Additional message" as="textarea" optional className="sm:col-span-2" name="message" value={v.message} maxLength={600} onChange={(e) => set('message', e.target.value)} hint="For example, if you are nervous or need step-free access." />
            </div>
          )}

          <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3">
            <button type="submit" className="btn max-sm:w-full">{stage < 2 ? 'Continue' : 'Send demo request'}</button>
            {stage > 0 && <button type="button" className="link" onClick={() => go(stage - 1)}>Back</button>}
          </div>
        </form>
      </div>

      <aside aria-label="Your request" className="lg:sticky lg:top-28 lg:self-start">
        <div className="bg-paper-2 p-6 md:p-8">
          <h2 className="text-title">Your request</h2>
          <dl className="mt-5 border-t border-rule">
            {summary.map(([k, x, n]) => (
              <div key={k} className="flex min-h-14 items-center justify-between gap-6 border-b border-rule py-3">
                <dt className="text-ink-2">{k}</dt>
                <dd className="text-right font-[550]">
                  {!x ? <span className="font-normal text-muted">Not chosen yet</span> : stage > n ? <button type="button" className="text-right underline underline-offset-4 hover:text-sage" onClick={() => go(n)} aria-label={`Change ${k.toLowerCase()}: ${x}`}>{x}</button> : x}
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 text-ink-2">A first consultation lasts about forty-five minutes. Rather talk? The demo line is <a href={site.phone.href} className="whitespace-nowrap text-ink underline underline-offset-4">{site.phone.label}</a>.</p>
        </div>
      </aside>
    </div>
  )
}
