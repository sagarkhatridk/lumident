import { Photo } from '../components/Img'
import { Heading, Rise } from '../components/Text'
import { Accordion } from '../components/Accordion'
import { BookingCta, PageHead } from '../components/Shared'
import { steps, faqs } from '../data/content'

const wide = [false, true, false, true, false]

export default function PatientExperience() {
  return (
    <>
      <PageHead title="No surprises in the chair, or on the bill" lead="Most worry about dentistry is worry about not knowing. So here is what happens, in order, from the first visit to the call afterwards." />
      <ol>
        {steps.map((s, i) => {
          const flip = i % 2 === 1
          return (
            <li key={s.id} id={s.id} className={i % 2 ? 'bg-paper-2' : ''}>
              <div className="wrap grid-12 gap-y-8 py-16 md:py-28">
                <Photo name={s.image} alt={s.alt} eager={i === 0} sizes="(min-width: 768px) 55vw, 92vw" drift={3} ratio={wide[i] ? '3/2' : '5/4'} className={`col-span-12 ${flip ? 'md:col-span-6 md:col-start-7 md:row-start-1' : 'md:col-span-7'}`} />
                <div className={`col-span-12 self-center ${flip ? 'md:col-span-5 md:row-start-1' : 'md:col-span-5 md:pl-6 lg:col-span-4 lg:col-start-9 lg:pl-0'}`}>
                  <Heading className="text-section">{s.title}</Heading>
                  <Rise>
                    <div className="mt-6 max-w-[52ch] space-y-4">{s.body.map((p) => <p key={p}>{p}</p>)}</div>
                    <p className="mt-6 max-w-[42ch] border-l-2 border-sage pl-4 text-ink-2">{s.note}</p>
                  </Rise>
                </div>
              </div>
            </li>
          )
        })}
      </ol>
      <section id="faq" className="wrap section grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]">
        <Heading className="max-w-[12ch] text-section">Before you ask the front desk</Heading>
        <Accordion items={faqs} />
      </section>
      <BookingCta image="lamp" treatment="general-dentistry" title="Start with the conversation" />
    </>
  )
}
