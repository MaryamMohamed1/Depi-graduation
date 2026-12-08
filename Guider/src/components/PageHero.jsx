// Dark hero strip used at the top of the inner pages.
export default function PageHero({ eyebrow, title, subtitle, children }) {
  return (
    <section className="container-page pt-6">
      <div className="relative overflow-hidden rounded-[28px] bg-deep px-8 py-12 text-white md:px-12">
        <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-primary/30 blur-3xl" />
        <div className="relative">
          <span className="eyebrow rounded-full bg-white/10 px-3 py-1 text-primary-container">{eyebrow}</span>
          <h1 className="mt-4 text-3xl font-extrabold md:text-5xl">{title}</h1>
          <p className="mt-3 max-w-2xl text-sm text-white/70 md:text-base">{subtitle}</p>
          {children}
        </div>
      </div>
    </section>
  )
}
