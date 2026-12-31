import images from '../data/images.json'
import { useReveal, useGsap } from '../lib/motion'

const base = import.meta.env.BASE_URL
const set = (name, ext) => images[name].widths.map((w) => `${base}img/${name}-${w}.${ext} ${w}w`).join(', ')

/** Responsive picture with intrinsic size, so nothing shifts while it loads. */
export function Img({ name, alt, sizes = '100vw', className = '', eager = false, style }) {
  const m = images[name]
  return (
    <picture className="contents">
      <source type="image/avif" srcSet={set(name, 'avif')} sizes={sizes} />
      <img
        src={`${base}img/${name}-${m.widths[Math.min(1, m.widths.length - 1)]}.webp`}
        srcSet={set(name, 'webp')}
        sizes={sizes}
        width={m.w}
        height={m.h}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        fetchPriority={eager ? 'high' : undefined}
        decoding="async"
        className={`h-full w-full object-cover ${className}`}
        style={{ backgroundColor: m.c, ...style }}
      />
    </picture>
  )
}

/** A framed picture that opens with the slanted light edge. `drift` adds slow scroll parallax. */
export function Photo({ name, alt, sizes, ratio, className = '', imgClass = '', delay = 0, drift = 0, eager }) {
  const reveal = useReveal()
  const inner = useGsap(({ gsap }, el) => {
    if (!drift) return
    gsap.fromTo(el, { yPercent: -drift * 0.85 }, { yPercent: drift * 0.85, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } })
  }, '(min-width: 768px)')
  return (
    <div ref={reveal} className={`opens relative ${className}`} style={{ aspectRatio: ratio, '--d': `${delay}ms` }}>
      <div className="blind absolute inset-0 overflow-clip">
        <div ref={inner} className="absolute inset-x-0" style={{ top: `-${drift}%`, bottom: `-${drift}%` }}>
          <Img name={name} alt={alt} sizes={sizes} className={imgClass} eager={eager} />
        </div>
      </div>
    </div>
  )
}
