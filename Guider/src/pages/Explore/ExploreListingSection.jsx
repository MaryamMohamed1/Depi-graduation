import { ImageWithFallback } from '../../components/ImageWithFallback';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { FilterChip } from '../../components/ui/Chip';
import { ExploreFiltersSidebar } from './ExploreFiltersSidebar';

export function ExploreListingSection({
  search,
  city,
  category,
  sort,
  safePage,
  totalPages,
  filteredCount,
  paginatedDestinations,
  activeChips,
  wishlist,
  onSearchChange,
  onCityChange,
  onCategoryChange,
  onSortChange,
  onClearChip,
  onClearAll,
  onPageChange,
  onToggleWishlist,
  onSelectDestination,
}) {
  return (
    <section
      id="explore-listing"
      aria-labelledby="destinations-heading"
      className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-gutter-xl py-section-sm"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
        <ExploreFiltersSidebar
          search={search}
          city={city}
          category={category}
          onSearchChange={onSearchChange}
          onCityChange={onCityChange}
          onCategoryChange={onCategoryChange}
          onClearAll={onClearAll}
        />

        {/* Right Column: Results Header, Active Chips, 3-Column Grid & Pagination */}
        <div className="lg:col-span-9 flex flex-col gap-gutter-lg">
          <div className="flex flex-wrap items-center justify-between gap-gutter-md">
            <div>
              <h2
                id="destinations-heading"
                className="font-headline text-headline-lg text-on-surface dark:text-dark-on-surface"
              >
                Destinations in Egypt
              </h2>
              <p
                id="results-count"
                className="font-body text-body-md text-on-surface-variant dark:text-dark-on-surface-variant tabular-nums"
              >
                Showing {paginatedDestinations.length} of {filteredCount} destination
                {filteredCount === 1 ? '' : 's'}
              </p>
            </div>

            <div className="flex items-center gap-gutter-sm">
              <label
                htmlFor="sort-select"
                className="font-label text-label-md text-on-surface-variant dark:text-dark-on-surface-variant whitespace-nowrap"
              >
                Sort by
              </label>
              <select
                id="sort-select"
                value={sort}
                onChange={(e) => onSortChange(e.target.value)}
                className="py-2 pl-3 pr-8 rounded border border-outline-variant dark:border-dark-outline-variant bg-surface-container-lowest dark:bg-dark-surface-container-lowest text-on-surface dark:text-dark-on-surface font-label text-label-md focus:outline-none focus:border-secondary dark:focus:border-dark-secondary focus:ring-1 focus:ring-secondary dark:focus:ring-dark-secondary"
              >
                <option value="popular">Most Popular</option>
                <option value="rating">Highest Rated</option>
                <option value="recent">Recently Added</option>
              </select>
            </div>
          </div>

          {activeChips.length > 0 && (
            <div id="active-filters-bar" className="flex flex-wrap items-center gap-gutter-sm">
              {activeChips.map((chip) => (
                <FilterChip
                  key={chip.key}
                  label={chip.label}
                  onRemove={() => onClearChip(chip.key)}
                />
              ))}
            </div>
          )}

          {paginatedDestinations.length === 0 ? (
            <Card
              as="div"
              id="empty-state"
              className="p-section-sm text-center flex flex-col items-center gap-gutter-md"
            >
              <div className="w-14 h-14 rounded-full bg-surface-container-low dark:bg-dark-surface-container-low text-secondary dark:text-dark-secondary flex items-center justify-center">
                <span className="material-symbols-outlined text-headline-lg" aria-hidden="true">
                  travel_explore
                </span>
              </div>
              <div className="max-w-md flex flex-col gap-gutter-xs">
                <h3 className="font-headline text-headline-sm text-on-surface dark:text-dark-on-surface">
                  No destinations found
                </h3>
                <p className="font-body text-body-md text-on-surface-variant dark:text-dark-on-surface-variant">
                  We could not find any places matching your current search or filters. Try adjusting your keywords or clearing all filters.
                </p>
              </div>
              <Button id="empty-clear-btn" variant="primary" size="lg" onClick={onClearAll}>
                Clear All Filters
              </Button>
            </Card>
          ) : (
            <div
              id="destinations-grid"
              className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-gutter-lg items-stretch"
            >
              {paginatedDestinations.map((d) => {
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
                        aria-label={`${saved ? 'Remove' : 'Save'} ${d.name} ${
                          saved ? 'from' : 'to'
                        } wishlist`}
                        aria-pressed={saved}
                        className={`wishlist-btn absolute top-3 right-3 inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface-container-lowest dark:bg-dark-surface-container-lowest ${
                          saved
                            ? 'text-error dark:text-dark-error'
                            : 'text-on-surface dark:text-dark-on-surface'
                        } shadow-sm hover:bg-surface-container-low dark:hover:bg-dark-surface-container-low transition-colors duration-state-change cursor-pointer`}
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
                      <header className="flex items-center justify-between gap-gutter-sm">
                        <span className="inline-flex items-center gap-1 text-secondary dark:text-dark-secondary font-label text-label-md">
                          <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                            location_on
                          </span>
                          <span>{d.city}, Egypt</span>
                        </span>
                        <span className="inline-flex items-center gap-1 text-on-surface dark:text-dark-on-surface font-label text-label-md tabular-nums">
                          <span
                            className="material-symbols-outlined text-body-md text-accent dark:text-dark-accent"
                            style={{ fontVariationSettings: "'FILL' 1" }}
                            aria-hidden="true"
                          >
                            star
                          </span>
                          <span>{d.rating.toFixed(1)}</span>
                        </span>
                      </header>

                      <h3 className="font-headline text-title-md text-on-surface dark:text-dark-on-surface">
                        {d.name}
                      </h3>
                      <p className="font-body text-body-md text-on-surface-variant dark:text-dark-on-surface-variant flex-1">
                        {d.desc}
                      </p>

                      <footer className="pt-gutter-sm mt-auto border-t border-outline-variant dark:border-dark-outline-variant">
                        <Button
                          variant="primary"
                          size="lg"
                          fullWidth
                          onClick={() => onSelectDestination(d)}
                        >
                          <span>View Details</span>
                          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                            arrow_forward
                          </span>
                        </Button>
                      </footer>
                    </div>
                  </Card>
                );
              })}
            </div>
          )}

          {filteredCount > 0 && (
            <nav
              id="pagination-bar"
              aria-label="Destinations pagination"
              className="flex flex-wrap items-center justify-between gap-gutter-sm pt-gutter-md border-t border-outline-variant dark:border-dark-outline-variant"
            >
              <span className="font-body text-body-sm text-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                Page {safePage} of {totalPages}
              </span>
              <div className="flex items-center gap-gutter-xs">
                <Button
                  variant="outline"
                  size="sm"
                  disabled={safePage <= 1}
                  onClick={() => onPageChange(safePage - 1)}
                  className="py-2"
                >
                  Previous
                </Button>
                {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((pageNum) => {
                  const isCurrent = pageNum === safePage;
                  return (
                    <button
                      key={pageNum}
                      type="button"
                      onClick={() => onPageChange(pageNum)}
                      aria-current={isCurrent ? 'page' : undefined}
                      className={`w-9 h-9 rounded font-label text-label-md tabular-nums cursor-pointer transition-colors duration-state-change ${
                        isCurrent
                          ? 'bg-primary dark:bg-brand-sky dark:hover:bg-brand-azure text-on-primary dark:text-dark-on-primary'
                          : 'border border-outline-variant dark:border-dark-outline-variant bg-surface-container-lowest dark:bg-dark-surface-container-lowest text-on-surface dark:text-dark-on-surface hover:bg-surface-container-low dark:hover:bg-dark-surface-container-low'
                      }`}
                    >
                      {pageNum}
                    </button>
                  );
                })}
                <Button
                  variant="outline"
                  size="sm"
                  disabled={safePage >= totalPages}
                  onClick={() => onPageChange(safePage + 1)}
                  className="py-2"
                >
                  Next
                </Button>
              </div>
            </nav>
          )}
        </div>
      </div>
    </section>
  );
}
