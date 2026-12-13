import { Button } from '../../components/ui/Button';

const SELECT =
  'w-full py-2 px-3 rounded border border-outline-variant dark:border-dark-outline-variant bg-surface dark:bg-dark-surface-container-low text-on-surface dark:text-dark-on-surface font-body text-body-md focus:outline-none focus:border-secondary dark:focus:border-dark-secondary focus:ring-1 focus:ring-secondary dark:focus:ring-dark-secondary';

// Mobile filter sheet. Desktop uses the sidebar in TripsListingSection.
export function TripsFilterSheet({ ref, filters, locations, onChange, onClose }) {
  return (
    <dialog
      ref={ref}
      aria-labelledby="trips-sheet-title"
      className="w-full max-w-sm rounded-t-lg bg-surface-container-lowest dark:bg-dark-surface-container-lowest text-on-surface dark:text-dark-on-surface border border-outline-variant dark:border-dark-outline-variant p-gutter-md shadow-xl backdrop:bg-scrim/50"
    >
      <header className="flex items-center justify-between pb-3 border-b border-outline-variant dark:border-dark-outline-variant mb-gutter-md">
        <h2 id="trips-sheet-title" className="font-headline text-headline-sm text-on-surface dark:text-dark-on-surface">Filter Trips</h2>
        <button type="button" aria-label="Close" onClick={onClose} className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-surface-container-low dark:hover:bg-dark-surface-container-low cursor-pointer">
          <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">close</span>
        </button>
      </header>
      <div className="flex flex-col gap-gutter-md">
        <label className="flex flex-col gap-gutter-xs font-label text-label-md">
          Destination
          <select value={filters.location} onChange={(e) => onChange({ location: e.target.value })} className={SELECT}>
            <option value="All">All Destinations</option>
            {locations.map((loc) => <option key={loc} value={loc}>{loc}</option>)}
          </select>
        </label>
        <label className="flex flex-col gap-gutter-xs font-label text-label-md">
          Duration
          <select value={filters.duration} onChange={(e) => onChange({ duration: e.target.value })} className={SELECT}>
            <option value="All">Any Duration</option>
            <option value="1-2">1–2 Days</option>
            <option value="3-4">3–4 Days</option>
            <option value="5+">5+ Days</option>
          </select>
        </label>
        <label className="flex flex-col gap-gutter-xs font-label text-label-md">
          Price Range
          <select value={filters.price} onChange={(e) => onChange({ price: e.target.value })} className={SELECT}>
            <option value="All">Any Price</option>
            <option value="under300">Under $300</option>
            <option value="300to600">$300 – $600</option>
            <option value="over600">$600+</option>
          </select>
        </label>
        <Button size="lg" fullWidth onClick={onClose}>Apply Filters</Button>
      </div>
    </dialog>
  );
}

export default TripsFilterSheet;
