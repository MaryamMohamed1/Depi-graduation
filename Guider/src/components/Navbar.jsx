
import { Button } from './ui/Button';

const guiderLogo = new URL(
  '../assets/brand/Guider-logo.png',
  import.meta.url
).href;

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'explore', label: 'Explore' },
  { id: 'tour-guides', label: 'Tour Guides' },
  { id: 'trips', label: 'Trips' },
  { id: 'ai-planner', label: 'AI Trip Planner' },
  { id: 'about', label: 'About' },
];

const THEME_OPTIONS = [
  { id: 'light', label: 'Light', icon: 'light_mode' },
  { id: 'dark', label: 'Dark', icon: 'dark_mode' },
  { id: 'system', label: 'System', icon: 'desktop_windows' },
];

export function Navbar({
  activePage,
  onNavigate,
  isLoggedIn,
  user,
  wishlistCount,
  onAccountClick,
  onOpenAuth,
  theme,
  onThemeChange,
}) {
  const cycleTheme = () => {
    const order = ['light', 'dark', 'system'];
    const next = order[(order.indexOf(theme) + 1) % order.length];
    onThemeChange(next);
  };

  const activeThemeOption =
    THEME_OPTIONS.find((t) => t.id === theme) || THEME_OPTIONS[2];

  const firstName = (user?.name || 'Nadia').split(' ')[0];

  const isNavItemActive = (itemId) => {
    if (activePage === itemId) return true;

    if (
      itemId === 'explore' &&
      activePage === 'destination-details'
    ) {
      return true;
    }

    if (
      itemId === 'tour-guides' &&
      ['guide-profile', 'guide-booking'].includes(activePage)
    ) {
      return true;
    }

    if (
      itemId === 'trips' &&
      ['trip-details', 'trip-booking'].includes(activePage)
    ) {
      return true;
    }

    return false;
  };

  return (
    <header className="sticky top-0 z-30 bg-surface-container-lowest dark:bg-dark-surface-container-lowest border-b border-outline-variant dark:border-dark-outline-variant transition-colors duration-state-change">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-gutter-xl h-18 flex items-center justify-between gap-4 lg:gap-6 py-gutter-md">

        {/* Logo */}
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="flex items-center gap-2 text-primary dark:text-brand-sky focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary dark:focus-visible:ring-dark-secondary rounded shrink-0 cursor-pointer"
        >
          <span
            role="img"
            aria-label="Guider Logo"
            className="block w-10 h-10 shrink-0 bg-current"
            style={{
              maskImage: `url("${guiderLogo}")`,
              WebkitMaskImage: `url("${guiderLogo}")`,
              maskRepeat: 'no-repeat',
              WebkitMaskRepeat: 'no-repeat',
              maskPosition: 'center',
              WebkitMaskPosition: 'center',
              maskSize: 'contain',
              WebkitMaskSize: 'contain',
            }}
          />

          <span className="font-headline text-headline-sm text-current whitespace-nowrap">
            Guider
          </span>
        </button>

        {/* Desktop Navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden lg:flex items-center gap-gutter-lg"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = isNavItemActive(item.id);

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`font-label text-label-lg py-2 whitespace-nowrap shrink-0 transition-colors duration-state-change cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary dark:focus-visible:ring-dark-secondary rounded-sm ${
                  isActive
                    ? 'text-primary dark:text-brand-sky border-b-2 border-primary dark:border-brand-sky'
                    : 'text-on-surface-variant dark:text-dark-on-surface-variant hover:text-primary dark:hover:text-brand-sky border-b-2 border-transparent'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-gutter-sm shrink-0">

          {/* Desktop Theme Switcher */}
          <div
            role="group"
            aria-label="Theme Mode Selector"
            className="hidden sm:flex items-center gap-1 bg-surface-container-low dark:bg-dark-surface-container-low border border-outline-variant dark:border-dark-outline-variant rounded-full p-1"
          >
            {THEME_OPTIONS.map((opt) => {
              const active = theme === opt.id;

              return (
                <button
                  key={opt.id}
                  type="button"
                  data-theme={opt.id}
                  aria-pressed={active}
                  onClick={() => onThemeChange(opt.id)}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full font-label text-label-sm whitespace-nowrap transition-colors duration-state-change cursor-pointer ${
                    active
                      ? 'bg-primary dark:bg-brand-sky dark:hover:bg-brand-azure text-on-primary dark:text-dark-on-primary'
                      : 'text-on-surface-variant dark:text-dark-on-surface-variant hover:text-on-surface dark:hover:text-dark-on-surface'
                  }`}
                >
                  <span
                    className="material-symbols-outlined text-body-md"
                    aria-hidden="true"
                  >
                    {opt.icon}
                  </span>

                  <span className="hidden xl:inline">
                    {opt.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Mobile Theme Button */}
          <button
            type="button"
            onClick={cycleTheme}
            aria-label={`Switch theme (current: ${activeThemeOption.label})`}
            className="sm:hidden inline-flex items-center justify-center w-9 h-9 rounded border border-outline-variant dark:border-dark-outline-variant bg-surface-container-lowest dark:bg-dark-surface-container-lowest text-on-surface dark:text-dark-on-surface cursor-pointer"
          >
            <span
              className="material-symbols-outlined text-title-md"
              aria-hidden="true"
            >
              {activeThemeOption.icon}
            </span>
          </button>

          {/* Account / Authentication */}
          {isLoggedIn ? (
            <Button
              id="account-btn"
              variant="outline"
              size="md"
              onClick={onAccountClick}
            >
              <span
                className="material-symbols-outlined text-headline-sm text-secondary dark:text-dark-secondary"
                aria-hidden="true"
              >
                account_circle
              </span>

              <span id="account-label" className="whitespace-nowrap">
                {firstName} • My Account
                {wishlistCount > 0 ? ` (${wishlistCount})` : ''}
              </span>
            </Button>
          ) : (
            <div className="flex items-center gap-gutter-xs sm:gap-gutter-sm">
              <Button
                variant="outline"
                size="md"
                onClick={() => onOpenAuth('login')}
              >
                Log In
              </Button>

              <Button
                variant="primary"
                size="md"
                onClick={() => onOpenAuth('signup')}
              >
                Sign Up
              </Button>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Navigation */}
      <nav
        aria-label="Mobile navigation"
        className="lg:hidden border-t border-outline-variant dark:border-dark-outline-variant bg-surface-container-lowest dark:bg-dark-surface-container-lowest px-4 flex items-center justify-between gap-2 overflow-x-auto"
      >
        {NAV_ITEMS.map((item) => {
          const isActive = isNavItemActive(item.id);

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`font-label text-label-md py-2.5 px-2 whitespace-nowrap shrink-0 transition-colors duration-state-change cursor-pointer ${
                isActive
                  ? 'text-primary dark:text-brand-sky border-b-2 border-primary dark:border-brand-sky'
                  : 'text-on-surface-variant dark:text-dark-on-surface-variant hover:text-primary dark:hover:text-brand-sky'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>
    </header>
  );
}
