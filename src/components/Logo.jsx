/** The mark is a patch of window light: two panes, leaning with the sun. */
export function Mark({ className = '' }) {
  return (
    <svg viewBox="0 0 28 32" className={className} aria-hidden="true" fill="currentColor">
      <path d="M10 0h7.2L8.6 32H1.4z" />
      <path d="M20.6 0H26l-8.6 32H12z" opacity=".5" />
    </svg>
  )
}

export function Logo({ className = '' }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <Mark className="h-6 w-auto text-sage in-[.on-deep]:text-sage-soft" />
      <span className="serif pt-[0.14em] text-[1.5rem] leading-none !tracking-[0.02em]" style={{ fontWeight: 450 }}>LUMIDENT</span>
    </span>
  )
}
