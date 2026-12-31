import { CircleAlert } from 'lucide-react'

export function FieldError({ id, children }) {
  if (!children) return null
  return <p id={id} className="mt-2 flex items-start gap-2 text-[0.9375rem] text-error"><CircleAlert className="mt-1 size-4 shrink-0" strokeWidth={2} aria-hidden="true" />{children}</p>
}

export function Field({ label, name, error, hint, as: As = 'input', optional, className = '', ...rest }) {
  const by = [error && `${name}-error`, hint && `${name}-hint`].filter(Boolean).join(' ') || undefined
  return (
    <div className={className}>
      <label htmlFor={name} className="mb-2 block font-[550]">{label}{optional && <span className="font-normal text-muted"> (optional)</span>}</label>
      <As id={name} name={name} className={`field ${As === 'textarea' ? 'min-h-32 resize-y' : ''}`} aria-invalid={error ? 'true' : undefined} aria-describedby={by} aria-required={!optional} {...rest} />
      {hint && <p id={`${name}-hint`} className="mt-2 text-[0.9375rem] text-muted">{hint}</p>}
      <FieldError id={`${name}-error`}>{error}</FieldError>
    </div>
  )
}
