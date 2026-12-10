
const guiderLogo = new URL(
  '../assets/brand/Guider-logo.png',
  import.meta.url
).href;

export function Footer({ onNavigate, onExploreCategory, onNotify }) {
  const handleShare = async () => {
    try {
      if (navigator.clipboard && window.location?.href) {
        await navigator.clipboard.writeText(window.location.href);
        onNotify('Link copied to clipboard');
      } else {
        onNotify('Share Guider with fellow travelers');
      }
    } catch {
      onNotify('Share Guider with fellow travelers');
    }
  };

  return (
    <footer className="bg-primary dark:bg-dark-surface-container-lowest text-on-primary dark:text-dark-on-surface border-t border-transparent dark:border-dark-outline-variant mt-auto transition-colors duration-state-change">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-gutter-xl py-section-sm">

        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-xl pb-gutter-xl border-b border-on-primary/15 dark:border-dark-outline-variant">

          {/* Brand Section */}
          <div className="md:col-span-4 flex flex-col gap-gutter-sm">

            {/* Guider Logo */}
            <div className="flex items-center gap-gutter-sm text-on-primary dark:text-brand-sky">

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
            </div>

            <p className="font-body text-body-md text-on-primary/80 dark:text-dark-on-surface-variant max-w-sm">
              Helping curious travelers discover Egypt&apos;s iconic monuments, hidden gems, and trusted local guides.
            </p>

            {/* Social Actions */}
            <div className="flex items-center gap-gutter-sm pt-gutter-xs">

              <button
                type="button"
                onClick={() => onNotify('Follow @guider.egypt for daily destination highlights')}
                aria-label="Guider photography highlights"
                className="w-9 h-9 rounded-full bg-on-primary/10 dark:bg-dark-surface-container hover:bg-on-primary/20 dark:hover:bg-dark-surface-container-high flex items-center justify-center transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  photo_camera
                </span>
              </button>

              <button
                type="button"
                onClick={handleShare}
                aria-label="Share Guider"
                className="w-9 h-9 rounded-full bg-on-primary/10 dark:bg-dark-surface-container hover:bg-on-primary/20 dark:hover:bg-dark-surface-container-high flex items-center justify-center transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  share
                </span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('contact')}
                aria-label="Contact Guider"
                className="w-9 h-9 rounded-full bg-on-primary/10 dark:bg-dark-surface-container hover:bg-on-primary/20 dark:hover:bg-dark-surface-container-high flex items-center justify-center transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  mail
                </span>
              </button>

            </div>
          </div>

          {/* Platform Links */}
          <div className="md:col-span-3 flex flex-col gap-gutter-sm">

            <h3 className="font-label text-label-md text-on-primary/70 dark:text-dark-on-surface-variant uppercase">
              Platform
            </h3>

            <ul className="flex flex-col gap-gutter-xs font-body text-body-md">
              {[
                { id: 'home', label: 'Home' },
                { id: 'explore', label: 'Explore Destinations' },
                { id: 'tour-guides', label: 'Tour Guides' },
                { id: 'trips', label: 'Curated Trips' },
                { id: 'ai-planner', label: 'AI Trip Planner' },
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
                'Historical Sites',
                'Museums',
                'Beaches',
                'Nature',
                'Hidden Gems',
              ].map((cat) => (
                <li key={cat}>
                  <button
                    type="button"
                    onClick={() => {
                      if (onExploreCategory) {
                        onExploreCategory(cat);
                      } else {
                        onNavigate('explore');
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
                  onClick={() => onNavigate('share-hidden-gem')}
                  className="text-on-primary/85 dark:text-dark-on-surface-variant hover:text-accent dark:hover:text-brand-sky transition-colors cursor-pointer"
                >
                  Share a Hidden Gem
                </button>
              </li>

              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('faqs')}
                  className="text-on-primary/85 dark:text-dark-on-surface-variant hover:text-accent dark:hover:text-brand-sky transition-colors cursor-pointer"
                >
                  FAQs
                </button>
              </li>

              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="text-on-primary/85 dark:text-dark-on-surface-variant hover:text-accent dark:hover:text-brand-sky transition-colors cursor-pointer"
                >
                  Contact Us
                </button>
              </li>

              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="text-on-primary/85 dark:text-dark-on-surface-variant hover:text-accent dark:hover:text-brand-sky transition-colors cursor-pointer"
                >
                  About Guider
                </button>
              </li>

              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('account')}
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
