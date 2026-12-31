import { Link } from '../components/Link'

export default function NotFound() {
  return (
    <section className="wrap flex min-h-[70svh] flex-col justify-center py-20">
      <h1 className="max-w-[14ch] text-page">This page isn’t in the appointment book</h1>
      <p className="mt-6 max-w-[44ch] text-lead text-ink-2">The address may have changed or been mistyped. These will get you back on track.</p>
      <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
        <Link to="/" className="btn">Back to the homepage</Link>
        <Link to="/treatments" className="link">See all treatments</Link>
      </div>
    </section>
  )
}
