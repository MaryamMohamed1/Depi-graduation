// Category chips wrap on small screens and desktop.
export function FAQsCategoryChips({ categories, selected, onSelect }) {
  const chips = ['All', ...categories];
  return (
    <div className="flex flex-wrap items-center gap-gutter-xs sm:gap-gutter-sm">
      {chips.map((cat) => {
        const active = selected === cat;
        return (
          <button
            key={cat}
            type="button"
            aria-pressed={active}
            onClick={() => onSelect(cat)}
            className={`inline-flex max-w-full items-center justify-center whitespace-normal wrap-break-words text-center px-3 lg:px-gutter-md py-2 rounded-full border font-label text-label-md lg:text-label-lg transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary dark:focus-visible:ring-dark-secondary cursor-pointer ${
              active
                ? 'bg-primary dark:bg-brand-sky border-primary dark:border-brand-sky text-on-primary dark:text-dark-on-primary'
                : 'border-outline-variant dark:border-dark-outline-variant bg-surface-container-lowest dark:bg-dark-surface-container-lowest text-on-surface dark:text-dark-on-surface hover:border-secondary dark:hover:border-dark-secondary'
            }`}
          >
            {cat === 'All' ? 'All Questions' : cat}
          </button>
        );
      })}
    </div>
  );
}

export default FAQsCategoryChips;
