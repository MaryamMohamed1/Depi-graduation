import Logo from "./ui/Logo";
import { NavLink } from "react-router-dom";
import { Button } from "./ui/Button";

export function Footer({ onNavigate, onExploreCategory, onNotify }) {
  const handleNewsletterSubmit = (event) => {
    event.preventDefault();
    onNotify("Newsletter subscriptions are coming soon.");
  };

  return (
    <footer
      id="footer"
      className="bg-primary dark:bg-dark-surface-container-lowest text-on-primary dark:text-dark-on-surface border-t border-transparent dark:border-dark-outline-variant mt-auto transition-colors duration-state-change"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-gutter-xl py-section-sm">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-xl pb-gutter-xl border-b border-on-primary/15 dark:border-dark-outline-variant">
          {/* Brand Section */}
          <div className="md:col-span-4 flex flex-col gap-gutter-sm">
            <Logo />

            <p className="font-body text-body-md text-on-primary/80 dark:text-dark-on-surface-variant max-w-sm">
              Helping curious travelers discover Egypt&apos;s iconic monuments,
              hidden gems, and trusted local guides.
            </p>

            <form
              aria-label="Newsletter Subscription"
              onSubmit={handleNewsletterSubmit}
              className="flex max-w-xs flex-col gap-gutter-sm pt-gutter-xs"
            >
              <h3 className="font-headline text-headline-sm sm:text-headline-md text-on-primary dark:text-dark-on-surface">
                Stay Updated
              </h3>
              <p className="font-body text-body-sm sm:text-body-md text-on-primary/85 dark:text-dark-on-surface-variant">
                Subscribe to our newsletter for the latest news and updates.
              </p>
              <div className="flex w-full flex-col gap-gutter-sm">
                <input
                  type="email"
                  name="email"
                  autoComplete="email"
                  placeholder="Enter your email"
                  aria-label="Email address for newsletter"
                  required
                  className="w-full rounded border border-on-primary/30 dark:border-dark-outline-variant bg-on-primary/10 dark:bg-dark-surface-container px-gutter-md py-2.5 font-body text-body-md text-on-primary dark:text-dark-on-surface placeholder:text-on-primary/60 dark:placeholder:text-dark-on-surface-variant focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent dark:focus-visible:ring-dark-accent focus-visible:ring-offset-2 focus-visible:ring-offset-primary dark:focus-visible:ring-offset-dark-surface-container-lowest"
                />
                <Button type="submit" variant="accent" size="lg" fullWidth>
                  Subscribe
                </Button>
              </div>
            </form>
          </div>

          {/* Platform Links */}
          <div className="md:col-span-3 flex flex-col gap-gutter-sm">
            <h3 className="font-label text-label-md text-on-primary/70 dark:text-dark-on-surface-variant uppercase">
              Platform
            </h3>

            <ul className="flex flex-col gap-gutter-xs font-body text-body-md">
              {[
                { id: "home", label: "Home" },
                { id: "explore", label: "Explore Destinations" },
                { id: "tour-guides", label: "Tour Guides" },
                { id: "trips", label: "Curated Trips" },
                { id: "ai-planner", label: "AI Trip Planner" },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.id)}
                    className="text-on-primary/85 dark:text-dark-on-surface-variant hover:text-accent dark:hover:text-brand-sky transition-colors cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Explore Categories */}
          <div className="md:col-span-3 flex flex-col gap-gutter-sm">
            <h3 className="font-label text-label-md text-on-primary/70 dark:text-dark-on-surface-variant uppercase">
              Explore Categories
            </h3>

            <ul className="flex flex-col gap-gutter-xs font-body text-body-md">
              {[
                "Historical Sites",
                "Museums",
                "Beaches",
                "Nature",
                "Hidden Gems",
              ].map((cat) => (
                <li key={cat}>
                  <button
                    type="button"
                    onClick={() => {
                      if (onExploreCategory) {
                        onExploreCategory(cat);
                      } else {
                        onNavigate("explore");
                      }
                    }}
                    className="text-on-primary/85 dark:text-dark-on-surface-variant hover:text-accent dark:hover:text-brand-sky transition-colors cursor-pointer"
                  >
                    {cat}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div className="md:col-span-2 flex flex-col gap-gutter-sm">
            <h3 className="font-label text-label-md text-on-primary/70 dark:text-dark-on-surface-variant uppercase">
              Support
            </h3>

            <ul className="flex flex-col gap-gutter-xs font-body text-body-md">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate("faqs")}
                  className="text-on-primary/85 dark:text-dark-on-surface-variant hover:text-accent dark:hover:text-brand-sky transition-colors cursor-pointer"
                >
                  FAQs
                </button>
              </li>

              <li>
                <NavLink
                  className="text-on-primary/85 dark:text-dark-on-surface-variant hover:text-accent dark:hover:text-brand-sky transition-colors cursor-pointer"
                  to="/contact-support"
                >
                  Contact Us
                </NavLink>
              </li>

              <li>
                <button
                  type="button"
                  onClick={() => onNavigate("about")}
                  className="text-on-primary/85 dark:text-dark-on-surface-variant hover:text-accent dark:hover:text-brand-sky transition-colors cursor-pointer"
                >
                  About Guider
                </button>
              </li>

              <li>
                <button
                  type="button"
                  onClick={() => onNavigate("account")}
                  className="text-on-primary/85 dark:text-dark-on-surface-variant hover:text-accent dark:hover:text-brand-sky transition-colors cursor-pointer"
                >
                  My Account
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-gutter-lg flex flex-col sm:flex-row items-center justify-between gap-2 font-body text-body-sm text-on-primary/70 dark:text-dark-on-surface-variant">
          <span>© 2026 Guider. All rights reserved.</span>

          <span>Crafted for travelers exploring Egypt</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
