// Horizontal scroll on mobile, wrapping chips on desktop.
export function FAQsCategoryChips({ categories, selected, onSelect }) {
  const chips = ['All', ...categories];
  return (
    <div className="flex items-center gap-gutter-sm overflow-x-auto lg:flex-wrap lg:overflow-visible pb-1">
      {chips.map((cat) => {
        const active = selected === cat;
        return (
          <button
            key={cat}
            type="button"
            aria-pressed={active}
            onClick={() => onSelect(cat)}
            className={`shrink-0 px-3 lg:px-gutter-md py-2 rounded-full border font-label text-label-md lg:text-label-lg transition-colors cursor-pointer ${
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
