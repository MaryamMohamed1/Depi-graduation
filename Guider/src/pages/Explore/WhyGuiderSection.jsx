import { Card } from '../../components/ui/Card';

export function WhyGuiderSection({ onScrollToListing, onNavigate }) {
  return (
    <section
      aria-labelledby="why-guider-heading"
      className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-gutter-xl py-section-lg"
    >
      <div className="flex flex-wrap items-end justify-between gap-gutter-lg mb-gutter-xl">
        <div className="max-w-xl flex flex-col gap-gutter-xs">
          <h2
            id="why-guider-heading"
            className="font-headline text-headline-lg text-on-surface dark:text-dark-on-surface"
          >
            Why Guider?
          </h2>
          <p className="font-body text-body-lg text-on-surface-variant dark:text-dark-on-surface-variant">
            Everything you need to move from inspiration to a thoughtful, local-first itinerary.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('about')}
          className="inline-flex items-center gap-1.5 font-label text-label-lg text-secondary dark:text-dark-secondary hover:text-primary dark:hover:text-dark-primary transition-colors duration-state-change whitespace-nowrap cursor-pointer"
        >
          <span>Explore Guider Features</span>
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            arrow_forward
          </span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
        <Card
          variant="elevated"
          onClick={onScrollToListing}
          className="flex flex-col gap-gutter-sm p-gutter-lg hover:border-secondary dark:hover:border-dark-secondary cursor-pointer"
        >
          <div className="w-11 h-11 rounded-md bg-secondary-container dark:bg-dark-secondary-container text-on-secondary-container dark:text-dark-on-secondary-container flex items-center justify-center">
            <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
              explore
            </span>
          </div>
          <h3 className="font-headline text-title-md text-on-surface dark:text-dark-on-surface">
            Discover Unique Destinations
          </h3>
          <p className="font-body text-body-md text-on-surface-variant dark:text-dark-on-surface-variant">
            Browse iconic landmarks alongside lesser-known oases, coastal coves, and cultural quarters across Egypt.
          </p>
        </Card>

        <Card
          variant="elevated"
          onClick={() => onNavigate('tour-guides')}
          className="flex flex-col gap-gutter-sm p-gutter-lg hover:border-secondary dark:hover:border-dark-secondary cursor-pointer"
        >
          <div className="w-11 h-11 rounded-md bg-secondary-container dark:bg-dark-secondary-container text-on-secondary-container dark:text-dark-on-secondary-container flex items-center justify-center">
            <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
              verified_user
            </span>
          </div>
          <h3 className="font-headline text-title-md text-on-surface dark:text-dark-on-surface">
            Find Trusted Local Tour Guides
          </h3>
          <p className="font-body text-body-md text-on-surface-variant dark:text-dark-on-surface-variant">
            Connect directly with vetted local historians and guides who bring each place&apos;s stories to life.
          </p>
        </Card>

        <Card
          variant="elevated"
          onClick={() => onNavigate('trips')}
          className="flex flex-col gap-gutter-sm p-gutter-lg hover:border-secondary dark:hover:border-dark-secondary cursor-pointer"
        >
          <div className="w-11 h-11 rounded-md bg-accent-container dark:bg-dark-accent-container text-on-accent-container dark:text-dark-on-accent-container flex items-center justify-center">
            <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
              auto_awesome
            </span>
          </div>
          <h3 className="font-headline text-title-md text-on-surface dark:text-dark-on-surface">
            Plan Personalized Travel Experiences with AI
          </h3>
          <p className="font-body text-body-md text-on-surface-variant dark:text-dark-on-surface-variant">
            Turn your saved Wishlist into a balanced day-by-day route tailored to your pace and interests.
          </p>
        </Card>
      </div>
    </section>
  );
}
