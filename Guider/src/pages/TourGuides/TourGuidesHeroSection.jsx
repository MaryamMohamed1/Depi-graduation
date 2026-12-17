import { ImageWithFallback } from '../../components/ImageWithFallback';

const HERO_IMAGE =
  'https://lh3.googleusercontent.com/aida/ALJJyrDzVx51IYMcf0WVFq0xe0kBHUBwHEXm6AU5NTV3Wh_viD81PvsV5ouCdxZ1JpXSPntyP93k8vYFkpQb5AQ9XowqTOE-1dVYvF58DV5I_DokyZnF2e0voEJhuYnHxT3L7Rff3OxXg_FmvCmy9OJ1kJbs34WGZtPCLvQFv5UTJnqNsIBP0EGw6aGivLBlte7xTw4zgrmJrCKEzfSo90BFrEwCVbACHXbqMNGVF7GIqNrkrClThBNzD2vGD4kp';

export function TourGuidesHeroSection({ search, onSearchChange, onSubmit }) {
  return (
    <section className="relative bg-primary dark:bg-dark-surface text-on-primary overflow-hidden">
      <ImageWithFallback
        src={HERO_IMAGE}
        alt="Local Egyptian tour guide sharing temple history with travelers"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-scrim/55" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-gutter-xl py-section-sm lg:py-section-lg flex flex-col items-center text-center gap-gutter-lg">
        <div className="max-w-2xl flex flex-col gap-gutter-sm">
          <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-on-primary text-balance">
            Find Your Perfect Local Tour Guide
          </h1>
          <p className="font-body text-body-md lg:text-body-lg text-on-primary/90 text-pretty">
            Discover experienced local guides who help you explore destinations, uncover hidden stories, and enjoy unforgettable experiences.
          </p>
        </div>

        <form
          role="search"
          onSubmit={(e) => {
            e.preventDefault();
            onSubmit?.();
          }}
          className="w-full max-w-2xl flex items-center gap-gutter-xs lg:gap-gutter-sm bg-surface-container-lowest dark:bg-dark-surface-container-lowest border border-outline-variant dark:border-dark-outline-variant rounded-md p-1.5 lg:p-gutter-xs shadow-lg focus-within:ring-2 focus-within:ring-accent dark:focus-within:ring-dark-accent"
        >
          <span className="material-symbols-outlined text-on-surface-variant dark:text-dark-on-surface-variant pl-2 lg:pl-gutter-md text-headline-sm" aria-hidden="true">
            search
          </span>
          <input
            id="guides-search"
            type="search"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            aria-label="Search guides by name, city, or specialization"
            placeholder="Search guides, cities..."
            className="flex-1 min-w-0 bg-transparent border-0 text-on-surface dark:text-dark-on-surface placeholder:text-on-surface-variant dark:placeholder:text-dark-on-surface-variant font-body text-body-md lg:text-body-lg focus:outline-none py-2 lg:py-2.5 px-1 lg:px-gutter-sm"
          />
          {search && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear search"
              className="shrink-0 p-2 rounded-full text-on-surface-variant dark:text-dark-on-surface-variant hover:bg-surface-container-low dark:hover:bg-dark-surface-container-low cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">close</span>
            </button>
          )}
          <button
            type="submit"
            className="shrink-0 px-gutter-md lg:px-gutter-lg py-2 lg:py-2.5 rounded bg-primary dark:bg-brand-sky text-on-primary dark:text-dark-on-primary font-label text-label-md lg:text-label-lg hover:bg-on-primary-container dark:hover:bg-brand-azure transition-colors"
          >
            Search
          </button>
        </form>
      </div>
    </section>
  );
}

export default TourGuidesHeroSection;
