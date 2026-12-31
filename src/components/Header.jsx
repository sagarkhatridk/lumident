import { useEffect, useRef, useState } from 'react'
import { NavLink as RouterNavLink, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { nav, site } from '../data/site'
import { Link, useGo } from './Link'
import { Logo } from './Logo'

function NavLink({ to, children, className, onNavigate }) {
  const go = useGo()
  return (
    <RouterNavLink
      to={to}
      end={to === '/'}
      className={className}
      onClick={(e) => {
        if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
        e.preventDefault()
        onNavigate?.()
        go(to)
      }}
    >
      {children}
    </RouterNavLink>
  )
}

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const menu = useRef(null)
  const sentinel = useRef(null)
  const { pathname } = useLocation()

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setScrolled(!e.isIntersecting))
    io.observe(sentinel.current)
    return () => io.disconnect()
  }, [])

  const close = () => menu.current?.close()
  useEffect(() => {
    // The menu only exists below 1100px; never leave it open behind a resized window.
    const mq = window.matchMedia('(min-width: 1100px)')
    mq.addEventListener('change', close)
    return () => mq.removeEventListener('change', close)
  }, [])
  useEffect(close, [pathname])

  return (
    <>
      <div ref={sentinel} className="absolute top-0 h-6 w-px" aria-hidden="true" />
      <header className={`sticky top-0 z-40 bg-paper transition-shadow duration-300 ${scrolled ? 'shadow-[0_1px_0_var(--color-rule)]' : ''}`}>
        <div className="wrap flex h-16 items-center justify-between gap-6 min-[1100px]:h-20">
          <Link to="/" aria-label="LUMIDENT, home" className="-my-2 py-2"><Logo /></Link>

          <nav aria-label="Main" className="hidden min-[1100px]:block">
            <ul className="flex items-center gap-[clamp(1.1rem,1.9vw,2.1rem)] text-[0.9688rem]">
              {nav.map((n) => (
                <li key={n.to}>
                  <NavLink
                    to={n.to}
                    className={({ isActive }) =>
                      `relative block py-3 transition-colors after:absolute after:inset-x-0 after:bottom-2 after:h-px after:origin-left after:bg-sage after:transition-transform after:duration-400 after:ease-(--ease-light) hover:after:scale-x-100 ${isActive ? 'font-[550] text-ink after:scale-x-100' : 'text-ink-2 hover:text-ink after:scale-x-0'}`}
                  >
                    {n.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <Link to="/book" className="btn btn-sm whitespace-nowrap">
              <span className="sm:hidden">Book</span>
              <span className="hidden sm:inline">Book a Consultation</span>
            </Link>
            <button type="button" aria-label="Open menu" aria-haspopup="dialog" onClick={() => menu.current.showModal()} className="-mr-2.5 grid size-11 place-items-center min-[1100px]:hidden">
              <Menu className="size-6" strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <dialog ref={menu} className="menu on-deep" aria-label="Menu">
        <div className="wrap flex h-full flex-col overflow-y-auto pb-8">
          <div className="flex h-16 shrink-0 items-center justify-between">
            <Logo />
            <button type="button" aria-label="Close menu" onClick={close} className="-mr-2.5 grid size-11 place-items-center">
              <X className="size-6" strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>
          <nav aria-label="Mobile" className="my-auto py-6">
            <ul>
              {nav.map((n, i) => (
                <li key={n.to} style={{ '--i': i }}>
                  <NavLink to={n.to} onNavigate={close} className={({ isActive }) => `serif block py-2 text-[clamp(2rem,9.5vw,2.75rem)] leading-tight ${isActive ? 'text-sage-soft underline decoration-1 underline-offset-8' : ''}`}>
                    {n.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
          <div className="grid gap-5">
            <Link to="/book" onClick={close} className="btn btn-light w-full">Book a Consultation</Link>
            <div className="flex flex-wrap justify-between gap-x-6 text-on-deep-2">
              <Link to="/contact" onClick={close} className="py-2 underline underline-offset-4">Contact and hours</Link>
              <a href={site.phone.href} className="py-2 tabular-nums">{site.phone.label}</a>
            </div>
          </div>
        </div>
      </dialog>
    </>
  )
}
