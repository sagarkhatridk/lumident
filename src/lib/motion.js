import { useEffect, useRef } from 'react'

export const prefersReduced = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Native lazy loading ignores images that are clipped away, so without this a photo would
// only start downloading once its reveal had begun. Images load when their block is near.
const loadImages = (el) => el.querySelectorAll('img[loading="lazy"]').forEach((i) => { if (i.offsetParent) i.loading = 'eager' })

const once = (options, act) => {
  let io
  return (el) => {
    io ??= new IntersectionObserver((entries) => entries.forEach((e) => {
      if (!e.isIntersecting) return
      io.unobserve(e.target)
      act(e.target)
    }), options)
    io.observe(el)
    return () => io.unobserve(el)
  }
}
const whenNear = once({ rootMargin: '900px 0px' }, loadImages)
const whenSeen = once({ rootMargin: '0px 0px -8% 0px', threshold: 0.05 }, (el) => {
  const open = () => el.classList.add('is-in')
  const img = el.classList.contains('opens') && el.querySelector('img')
  if (!img || img.complete) return open()
  // Wait briefly for a photo that is still arriving, then open regardless.
  img.addEventListener('load', open, { once: true })
  setTimeout(open, 900)
})

/** Loads a block's images as it approaches, and adds .is-in once it is on screen. */
export function useReveal() {
  const ref = useRef(null)
  useEffect(() => {
    const stops = [whenNear(ref.current), whenSeen(ref.current)]
    return () => stops.forEach((stop) => stop())
  }, [])
  return ref
}

/** For groups whose images are hidden behind a scroller or a hover: load them all together. */
export function usePreload() {
  const ref = useRef(null)
  useEffect(() => whenNear(ref.current), [])
  return ref
}

// GSAP is only needed for scroll-linked movement, so it loads after the page is usable.
let gsapReady
export const loadGsap = () =>
  (gsapReady ??= Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(([g, s]) => {
    g.gsap.registerPlugin(s.ScrollTrigger)
    return { gsap: g.gsap, ScrollTrigger: s.ScrollTrigger }
  }))

/** Runs a GSAP setup scoped to a ref, with cleanup, and only when motion is welcome. */
export function useGsap(setup, media = '(min-width: 1px)') {
  const ref = useRef(null)
  useEffect(() => {
    if (prefersReduced() || !window.matchMedia(media).matches) return
    let ctx
    let dead = false
    loadGsap().then((lib) => {
      if (!dead) ctx = lib.gsap.context(() => setup(lib, ref.current), ref.current)
    })
    return () => { dead = true; ctx?.revert() }
  // setup is defined inline by callers and never changes meaning between renders
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  return ref
}
