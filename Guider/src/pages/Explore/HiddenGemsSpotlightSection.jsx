import { DESTINATIONS, HIDDEN_GEMS_SPOTLIGHT } from '../../data/guiderData';
import { ImageWithFallback } from '../../components/ImageWithFallback';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';

export function HiddenGemsSpotlightSection({ onExploreHiddenGems, onSelectDestination }) {
  return (
    <section
      aria-labelledby="hidden-gems-heading"
      className="bg-surface-container-low dark:bg-dark-surface-container-low border-y border-outline-variant dark:border-dark-outline-variant transition-colors duration-state-change"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-gutter-xl py-section-lg">
        <div className="flex flex-wrap items-end justify-between gap-gutter-lg mb-gutter-xl">
          <div className="max-w-xl flex flex-col gap-gutter-xs">
            <span className="inline-flex items-center gap-1.5 self-start px-3 py-1 rounded-full bg-accent-container dark:bg-dark-accent-container text-on-accent-container dark:text-dark-on-accent-container font-label text-label-md">
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                auto_awesome
              </span>
              <span>Curated Discovery</span>
            </span>
            <h2
              id="hidden-gems-heading"
              className="font-headline text-headline-lg text-on-surface dark:text-dark-on-surface"
            >
              Discover Hidden Gems
            </h2>
            <p className="font-body text-body-lg text-on-surface-variant dark:text-dark-on-surface-variant">
              Go beyond the usual tourist spots and uncover places worth remembering.
            </p>
          </div>

          <Button
            id="explore-hidden-gems-cta"
            variant="secondary"
            size="lg"
            className="py-3"
            onClick={onExploreHiddenGems}
          >
            <span>Explore All Hidden Gems</span>
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              arrow_forward
            </span>
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          {HIDDEN_GEMS_SPOTLIGHT.map((gem) => {
            const matchedDest = DESTINATIONS.find((d) => d.id === gem.id);
            return (
              <Card
                key={gem.id}
                variant="accent"
                onClick={() => matchedDest && onSelectDestination(matchedDest)}
                className="group flex flex-col cursor-pointer"
              >
                <div className="relative aspect-4/3 overflow-hidden bg-surface-container dark:bg-dark-surface-container">
                  <ImageWithFallback
                    src={gem.image}
                    alt={gem.alt}
                    fallbackTitle={gem.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-surface-enter"
                  />
                  <span className="absolute top-3 left-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-accent-container dark:bg-dark-accent-container text-on-accent-container dark:text-dark-on-accent-container font-label text-label-md shadow-sm">
                    <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                      auto_awesome
                    </span>
                    <span>Hidden Gem</span>
                  </span>
                </div>
                <div className="p-gutter-md flex flex-col gap-gutter-xs flex-1">
                  <span className="font-label text-label-md text-secondary dark:text-dark-secondary">
                    {gem.city}
                  </span>
                  <h3 className="font-headline text-headline-sm text-on-surface dark:text-dark-on-surface">
                    {gem.title}
                  </h3>
                  <p className="font-body text-body-md text-on-surface-variant dark:text-dark-on-surface-variant flex-1">
                    {gem.desc}
                  </p>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
