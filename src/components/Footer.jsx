import { nav, site, hours } from '../data/site'
import { treatments } from '../data/treatments'
import { Link } from './Link'
import { Mark } from './Logo'

const short = [
  ['Mon, Tue, Thu', `${hours[0].open} to ${hours[0].close}`],
  ['Wednesday', `${hours[2].open} to ${hours[2].close}`],
  ['Friday', `${hours[4].open} to ${hours[4].close}`],
  ['Saturday', `${hours[5].open} to ${hours[5].close}`],
]

const Col = ({ title, children, className = '' }) => (
  <div className={className}>
    <h2 className="mb-3 !font-sans text-base font-[550] !tracking-normal text-on-deep">{title}</h2>
    {children}
  </div>
)
const item = 'inline-block py-1.5 text-on-deep-2 underline decoration-transparent underline-offset-4 transition-colors hover:text-on-deep hover:decoration-current'

export function Footer() {
  return (
    <footer className="on-deep relative overflow-clip bg-deep text-on-deep">
      <Mark className="pointer-events-none absolute -top-[6%] right-[-4%] h-[112%] w-auto text-deep-2/45" />
      <div className="wrap relative pt-20 pb-8 md:pt-28">
        <p className="serif max-w-[16ch] text-section">{site.tagline}</p>

        <div className="mt-16 grid gap-x-8 gap-y-10 sm:grid-cols-2 md:mt-24 lg:grid-cols-[1.2fr_1fr_1fr_auto]">
          <Col title="Visit">
            <address className="text-on-deep-2 not-italic">{site.address.slice(1).map((l) => <span key={l} className="block">{l}</span>)}</address>
            <p className="mt-3"><a className={item} href={site.phone.href}>{site.phone.label}</a><br /><a className={item} href={`mailto:${site.email}`}>{site.email}</a></p>
          </Col>
          <Col title="Treatments">
            <ul>{treatments.map((t) => <li key={t.slug}><Link className={item} to={`/treatments/${t.slug}`}>{t.name}</Link></li>)}</ul>
          </Col>
          <Col title="Studio">
            <ul>{[...nav.slice(2), { to: '/contact', label: 'Contact' }, { to: '/book', label: 'Book a Consultation' }].map((n) => <li key={n.to}><Link className={item} to={n.to}>{n.label}</Link></li>)}</ul>
          </Col>
          <Col title="Hours">
            <dl className="grid max-w-72 grid-cols-[1fr_auto] whitespace-nowrap gap-x-6 gap-y-2 text-on-deep-2 tabular-nums">
              {short.map(([d, h]) => <div key={d} className="contents"><dt>{d}</dt><dd>{h}</dd></div>)}
            </dl>
          </Col>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-on-deep/20 pt-6 text-[0.9375rem] text-on-deep-2 md:flex-row md:items-start md:justify-between md:gap-12">
          <p className="max-w-[68ch]">LUMIDENT is a fictional dental studio, designed and built by ActoElevate as a portfolio concept. The people, address, phone numbers and testimonials are invented, and nothing here is medical advice.</p>
          <Link className="shrink-0 py-0.5 underline underline-offset-4 hover:text-on-deep" to="/credits">Image credits</Link>
        </div>
      </div>
    </footer>
  )
}
