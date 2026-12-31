import { Link } from '../components/Link'
import { Photo } from '../components/Img'
import { Heading, Rise } from '../components/Text'
import { BookingCta, PageHead } from '../components/Shared'
import { dentists } from '../data/content'

const place = [
  { photo: 'md:col-span-5', text: 'md:col-start-7 md:col-span-6 lg:col-span-5' },
  { photo: 'md:col-span-5 md:col-start-8 md:row-start-1', text: 'md:col-span-6 md:col-start-1 lg:col-span-5 lg:col-start-2 md:row-start-1' },
  { photo: 'md:col-span-5 lg:col-start-2', text: 'md:col-start-7 md:col-span-6 lg:col-start-8 lg:col-span-5' },
  { photo: 'md:col-span-5 md:col-start-8 lg:col-span-6 lg:col-start-7 md:row-start-1', text: 'md:col-span-6 md:col-start-1 lg:col-span-5 md:row-start-1' },
]

export default function Dentists() {
  return (
    <>
      <PageHead title="Four dentists who like to explain things" lead="You will usually see the same person from first visit to last. If your plan needs someone else’s hands, they join the conversation early.">
        <p className="mt-5 border-l-2 border-sage pl-4 text-[0.9688rem] text-ink-2">These profiles are fictional and the photographs are stock images of models. On a working site, each dentist’s qualifications and registration number would be listed here.</p>
      </PageHead>
      <div className="wrap grid gap-y-24 pb-(--section) md:gap-y-36">
        {dentists.map((d, i) => (
          <article key={d.id} id={d.id} className="grid-12 gap-y-8">
            <Photo name={d.image} alt={d.alt} eager={i === 0} sizes="(min-width: 768px) 46vw, 92vw" ratio="4/5" drift={3} className={`col-span-12 ${place[i].photo}`} imgClass="object-[50%_20%]" />
            <div className={`col-span-12 self-end ${place[i].text}`}>
              <Heading className="text-section">{d.name}</Heading>
              <Rise>
                <p className="mt-2 text-lead text-ink-2">{d.role}</p>
                <blockquote className="serif mt-8 max-w-[24ch] text-title text-sage">“{d.quote}”</blockquote>
                <div className="mt-8 max-w-[54ch] space-y-4">{d.bio.map((p) => <p key={p}>{p}</p>)}</div>
                <h3 className="mt-8 !font-sans text-base font-[550] !tracking-normal">Usually seen for</h3>
                <ul className="mt-2 max-w-md">{d.focus.map((f) => <li key={f} className="border-t border-rule py-2.5 text-ink-2">{f}</li>)}</ul>
              </Rise>
            </div>
          </article>
        ))}
      </div>
      <section className="bg-paper-2">
        <div className="wrap section grid gap-x-16 gap-y-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:items-end">
          <Heading className="max-w-[16ch] text-section">No preference? Tell us the problem instead.</Heading>
          <Rise>
            <p className="max-w-[46ch] text-lead text-ink-2">The front desk matches you with whoever sees that kind of thing most often. You can change dentist at any time, and nobody will be offended.</p>
            <Link to="/patient-experience" className="link mt-5">What to expect on the day</Link>
          </Rise>
        </div>
      </section>
      <BookingCta image="chair-light" />
    </>
  )
}
