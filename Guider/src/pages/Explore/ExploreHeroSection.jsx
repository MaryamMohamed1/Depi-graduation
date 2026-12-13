import { HERO_IMAGE } from '../../data/guiderData';
import { ImageWithFallback } from '../../components/ImageWithFallback';
import { Search } from '../../components/ui/Search';

export function ExploreHeroSection({ search, onSearchChange, onSubmit }) {
  return (
    <section className="relative bg-primary dark:bg-dark-surface py-9 text-on-primary overflow-hidden">
      <ImageWithFallback
        src={HERO_IMAGE}
        alt="Traditional wooden felucca sailboats gliding across the Nile River in Aswan at golden hour"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-scrim/55" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-gutter-xl py-section-lg flex flex-col items-center text-center gap-gutter-lg">
        <div className="max-w-2xl flex flex-col gap-gutter-sm">
          <h1 className="font-headline text-display-lg-mobile sm:text-display-lg text-on-primary text-balance">
            Discover Places Worth Exploring
          </h1>
          <p className="font-body text-body-lg text-on-primary/90 text-pretty">
            Explore Egypt&apos;s iconic destinations, hidden gems, and unforgettable places.
          </p>
        </div>

        <Search
          variant="hero"
          id="hero-search-form"
          inputId="hero-search-input"
          value={search}
          onChange={onSearchChange}
          onSubmit={onSubmit}
          ariaLabel="Search destinations, cities, or places"
          placeholder="Search destinations, cities, or places..."
          submitLabel="Search"
        />
      </div>
    </section>
  );
}
