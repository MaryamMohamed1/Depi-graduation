// Photo panel used by the login and sign-up pages.
// On phones it is a short banner at the top; from md up it fills the left half.
export default function AuthHero({ city, temperature, mood, tip, tipPlace, tipPrice }) {
  return (
    <div className="relative h-44 overflow-hidden bg-deep md:h-full md:min-h-screen">
      <img src="img/auth-pyramids.jpg" alt="Egypt travel" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-deep/90 via-deep/50 to-deep/20" />

      <div className="absolute inset-0 flex flex-col justify-between p-4 text-white md:p-6">
        <div className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-card md:h-11 md:w-11">
            <img src="img/logo-mark.png" alt="Guider logo" className="h-6 w-auto md:h-7" />
          </span>
          <span className="text-lg font-extrabold md:text-xl">Guider</span>
        </div>

        <div>
          <span className="rounded-full bg-white/10 px-3 py-1 text-[10px] font-semibold text-primary-container md:text-[11px]">
            {city} · {temperature} · {mood}
          </span>
          <h2 className="mt-2 text-xl font-extrabold leading-tight md:mt-3 md:text-[26px]">
            Your Next <br /> Adventure Awaits!
          </h2>
          <p className="mt-2 hidden max-w-xs text-[13px] text-white/70 md:block">Discover Beyond the Known.</p>

          {/* the tip card only fits on the tall desktop panel */}
          <div className="mt-4 hidden max-w-sm rounded-2xl bg-white/10 p-3 backdrop-blur md:block">
            <span className="eyebrow text-primary-container">Guider AI Concierge Tip</span>
            <p className="mt-1.5 text-[13px] leading-snug text-white/85">
              {tip} — <span className="font-bold text-white">{tipPrice}</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}