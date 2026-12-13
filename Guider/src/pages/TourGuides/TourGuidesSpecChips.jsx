// Mobile-only specialization chips. Desktop uses the sidebar select instead.
export function TourGuidesSpecChips({ specializations, selected, onSelect }) {
  const chips = ['All', ...specializations];
  return (
    <section
      aria-labelledby="guide-specializations-heading"
      className="lg:hidden bg-surface-container-lowest dark:bg-dark-surface-container-lowest border-b border-outline-variant dark:border-dark-outline-variant py-gutter-md"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col gap-gutter-sm">
        <h2
          id="guide-specializations-heading"
          className="font-headline text-title-md text-on-surface dark:text-dark-on-surface"
        >
          Browse by Specialization
        </h2>
        <div className="flex flex-wrap items-center gap-gutter-xs sm:gap-gutter-sm">
          {chips.map((spec) => {
            const active = selected === spec;
            return (
              <button
                key={spec}
                type="button"
                aria-pressed={active}
                onClick={() => onSelect(spec)}
                className={`inline-flex max-w-full items-center justify-center whitespace-normal wrap-break-words px-3 py-2 rounded-full border font-label text-label-md text-center transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary dark:focus-visible:ring-dark-secondary cursor-pointer ${
                  active
                    ? 'bg-primary dark:bg-brand-sky border-primary dark:border-brand-sky text-on-primary dark:text-dark-on-primary'
                    : 'border-outline-variant dark:border-dark-outline-variant bg-surface dark:bg-dark-surface text-on-surface dark:text-dark-on-surface hover:border-secondary dark:hover:border-dark-secondary'
                }`}
              >
                {spec === 'All' ? 'All Guides' : spec}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default TourGuidesSpecChips;
