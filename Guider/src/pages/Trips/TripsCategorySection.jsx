// Category row. Horizontal scroll on mobile, wrapping chips on desktop.
export function TripsCategorySection({ categories, selected, onSelect }) {
  const chips = ['All', ...categories];

  return (
    <section aria-labelledby="trip-categories-heading" className="bg-surface-container-lowest dark:bg-dark-surface-container-lowest border-b lg:border-y border-outline-variant dark:border-dark-outline-variant py-gutter-md lg:py-gutter-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-gutter-xl">
        <h2 id="trip-categories-heading" className="font-headline text-title-md lg:text-headline-md text-on-surface dark:text-dark-on-surface mb-gutter-sm lg:mb-gutter-md">
          Browse by Category
        </h2>
        <div className="flex items-center gap-gutter-sm overflow-x-auto lg:flex-wrap lg:overflow-visible pb-1">
          {chips.map((cat) => {
            const active = cat === 'All' ? selected === 'All' : selected === cat;
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={active}
                onClick={() => onSelect(cat)}
                className={`shrink-0 inline-flex items-center px-3 lg:px-gutter-md py-2 lg:py-2.5 rounded-full border font-label text-label-md transition-colors cursor-pointer ${
                  active
                    ? 'bg-primary dark:bg-brand-sky border-primary dark:border-brand-sky text-on-primary dark:text-dark-on-primary'
                    : 'border-outline-variant dark:border-dark-outline-variant bg-surface dark:bg-dark-surface text-on-surface dark:text-dark-on-surface hover:border-secondary dark:hover:border-dark-secondary'
                }`}
              >
                {cat === 'All' ? 'All Trips' : cat}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default TripsCategorySection;
