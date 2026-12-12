import { Button } from '../../components/ui/Button';
import { TripsCard } from './TripsCard';

const SELECT =
  'w-full py-2 px-3 rounded border border-outline-variant dark:border-dark-outline-variant bg-surface dark:bg-dark-surface-container-low text-on-surface dark:text-dark-on-surface font-body text-body-md focus:outline-none focus:border-secondary dark:focus:border-dark-secondary focus:ring-1 focus:ring-secondary dark:focus:ring-dark-secondary';

const CHIP_LABEL = {
  duration: { '1-2': '1–2 Days', '3-4': '3–4 Days', '5+': '5+ Days' },
  price: { under300: 'Under $300', '300to600': '$300 – $600', over600: '$600+' },
};

export function TripsListingSection({ filters, locations, results, onChange, onOpenSheet, onClearAll, onOpenTrip }) {
  const chips = [
    filters.category !== 'All' && filters.category,
    filters.location !== 'All' && filters.location,
    filters.duration !== 'All' && CHIP_LABEL.duration[filters.duration],
    filters.price !== 'All' && CHIP_LABEL.price[filters.price],
  ].filter(Boolean);


  return (
    <section id="all-trips-section" aria-labelledby="all-trips-heading" className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-gutter-xl py-gutter-lg lg:py-section-sm">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">

        {/* Desktop filter sidebar */}
        <aside aria-label="Filter trips" className="hidden lg:flex lg:col-span-3 bg-surface-container-lowest dark:bg-dark-surface-container-lowest border border-outline-variant dark:border-dark-outline-variant rounded-lg p-gutter-lg flex-col gap-gutter-lg">
          <div className="flex items-center justify-between pb-gutter-sm border-b border-outline-variant dark:border-dark-outline-variant">
            <h2 className="font-headline text-headline-sm text-on-surface dark:text-dark-on-surface">Filter Trips</h2>
            <button type="button" onClick={onClearAll} className="font-label text-label-md text-secondary dark:text-dark-secondary hover:text-primary dark:hover:text-brand-sky cursor-pointer">Clear All</button>
          </div>

          <div className="flex flex-col gap-gutter-xs">
            <label htmlFor="trips-sidebar-search" className="font-label text-label-md text-on-surface dark:text-dark-on-surface">Search</label>
            <input
              id="trips-sidebar-search"
              type="search"
              value={filters.search}
              onChange={(e) => onChange({ search: e.target.value })}
              placeholder="Trip or destination..."
              className={SELECT}
            />
          </div>

          <div className="flex flex-col gap-gutter-xs">
            <label htmlFor="trips-location" className="font-label text-label-md text-on-surface dark:text-dark-on-surface">Destination / Location</label>
            <select id="trips-location" value={filters.location} onChange={(e) => onChange({ location: e.target.value })} className={SELECT}>
              <option value="All">All Destinations</option>
              {locations.map((loc) => <option key={loc} value={loc}>{loc}</option>)}
            </select>
          </div>

          <div className="flex flex-col gap-gutter-xs">
            <label htmlFor="trips-duration" className="font-label text-label-md text-on-surface dark:text-dark-on-surface">Duration</label>
            <select id="trips-duration" value={filters.duration} onChange={(e) => onChange({ duration: e.target.value })} className={SELECT}>
              <option value="All">Any Duration</option>
              <option value="1-2">1–2 Days</option>
              <option value="3-4">3–4 Days</option>
              <option value="5+">5+ Days</option>
            </select>
          </div>

          <div className="flex flex-col gap-gutter-xs">
            <label htmlFor="trips-price" className="font-label text-label-md text-on-surface dark:text-dark-on-surface">Price Range</label>
            <select id="trips-price" value={filters.price} onChange={(e) => onChange({ price: e.target.value })} className={SELECT}>
              <option value="All">Any Price</option>
              <option value="under300">Under $300</option>
              <option value="300to600">$300 – $600</option>
              <option value="over600">$600+</option>
            </select>
          </div>
        </aside>

        <div className="lg:col-span-9 flex flex-col gap-gutter-md lg:gap-gutter-lg min-w-0">
          <div className="flex items-center justify-between gap-gutter-md">
            <div>
              <h2 id="all-trips-heading" className="font-headline text-headline-sm lg:text-headline-lg text-on-surface dark:text-dark-on-surface">All Trips</h2>
              <p className="font-body text-body-sm lg:text-body-md text-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                Showing {results.length} curated trip{results.length === 1 ? '' : 's'}
              </p>
            </div>
            <div className="flex items-center gap-gutter-sm">
              {/* Mobile filter button */}
              <button
                type="button"
                onClick={onOpenSheet}
                className="lg:hidden inline-flex items-center gap-1.5 px-3 py-2 rounded border border-outline-variant dark:border-dark-outline-variant bg-surface-container-lowest dark:bg-dark-surface-container-lowest text-on-surface dark:text-dark-on-surface font-label text-label-md cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md text-secondary dark:text-dark-secondary" aria-hidden="true">tune</span>
                <span>Filters</span>
              </button>
              <label htmlFor="trips-sort" className="hidden lg:inline font-label text-label-md text-on-surface-variant dark:text-dark-on-surface-variant">Sort by</label>
              <select
                id="trips-sort"
                aria-label="Sort trips"
                value={filters.sort}
                onChange={(e) => onChange({ sort: e.target.value })}
                className="py-2 pl-3 pr-8 rounded border border-outline-variant dark:border-dark-outline-variant bg-surface-container-lowest dark:bg-dark-surface-container-lowest text-on-surface dark:text-dark-on-surface font-label text-label-md"
              >
                <option value="popular">Most Popular</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="recent">Recently Added</option>
              </select>
            </div>
          </div>

          {chips.length > 0 && (
            <div className="flex flex-wrap items-center gap-gutter-sm">
              {chips.map((c) => (
                <span key={c} className="px-3 py-1 rounded-full bg-secondary-container dark:bg-dark-secondary-container text-on-secondary-container dark:text-dark-on-secondary-container font-label text-label-md">
                  {c}
                </span>
              ))}
            </div>
          )}

          {results.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-gutter-md lg:gap-gutter-lg items-stretch">
              {results.map((trip) => (
                <TripsCard key={trip.id} trip={trip} onOpen={onOpenTrip} />
              ))}
            </div>
          ) : (
            <div className="bg-surface-container-lowest dark:bg-dark-surface-container-lowest border border-outline-variant dark:border-dark-outline-variant rounded-lg p-section-sm text-center flex flex-col items-center gap-gutter-md">
              <span className="material-symbols-outlined text-headline-lg text-secondary dark:text-dark-secondary" aria-hidden="true">luggage</span>
              <h3 className="font-headline text-headline-sm text-on-surface dark:text-dark-on-surface">No trips match your filters</h3>
              <p className="font-body text-body-md text-on-surface-variant dark:text-dark-on-surface-variant max-w-md">
                Try adjusting your duration, price range, or destination filters to discover more curated trips.
              </p>
              <Button size="lg" onClick={onClearAll}>Clear All Filters</Button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default TripsListingSection;
