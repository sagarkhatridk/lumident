import { createContext, useContext, useLayoutEffect, useEffect, useRef } from 'react'
import { Link as RouterLink, useLocation, useNavigate, useNavigationType } from 'react-router-dom'
import { prefersReduced } from '../lib/motion'
import { metaFor } from '../lib/meta'

const Go = createContext(null)
const useIsoLayout = typeof window === 'undefined' ? useEffect : useLayoutEffect

/**
 * Page transitions through the browser's View Transitions API. Browsers without it,
 * and people who prefer reduced motion, get an ordinary instant navigation.
 */
export function TransitionProvider({ children }) {
  const navigate = useNavigate()
  const { pathname, hash } = useLocation()
  const type = useNavigationType()
  const arrived = useRef(null)
  const first = useRef(true)

  useIsoLayout(() => {
    const m = metaFor(pathname)
    document.title = m.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', m.description)
    if (!first.current) {
      if (hash) document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView()
      else if (type !== 'POP') window.scrollTo({ top: 0, behavior: 'instant' })
      if (!hash) document.getElementById('main')?.focus({ preventScroll: true })
    }
    first.current = false
    arrived.current?.()
    arrived.current = null
  }, [pathname, hash])

  const go = (to) => {
    const path = to.split(/[?#]/)[0] || pathname
    if (!document.startViewTransition || prefersReduced() || path === pathname) return navigate(to)
    document.startViewTransition(() => new Promise((done) => {
      arrived.current = done
      setTimeout(done, 400)
      navigate(to)
    })).finished.catch(() => {})
  }
  return <Go.Provider value={go}>{children}</Go.Provider>
}

export const useGo = () => useContext(Go)

export function Link({ to, onClick, ...rest }) {
  const go = useGo()
  return (
    <RouterLink
      to={to}
      onClick={(e) => {
        onClick?.(e)
        if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
        e.preventDefault()
        go(to)
      }}
      {...rest}
    />
  )
}

