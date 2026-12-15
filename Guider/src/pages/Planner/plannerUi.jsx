import { Link } from 'react-router-dom'

// Small pieces the planner screens share. Same look as the rest of the site:
// they only use the class names the planner's own stylesheet provides.

export function PageHero({ eyebrow, title, subtitle, image, children, align = 'left' }) {
  return (
    <section className="relative overflow-hidden bg-primary text-white">
      {image && <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover opacity-40" />}
      <div className={`container-page relative z-10 flex flex-col gap-3 py-12 md:py-16 ${align === 'center' ? 'items-center text-center' : ''}`}>
        {eyebrow && (
          <span className={`inline-flex items-center gap-1.5 ${align === 'center' ? 'self-center' : 'self-start'} rounded-full bg-gold px-3 py-1 text-xs font-semibold text-on-gold`}>
            {eyebrow}
          </span>
        )}
        <h1 className={`${align === 'center' ? 'mx-auto' : ''} max-w-3xl font-headline text-[32px] font-bold leading-[38px] tracking-[-0.5px] md:text-[48px] md:leading-[56px] md:tracking-[-0.75px]`}>
          {title}
        </h1>
        {subtitle && <p className={`${align === 'center' ? 'mx-auto' : ''} max-w-2xl text-sm leading-6 text-white md:text-base`}>{subtitle}</p>}
        {children && <div className="mt-3">{children}</div>}
      </div>
    </section>
  )
}

export function Breadcrumbs({ items }) {
  return (
    <nav className="flex flex-wrap items-center gap-1 text-xs text-ink-soft" aria-label="Breadcrumb">
      {items.map((item, index) => (
        <span key={`${item.label}-${index}`} className="flex items-center gap-1">
          {item.to ? (
            <Link to={item.to} className="hover:text-primary">
              {item.label}
            </Link>
          ) : (
            <span className="font-semibold text-primary-ink">{item.label}</span>
          )}
          {index < items.length - 1 && <span className="msym text-[14px] text-ink-muted">chevron_right</span>}
        </span>
      ))}
    </nav>
  )
}

export function Stepper({ steps, current }) {
  return (
    <ol className="flex flex-wrap items-center gap-3">
      {steps.map((step, index) => {
        const number = index + 1
        const done = number < current
        const active = number === current
        return (
          <li key={step} className="flex items-center gap-2">
            <span
              className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold ${
                done || active ? 'bg-primary text-white' : 'bg-muted text-ink-muted'
              }`}
            >
              {done ? <span className="msym text-[16px]">check</span> : number}
            </span>
            <span className={`text-xs font-semibold ${active || done ? 'text-primary-ink' : 'text-ink-muted'}`}>{step}</span>
            {index < steps.length - 1 && <span className="mx-1 hidden h-px w-8 bg-outline sm:block" />}
          </li>
        )
      })}
    </ol>
  )
}

export function Field({ label, required, error, hint, children }) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm font-semibold text-primary-ink">
        {label} {required && <span className="text-danger">*</span>}
      </span>
      {children}
      {error ? (
        <span className="mt-1 flex items-center gap-1 text-xs font-semibold text-danger">
          <span className="msym text-[14px]">error</span>
          {error}
        </span>
      ) : (
        hint && <span className="mt-1 block text-xs text-ink-muted">{hint}</span>
      )}
    </label>
  )
}
