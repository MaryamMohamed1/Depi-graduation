import { Button } from '../../components/ui/Button';

const SELECT =
  'w-full py-2 px-3 rounded border border-outline-variant dark:border-dark-outline-variant bg-surface dark:bg-dark-surface-container-low text-on-surface dark:text-dark-on-surface font-body text-body-md focus:outline-none focus:border-secondary dark:focus:border-dark-secondary focus:ring-1 focus:ring-secondary dark:focus:ring-dark-secondary';

// Mobile filter sheet. Desktop uses the sidebar in TourGuidesListingSection.
export function TourGuidesFilterSheet({ ref, filters, cities, languages, onChange, onClose }) {
  return (
    <dialog
      ref={ref}
      aria-labelledby="tg-sheet-title"
      className="w-full max-w-sm rounded-t-lg bg-surface-container-lowest dark:bg-dark-surface-container-lowest text-on-surface dark:text-dark-on-surface border border-outline-variant dark:border-dark-outline-variant p-gutter-md shadow-xl backdrop:bg-scrim/50"
    >
      <header className="flex items-center justify-between pb-3 border-b border-outline-variant dark:border-dark-outline-variant mb-gutter-md">
        <h2 id="tg-sheet-title" className="font-headline text-headline-sm text-on-surface dark:text-dark-on-surface">Filter Guides</h2>
        <button type="button" aria-label="Close" onClick={onClose} className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-surface-container-low dark:hover:bg-dark-surface-container-low cursor-pointer">
          <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">close</span>
        </button>
      </header>
      <div className="flex flex-col gap-gutter-md">
        <label className="flex flex-col gap-gutter-xs font-label text-label-md">
          City
          <select value={filters.city} onChange={(e) => onChange({ city: e.target.value })} className={SELECT}>
            <option value="All">All Cities</option>
            {cities.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </label>
        <label className="flex flex-col gap-gutter-xs font-label text-label-md">
          Language
          <select value={filters.language} onChange={(e) => onChange({ language: e.target.value })} className={SELECT}>
            <option value="All">All Languages</option>
            {languages.map((l) => <option key={l} value={l}>{l}</option>)}
          </select>
        </label>
        <Button size="lg" fullWidth onClick={onClose}>Apply Filters</Button>
      </div>
    </dialog>
  );
}

export default TourGuidesFilterSheet;
