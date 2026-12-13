import { DESTINATIONS } from '../../data/guiderData';
import { ImageWithFallback } from '../../components/ImageWithFallback';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
export function FeaturedDestinationsSection({
  wishlist,
  onExploreCategory,
  onSelectDestination,
  onToggleWishlist,
}) {
  const featuredDestinations = [
    DESTINATIONS.find((d) => d.id === 'karnak'),
    DESTINATIONS.find((d) => d.id === 'gem'),
    DESTINATIONS.find((d) => d.id === 'siwa'),
  ].filter(Boolean);

  return (
    <section className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-gutter-xl py-section-sm">
      <div className="flex flex-wrap items-end justify-between gap-gutter-md mb-gutter-lg">
        <div>
          <h2 className="font-headline text-headline-lg text-on-surface dark:text-dark-on-surface">
            Featured Destinations
          </h2>
          <p className="font-body text-body-lg text-on-surface-variant dark:text-dark-on-surface-variant">
            Handpicked sanctuaries and iconic landmarks across Cairo, Luxor, and Siwa.
          </p>
        </div>
        <Button variant="outline" size="md" onClick={() => onExploreCategory('All')}>
          <span>Browse All {DESTINATIONS.length} Places</span>
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            arrow_forward
          </span>
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
        {featuredDestinations.map((d) => {
          const saved = wishlist.has(d.id);
          return (
            <Card key={d.id} variant="action" className="group flex flex-col h-full">
              <div className="relative aspect-[4/3] overflow-hidden bg-surface-container dark:bg-dark-surface-container">
                <ImageWithFallback
                  src={d.image}
                  alt={`${d.name} in ${d.city}`}
                  fallbackTitle={d.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-surface-enter"
                />
                <span className="absolute top-3 left-3 inline-flex items-center px-2.5 py-1 rounded-full bg-surface-container-lowest dark:bg-dark-surface-container-lowest text-on-surface dark:text-dark-on-surface font-label text-label-md shadow-sm">
                  {d.category}
                </span>
                <button
                  type="button"
                  onClick={() => onToggleWishlist(d)}
                  aria-label={`${saved ? 'Remove' : 'Save'} ${d.name} wishlist`}
                  aria-pressed={saved}
                  className={`absolute top-3 right-3 inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface-container-lowest dark:bg-dark-surface-container-lowest ${
                    saved ? 'text-error dark:text-dark-error' : 'text-on-surface dark:text-dark-on-surface'
                  } shadow-sm cursor-pointer`}
                >
                  <span
                    className="material-symbols-outlined text-title-md"
                    style={saved ? { fontVariationSettings: "'FILL' 1" } : undefined}
                    aria-hidden="true"
                  >
                    favorite
                  </span>
                </button>
              </div>

              <div className="flex flex-col flex-1 p-gutter-md gap-gutter-sm">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 font-label text-label-md text-secondary dark:text-dark-secondary">
                    <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                      location_on
                    </span>
                    <span>{d.city}, Egypt</span>
                  </span>
                  <span className="inline-flex items-center gap-1 font-label text-label-md tabular-nums">
                    <span
                      className="material-symbols-outlined text-body-md text-accent dark:text-dark-accent"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                      aria-hidden="true"
                    >
                      star
                    </span>
                    <span>{d.rating.toFixed(1)}</span>
                  </span>
                </div>
                <h3 className="font-headline text-title-md text-on-surface dark:text-dark-on-surface">
                  {d.name}
                </h3>
                <p className="font-body text-body-md text-on-surface-variant dark:text-dark-on-surface-variant flex-1">
                  {d.desc}
                </p>
                <div className="pt-gutter-sm mt-auto border-t border-outline-variant dark:border-dark-outline-variant">
                  <Button variant="primary" size="md" fullWidth onClick={() => onSelectDestination(d)}>
                    <span>View Details</span>
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      arrow_forward
                    </span>
                  </Button>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
