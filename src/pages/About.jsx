import { Link } from '../components/Link'
import { Photo } from '../components/Img'
import { Heading, Rise } from '../components/Text'
import { BookingCta } from '../components/Shared'

const habits = [
  ['We photograph first', 'You see what we see before we describe it. It is hard to have a fair conversation about something only one person can look at.'],
  ['We put “do nothing” on the list', 'Every plan includes what is likely to happen if you wait. Sometimes waiting is the sensible choice.'],
  ['We write it down', 'Findings, options, costs and risks, in one short document. Memory is unreliable in a dental chair.'],
  ['We refer without fuss', 'If someone else would do it better, we say who, and we send them everything they need.'],
]

export default function About() {
  return (
    <>
      <section className="relative">
        <Photo name="studio-window" alt="A tall, gridded window throwing squares of sunlight across an empty wall and a single chair" eager sizes="100vw" drift={4} className="h-[58svh] md:h-[78vh] md:max-h-[52rem]" imgClass="object-[50%_38%]" />
        <div className="wrap">
          <div className="relative -mt-16 bg-paper pt-8 pr-6 max-md:-mr-(--gutter) md:max-w-[56rem] md:-mt-32 md:pt-14 md:pr-16 -ml-(--gutter) pl-(--gutter)">
            <Heading as="h1" className="max-w-[15ch] text-page">It started with a window and a bad colour match</Heading>
          </div>
        </div>
      </section>

      <section className="wrap grid-12 gap-y-8 pt-10 pb-(--section)">
        <Rise className="col-span-12 space-y-6 text-lead md:col-span-8 lg:col-span-6 lg:col-start-2">
          <p>The story we tell about LUMIDENT begins with a crown that looked right under the surgery lamp and wrong in the car park. The dentist who made it walked the patient back inside, stood by the window and started again.</p>
          <p>That is still how the studio thinks. The name joins <span lang="la">lumen</span>, light, with <span lang="la">dens</span>, tooth, and the idea is a plain one: look at things in honest light, and take the time to look twice.</p>
          <p className="text-base text-muted">LUMIDENT is a fictional practice, so this is a fictional beginning. The point about daylight and tooth colour is real.</p>
        </Rise>
      </section>

      <section className="bg-paper-2">
        <div className="wrap section grid-12 gap-y-12">
          <div className="col-span-12 lg:col-span-5">
            <Heading className="max-w-[12ch] text-section">Modern where it helps you decide</Heading>
            <Rise>
              <p className="mt-6 max-w-[46ch] text-lead">We use digital scans instead of trays of putty where we can, low-dose imaging when it is justified, and magnification for detailed work.</p>
              <p className="mt-4 max-w-[46ch] text-ink-2">None of it is there to impress you. A scan is useful because you can turn it around on a screen and point at the part you do not understand.</p>
              <Link to="/patient-experience" className="link mt-6">See how a visit works</Link>
            </Rise>
          </div>
          <Photo name="tray" alt="Polished steel instruments in a tray beneath dental handpieces" sizes="(min-width: 1024px) 28vw, 60vw" ratio="3/4" drift={4} className="col-span-7 md:col-span-6 lg:col-span-4 lg:col-start-7" />
          <Photo name="tools" alt="A row of fine dental instruments against a pale sky-coloured wall" sizes="(min-width: 1024px) 16vw, 36vw" ratio="3/4" delay={150} className="col-span-5 self-end md:col-span-4 lg:col-span-2 lg:col-start-11" />
        </div>
      </section>

      <section className="wrap section">
        <Heading className="max-w-[14ch] text-section">Four habits we keep, even on busy days</Heading>
        <dl className="mt-12 grid gap-x-16 md:mt-16 md:grid-cols-2">
          {habits.map(([h, p]) => (
            <Rise key={h} className="border-t border-rule py-8 md:py-10">
              <dt className="serif text-title">{h}</dt>
              <dd className="mt-3 max-w-[48ch] text-ink-2">{p}</dd>
            </Rise>
          ))}
        </dl>
      </section>

      <section className="wrap grid-12 gap-y-10 pb-(--section)">
        <Photo name="flowers" alt="Dried flowers on a white chair beside an open window" sizes="(min-width: 768px) 40vw, 92vw" ratio="4/5" drift={4} className="col-span-12 md:col-span-5" />
        <div className="col-span-12 self-end md:col-span-6 md:col-start-7">
          <Heading className="max-w-[14ch] text-section">It should not smell like a dentist’s</Heading>
          <Rise>
            <p className="mt-6 max-w-[48ch] text-lead">There are flowers, a proper coat stand and a kettle. The chairs in the waiting room are ones we would have at home.</p>
            <p className="mt-4 max-w-[48ch] text-ink-2">People decide how they feel about a place in the first minute. We would like yours to be an ordinary, pleasant one.</p>
            <Link to="/contact" className="link mt-6">Find the studio</Link>
          </Rise>
        </div>
      </section>
      <BookingCta image="waiting" />
    </>
  )
}
