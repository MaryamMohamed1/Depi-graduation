import { useEffect, useState } from "react";
import { Button } from "./ui/Button";

import Logo from "./ui/Logo";

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "explore", label: "Explore" },
  { id: "tour-guides", label: "Tour Guides" },
  { id: "trips", label: "Trips" },
  { id: "ai-planner", label: "AI Trip Planner", icon: "auto_awesome" },
  { id: "about", label: "About" },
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
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [systemPrefersDark, setSystemPrefersDark] = useState(
    () => window.matchMedia("(prefers-color-scheme: dark)").matches,
  );

  useEffect(() => {
    const colorScheme = window.matchMedia("(prefers-color-scheme: dark)");
    const updateSystemPreference = (event) =>
      setSystemPrefersDark(event.matches);

    colorScheme.addEventListener("change", updateSystemPreference);
    return () =>
      colorScheme.removeEventListener("change", updateSystemPreference);
  }, []);

  const isDarkTheme =
    theme === "dark" || (theme === "system" && systemPrefersDark);
  const toggleTheme = () => onThemeChange(isDarkTheme ? "light" : "dark");

  const firstName = (user?.name || "").split(" ")[0];

  const isNavItemActive = (itemId) => {
    if (activePage === itemId) return true;

    if (itemId === "explore" && activePage === "destination-details") {
      return true;
    }

    if (
      itemId === "tour-guides" &&
      ["guide-profile", "guide-booking"].includes(activePage)
    ) {
      return true;
    }

    if (
      itemId === "trips" &&
      ["trip-details", "trip-booking"].includes(activePage)
    ) {
      return true;
    }

    if (itemId === "ai-planner" && ["ai-planner", "itinerary", "plan-booking"].includes(activePage)) {
      return true;
    }

    return false;
  };

  // Pages can pass their own handler. Otherwise the button opens the account page.
  const openAccount = onAccountClick ?? (() => onNavigate("account"));

  return (
    <header className="sticky top-0 z-30 bg-surface-container-lowest dark:bg-dark-surface-container-lowest border-b border-outline-variant dark:border-dark-outline-variant transition-colors duration-state-change">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-gutter-xl h-18 flex items-center justify-between gap-4 lg:gap-6 py-gutter-md">
        {/* Logo */}
        <button type="button" onClick={() => onNavigate("home")}>
          <Logo color={"dark"} />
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
                aria-current={isActive ? "page" : undefined}
                className={`font-label text-label-lg py-2 whitespace-nowrap shrink-0 transition-colors duration-state-change cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary dark:focus-visible:ring-dark-secondary ${
                  isActive
                    ? "text-primary dark:text-brand-sky border-b-3 border-primary dark:border-brand-sky"
                    : "text-on-surface-variant dark:text-dark-on-surface-variant hover:text-primary dark:hover:text-brand-sky border-b-2 border-transparent"
                }`}
              >
                {item.icon && (
                  <span
                    className="material-symbols-outlined mr-1 text-accent dark:text-dark-accent"
                    aria-hidden="true"
                  >
                    {item.icon}
                  </span>
                )}
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-gutter-sm shrink-0">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${isDarkTheme ? "light" : "dark"} mode`}
            aria-pressed={isDarkTheme}
            className="inline-flex items-center justify-center w-9 h-9 rounded border border-outline-variant dark:border-dark-outline-variant bg-surface-container-lowest dark:bg-dark-surface-container-lowest text-on-surface dark:text-dark-on-surface hover:bg-surface-container-low dark:hover:bg-dark-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary dark:focus-visible:ring-dark-secondary transition-colors duration-state-change cursor-pointer"
          >
            <span
              className="material-symbols-outlined text-title-md"
              aria-hidden="true"
            >
              {isDarkTheme ? "dark_mode" : "light_mode"}
            </span>
          </button>

          {/* Account / Authentication */}
          {isLoggedIn ? (
            <Button
              id="account-btn"
              variant="outline"
              size="md"
              onClick={openAccount}
              className="hidden! h-9 sm:inline-flex! py-0!"
            >
              <span
                className="material-symbols-outlined text-title-md text-secondary dark:text-dark-secondary"
                aria-hidden="true"
              >
                account_circle
              </span>

              <span id="account-label" className="whitespace-nowrap">
                {firstName}
                {wishlistCount > 0 ? ` (${wishlistCount})` : ""}
              </span>
            </Button>
          ) : (
            <div className="hidden sm:flex items-center gap-gutter-sm">
              <Button
                variant="outline"
                size="md"
                onClick={() => onOpenAuth("login")}
              >
                Log In
              </Button>

              <Button
                variant="primary"
                size="md"
                onClick={() => onOpenAuth("signup")}
              >
                Sign Up
              </Button>
            </div>
          )}

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((isOpen) => !isOpen)}
            aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-navigation"
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded border border-outline-variant dark:border-dark-outline-variant bg-surface-container-lowest dark:bg-dark-surface-container-lowest text-on-surface dark:text-dark-on-surface hover:bg-surface-container-low dark:hover:bg-dark-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary dark:focus-visible:ring-dark-secondary transition-colors duration-state-change cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              {isMobileMenuOpen ? "close" : "menu"}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMobileMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-outline-variant dark:border-dark-outline-variant bg-surface-container-lowest dark:bg-dark-surface-container-lowest px-4 py-gutter-sm"
        >
          <div className="flex flex-col">
            {NAV_ITEMS.map((item) => {
              const isActive = isNavItemActive(item.id);

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onNavigate(item.id);
                    setIsMobileMenuOpen(false);
                  }}
                  aria-current={isActive ? "page" : undefined}
                  className={`w-full rounded px-gutter-md py-2.5 text-left font-label text-label-lg transition-colors duration-state-change cursor-pointer ${
                    isActive
                      ? "bg-primary-container dark:bg-dark-primary-container text-primary dark:text-dark-on-primary-container"
                      : "text-on-surface-variant dark:text-dark-on-surface-variant hover:bg-surface-container-low dark:hover:bg-dark-surface-container-low hover:text-primary dark:hover:text-brand-sky"
                  }`}
                >
                  {item.icon && (
                    <span
                      className="material-symbols-outlined mr-2 text-accent dark:text-dark-accent"
                      aria-hidden="true"
                    >
                      {item.icon}
                    </span>
                  )}
                  {item.label}
                </button>
              );
            })}
          </div>

          <div className="sm:hidden flex flex-col gap-gutter-sm border-t border-outline-variant dark:border-dark-outline-variant mt-gutter-sm pt-gutter-sm">
            {isLoggedIn ? (
              <Button variant="outline" fullWidth onClick={openAccount}>
                My Account
              </Button>
            ) : (
              <>
                <Button
                  variant="outline"
                  fullWidth
                  onClick={() => onOpenAuth("login")}
                >
                  Log In
                </Button>
                <Button
                  variant="primary"
                  fullWidth
                  onClick={() => onOpenAuth("signup")}
                >
                  Sign Up
                </Button>
              </>
            )}
          </div>
        </nav>
      )}
    </header>
  );
}

export default Navbar;
