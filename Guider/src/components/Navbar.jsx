import { Link, useLocation } from 'react-router-dom'
import { navLinks } from '../data/places.js'
import { isLoggedIn } from '../lib/api.js'

// Top navigation bar, shared by every page.
export default function Navbar() {
  const { pathname } = useLocation()
  // Simple client-side login flag: set on login / sign up, cleared on sign out.
  const loggedIn = isLoggedIn()

  return (
    <header className="sticky top-0 z-40 border-b border-muted2 bg-white/95 backdrop-blur">
      <div className="container-page flex h-[72px] items-center justify-between gap-4">
        {/* Logo */}
        <Link to="/home" className="flex items-center gap-2">
          {/* the team's logo mark, cropped from their brand sheet */}
          <img src="img/logo-mark.png" alt="Guider logo" className="h-10 w-auto" />
          <span className="text-xl font-extrabold tracking-tight text-primary-ink">Guider</span>
        </Link>

        {/* Links */}
        <nav className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => {
            const active = pathname === link.to
            return (
              <Link
                key={link.label}
                to={link.to}
                className={
                  active
                    ? 'rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white'
                    : 'rounded-full px-4 py-2 text-sm font-semibold text-ink-soft hover:bg-muted'
                }
              >
                {link.label}
              </Link>
            )
          })}
        </nav>

        {/* Right side */}
        <div className="flex items-center gap-2">
          <button className="hidden h-9 w-9 items-center justify-center rounded-full hover:bg-muted sm:flex" aria-label="Search">
            <span className="msym text-ink-soft">search</span>
          </button>
          <Link to="/saved" className="hidden h-9 w-9 items-center justify-center rounded-full hover:bg-muted sm:flex" aria-label="Saved">
            <span className="msym text-ink-soft">favorite</span>
          </Link>
          <button className="relative hidden h-9 w-9 items-center justify-center rounded-full hover:bg-muted sm:flex" aria-label="Notifications">
            <span className="msym text-ink-soft">notifications</span>
            <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-gold" />
          </button>
          <div className="ml-1 hidden items-center gap-1 rounded-full bg-muted px-2 py-1 text-[10px] font-bold text-ink-soft sm:flex">
            <span className="rounded-full bg-card px-2 py-0.5">EN</span>
            <span className="px-1">عربي</span>
          </div>
          {loggedIn ? (
            /* logged in: just the profile avatar */
            <Link to="/profile" className="ml-1">
              <img
                src="img/avatar.jpg"
                alt="Your profile"
                className="h-9 w-9 rounded-full object-cover ring-2 ring-primary-container"
              />
            </Link>
          ) : (
            /* logged out: log in and sign up live here */
            <>
              <Link
                to="/login"
                className="rounded-full px-3 py-2 text-sm font-semibold text-ink-soft hover:bg-muted"
              >
                Log in
              </Link>
              <Link
                to="/signup"
                className="rounded-full bg-primary px-4 py-2 text-sm font-bold text-white transition hover:bg-primary-ink"
              >
                Sign up
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  )
}