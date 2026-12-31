import { Fragment } from 'react'
import { useReveal } from '../lib/motion'

/** Heading whose words rise into place once. Reads as ordinary text to assistive tech. */
export function Heading({ as: Tag = 'h2', children, className = 'text-section', ...rest }) {
  const ref = useReveal()
  return (
    <Tag ref={ref} className={`words ${className}`} {...rest}>
      {String(children).split(' ').map((w, i) => (
        <Fragment key={i}>{i > 0 && ' '}<span className="w"><span style={{ '--i': i }}>{w}</span></span></Fragment>
      ))}
    </Tag>
  )
}

export function Rise({ as: Tag = 'div', delay = 0, className = '', children, ...rest }) {
  const ref = useReveal()
  return <Tag ref={ref} data-reveal="rise" style={{ '--d': `${delay}ms` }} className={className} {...rest}>{children}</Tag>
}
