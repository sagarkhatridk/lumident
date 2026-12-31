/** An invented street plan, drawn in the brand palette. No real place is shown. */
export function StudioMap() {
  const road = { stroke: 'var(--color-paper)', fill: 'none', strokeLinecap: 'square' }
  const label = { fill: 'var(--color-ink-2)', fontSize: 15, fontFamily: 'var(--font-sans)' }
  return (
    <svg viewBox="0 0 900 640" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Illustrated map of an invented neighbourhood: LUMIDENT is on Lantern Row, between Northlight Station and Orchard Park" className="h-full w-full bg-paper-3">
      <path d="M-20 520C160 470 250 560 430 530s280-110 500-70v220H-20z" fill="var(--color-sage-soft)" opacity=".55" />
      <path d="M560 40h250v170H590z" fill="var(--color-sage-soft)" />
      <g {...road}>
        <path d="M-20 250 920 160" strokeWidth="30" />
        <path d="M-20 420 920 330" strokeWidth="18" />
        <path d="M180-20 260 660" strokeWidth="22" />
        <path d="M480-20 560 660" strokeWidth="16" />
        <path d="M740 180 800 660" strokeWidth="14" />
        <path d="M20 60 200 45M30 150l170-15M355-20l32 238M640 190l18 165M330 230l22 165M80 240l20 170M60 500l180-15" strokeWidth="8" />
      </g>
      <g fill="var(--color-paper-2)">
        <path d="M225 95l130-12 13 112-130 12zM400 70l70-7 14 122-70 7zM282 245l50-5 14 112-50 5zM372 236l116-11 13 112-116 11zM40 275l40-4 10 110-40 4zM120 268l62-6 13 110-62 6zM575 215l58-5 15 112-58 6zM680 206l45-4 12 112-45 4z" />
      </g>
      <path d="M-20 600 920 505" stroke="var(--color-ink-2)" strokeWidth="2" strokeDasharray="10 7" fill="none" />
      <g {...label}>
        <text transform="translate(610 187) rotate(-5.5)">Lantern Row</text>
        <text transform="translate(590 386) rotate(-5.5)">Glasshouse Street</text>
        <text transform="translate(196 60) rotate(83)">Almond Hill</text>
        <text x="650" y="120">Orchard Park</text>
        <text transform="translate(300 545) rotate(-5.5)">Northlight Station</text>
      </g>
      <g transform="translate(430 206)">
        <circle r="34" fill="var(--color-deep)" />
        <path d="M-1.5-15h6L-4 15h-6zM8-15h4.500L4 15h-4.500z" fill="var(--color-on-deep)" />
      </g>
      <text x="476" y="250" fontSize="20" fontWeight="600" fill="var(--color-ink)" fontFamily="var(--font-sans)" stroke="var(--color-paper-3)" strokeWidth="5" paintOrder="stroke">LUMIDENT</text>
    </svg>
  )
}
