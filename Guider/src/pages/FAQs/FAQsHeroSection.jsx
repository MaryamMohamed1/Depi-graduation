export function FAQsHeroSection({ search, onSearchChange, onClear }) {
  return (
    <section className="bg-primary dark:bg-dark-surface-container-lowest text-on-primary dark:text-dark-on-surface">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-section-sm lg:py-section-lg flex flex-col items-center text-center gap-gutter-lg">
        <div className="flex flex-col gap-gutter-sm">
          <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-on-primary dark:text-dark-on-surface text-balance">
            Frequently Asked Questions
          </h1>
          <p className="font-body text-body-md lg:text-body-lg text-on-primary/90 dark:text-dark-on-surface-variant text-pretty">
            Find answers to common questions about Guider, trip planning, bookings, and more.
          </p>
        </div>

        <form
          role="search"
          onSubmit={(e) => {
            e.preventDefault();
            document.getElementById('faq-results')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }}
          className="w-full max-w-xl flex items-center gap-gutter-xs bg-surface-container-lowest dark:bg-dark-surface-container-lowest border border-outline-variant dark:border-dark-outline-variant rounded-md p-1.5 lg:p-gutter-xs shadow-lg focus-within:ring-2 focus-within:ring-accent dark:focus-within:ring-dark-accent"
        >
          <span className="material-symbols-outlined text-on-surface-variant dark:text-dark-on-surface-variant pl-2 lg:pl-gutter-md text-headline-sm" aria-hidden="true">
            search
          </span>
          <input
            id="faq-search"
            type="search"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            aria-label="Search FAQs"
            placeholder="Search for a question..."
            className="flex-1 min-w-0 bg-transparent border-0 text-on-surface dark:text-dark-on-surface placeholder:text-on-surface-variant dark:placeholder:text-dark-on-surface-variant font-body text-body-md lg:text-body-lg focus:outline-none py-2 lg:py-2.5 px-1 lg:px-gutter-sm"
          />
          {search && (
            <button
              type="button"
              onClick={onClear}
              aria-label="Clear search"
              className="shrink-0 p-2 rounded-full text-on-surface-variant dark:text-dark-on-surface-variant hover:bg-surface-container-low dark:hover:bg-dark-surface-container-low cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">close</span>
            </button>
          )}
          <button type="submit" className="shrink-0 px-gutter-md lg:px-gutter-lg py-2 rounded bg-primary dark:bg-brand-sky text-on-primary dark:text-dark-on-primary font-label text-label-md lg:text-label-lg">
            Search
          </button>
        </form>
      </div>
    </section>
  );
}

export default FAQsHeroSection;
