// Category chips wrap on small screens and continue wrapping on desktop.
export function TripsCategorySection({ categories, selected, onSelect }) {
  const chips = ['All', ...categories];

  return (
    <section aria-labelledby="trip-categories-heading" className="bg-surface-container-lowest dark:bg-dark-surface-container-lowest border-b lg:border-y border-outline-variant dark:border-dark-outline-variant py-gutter-md lg:py-gutter-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-gutter-xl">
        <h2 id="trip-categories-heading" className="font-headline text-title-md lg:text-headline-md text-on-surface dark:text-dark-on-surface mb-gutter-sm lg:mb-gutter-md">
          Browse by Category
        </h2>
        <div className="flex flex-wrap items-center gap-gutter-xs sm:gap-gutter-sm">
          {chips.map((cat) => {
            const active = cat === 'All' ? selected === 'All' : selected === cat;
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={active}
                onClick={() => onSelect(cat)}
                className={`inline-flex max-w-full items-center justify-center whitespace-normal break-words px-3 lg:px-gutter-md py-2 lg:py-2.5 rounded-full border font-label text-label-md text-center transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary dark:focus-visible:ring-dark-secondary cursor-pointer ${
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
