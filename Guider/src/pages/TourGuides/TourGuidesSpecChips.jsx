// Mobile-only specialization chips. Desktop uses the sidebar select instead.
export function TourGuidesSpecChips({ specializations, selected, onSelect }) {
  const chips = ['All', ...specializations];
  return (
    <section className="lg:hidden bg-surface-container-lowest dark:bg-dark-surface-container-lowest border-b border-outline-variant dark:border-dark-outline-variant py-gutter-md">
      <div className="flex items-center gap-gutter-sm overflow-x-auto px-4 pb-1">
        {chips.map((spec) => {
          const active = selected === spec;
          return (
            <button
              key={spec}
              type="button"
              aria-pressed={active}
              onClick={() => onSelect(spec)}
              className={`shrink-0 px-3 py-2 rounded-full border font-label text-label-md transition-colors cursor-pointer ${
                active
                  ? 'bg-primary dark:bg-brand-sky border-primary dark:border-brand-sky text-on-primary dark:text-dark-on-primary'
                  : 'border-outline-variant dark:border-dark-outline-variant bg-surface dark:bg-dark-surface text-on-surface dark:text-dark-on-surface'
              }`}
            >
              {spec === 'All' ? 'All Guides' : spec}
            </button>
          );
        })}
      </div>
    </section>
  );
}

export default TourGuidesSpecChips;
