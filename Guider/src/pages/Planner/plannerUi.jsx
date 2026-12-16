import { Link } from 'react-router-dom'

// Small pieces the planner screens share. Same look as the rest of the site:
// they only use the class names the planner's own stylesheet provides.

export function PageHero({ eyebrow, title, subtitle, image, children, align = 'left' }) {
  return (
    <section className="relative overflow-hidden bg-primary text-on-primary dark:bg-dark-surface dark:text-dark-on-surface">
      {image && <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover" />}
      {image && <div className="absolute inset-0 bg-scrim/55" />}
      <div className={`relative z-10 mx-auto flex w-full max-w-7xl flex-col gap-gutter-sm px-4 py-section-lg sm:px-6 lg:px-gutter-xl ${align === 'center' ? 'items-center text-center' : ''}`}>
        {eyebrow && (
          <span className={`inline-flex items-center gap-1.5 ${align === 'center' ? 'self-center' : 'self-start'} rounded-full bg-accent-container dark:bg-dark-accent-container px-3 py-1 font-label text-label-md text-on-accent-container dark:text-dark-on-accent-container`}>
            <span className="material-symbols-outlined text-body-md text-accent dark:text-dark-accent" aria-hidden="true">auto_awesome</span>
            {eyebrow}
          </span>
        )}
        <h1 className={`${align === 'center' ? 'mx-auto' : ''} max-w-3xl font-headline text-display-lg-mobile sm:text-display-lg text-balance`}>
          {title}
        </h1>
        {subtitle && <p className={`${align === 'center' ? 'mx-auto' : ''} max-w-2xl font-body text-body-lg text-on-primary/90 dark:text-dark-on-surface-variant text-pretty`}>{subtitle}</p>}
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
                done || active
                  ? 'bg-primary dark:bg-dark-primary text-on-primary dark:text-dark-on-primary'
                  : 'bg-surface-container dark:bg-dark-surface-container text-on-surface-variant dark:text-dark-on-surface-variant'
              }`}
            >
              {done ? <span className="msym text-[16px]">check</span> : number}
            </span>
            <span className={`font-label text-label-md ${active || done ? 'text-on-surface dark:text-dark-on-surface' : 'text-on-surface-variant dark:text-dark-on-surface-variant'}`}>{step}</span>
            {index < steps.length - 1 && <span className="mx-1 hidden h-px w-8 bg-outline-variant dark:bg-dark-outline-variant sm:block" />}
          </li>
        )
      })}
    </ol>
  )
}

export function Field({ label, required, error, hint, children }) {
  return (
    <label className="block">
      <span className="mb-1 block font-label text-label-lg text-on-surface dark:text-dark-on-surface">
        {label} {required && <span className="text-error dark:text-dark-error">*</span>}
      </span>
      {children}
      {error ? (
        <span className="mt-1 flex items-center gap-1 font-label text-label-md text-error dark:text-dark-error">
          <span className="msym text-[14px]">error</span>
          {error}
        </span>
      ) : (
        hint && <span className="mt-1 block font-body text-body-sm text-on-surface-variant dark:text-dark-on-surface-variant">{hint}</span>
      )}
    </label>
  )
}
