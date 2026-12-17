import { Button } from '../../components/ui/Button';
import { TourGuideCard } from './TourGuideCard';

const SELECT =
  'w-full py-2 px-3 rounded border border-outline-variant dark:border-dark-outline-variant bg-surface dark:bg-dark-surface-container-low text-on-surface dark:text-dark-on-surface font-body text-body-md focus:outline-none focus:border-secondary dark:focus:border-dark-secondary focus:ring-1 focus:ring-secondary dark:focus:ring-dark-secondary';

export function TourGuidesListingSection({
  filters, cities, languages, specializations, results,
  onChange, onOpenSheet, onClearAll, onContact, onViewProfile,
}) {
  const chips = [
    filters.specialization !== 'All' && filters.specialization,
    filters.city !== 'All' && filters.city,
    filters.language !== 'All' && filters.language,
  ].filter(Boolean);

  return (
    <section id="all-guides-section" aria-labelledby="guides-heading" className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-gutter-xl py-gutter-lg lg:py-section-sm">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">

        {/* Desktop filter sidebar */}
        <aside aria-label="Filter tour guides" className="hidden lg:flex lg:col-span-3 bg-surface-container-lowest dark:bg-dark-surface-container-lowest border border-outline-variant dark:border-dark-outline-variant rounded-lg p-gutter-lg flex-col gap-gutter-lg">
          <div className="flex items-center justify-between pb-gutter-sm border-b border-outline-variant dark:border-dark-outline-variant">
            <h2 className="font-headline text-headline-sm text-on-surface dark:text-dark-on-surface">Filter Guides</h2>
            <button type="button" onClick={onClearAll} className="font-label text-label-md text-secondary dark:text-dark-secondary hover:text-primary dark:hover:text-brand-sky cursor-pointer">Clear All</button>
          </div>

          <div className="flex flex-col gap-gutter-xs">
            <label htmlFor="guides-city" className="font-label text-label-md text-on-surface dark:text-dark-on-surface">City</label>
            <select id="guides-city" value={filters.city} onChange={(e) => onChange({ city: e.target.value })} className={SELECT}>
              <option value="All">All Cities</option>
              {cities.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>

          <div className="flex flex-col gap-gutter-xs">
            <label htmlFor="guides-language" className="font-label text-label-md text-on-surface dark:text-dark-on-surface">Language</label>
            <select id="guides-language" value={filters.language} onChange={(e) => onChange({ language: e.target.value })} className={SELECT}>
              <option value="All">All Languages</option>
              {languages.map((l) => <option key={l} value={l}>{l}</option>)}
            </select>
          </div>

          <div className="flex flex-col gap-gutter-xs">
            <label htmlFor="guides-spec" className="font-label text-label-md text-on-surface dark:text-dark-on-surface">Specialization</label>
            <select id="guides-spec" value={filters.specialization} onChange={(e) => onChange({ specialization: e.target.value })} className={SELECT}>
              <option value="All">All Specializations</option>
              {specializations.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
        </aside>

        <div className="lg:col-span-9 flex flex-col gap-gutter-md lg:gap-gutter-lg min-w-0">
          <div className="flex items-end justify-between gap-gutter-md">
            <div>
              <h2 id="guides-heading" className="font-headline text-headline-sm lg:text-headline-lg text-on-surface dark:text-dark-on-surface">Meet Our Tour Guides</h2>
              <p className="font-body text-body-sm lg:text-body-md text-on-surface-variant dark:text-dark-on-surface-variant">
                Find knowledgeable local guides ready to make your journey more meaningful.
              </p>
            </div>
            <div className="flex items-center gap-gutter-sm shrink-0">
              <button
                type="button"
                onClick={onOpenSheet}
                className="lg:hidden inline-flex items-center gap-1.5 px-3 py-2 rounded border border-outline-variant dark:border-dark-outline-variant bg-surface-container-lowest dark:bg-dark-surface-container-lowest text-on-surface dark:text-dark-on-surface font-label text-label-md cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md text-secondary dark:text-dark-secondary" aria-hidden="true">tune</span>
                <span>Filters</span>
              </button>
              <span className="font-label text-label-md text-on-surface-variant dark:text-dark-on-surface-variant tabular-nums whitespace-nowrap">
                Showing {results.length} guide{results.length === 1 ? '' : 's'}
              </span>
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
              {results.map((guide) => (
                <TourGuideCard key={guide.id} guide={guide} onContact={onContact} onViewProfile={onViewProfile} />
              ))}
            </div>
          ) : (
            <div className="bg-surface-container-lowest dark:bg-dark-surface-container-lowest border border-outline-variant dark:border-dark-outline-variant rounded-lg p-section-sm text-center flex flex-col items-center gap-gutter-md">
              <span className="material-symbols-outlined text-headline-lg text-secondary dark:text-dark-secondary" aria-hidden="true">person_search</span>
              <h3 className="font-headline text-headline-sm text-on-surface dark:text-dark-on-surface">No guides found</h3>
              <p className="font-body text-body-md text-on-surface-variant dark:text-dark-on-surface-variant max-w-md">
                No guides match your search. Try adjusting your filters.
              </p>
              <Button size="lg" onClick={onClearAll}>Reset Filters</Button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default TourGuidesListingSection;
