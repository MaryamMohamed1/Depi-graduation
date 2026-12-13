import { useState } from 'react';
import { HERO_IMAGE } from '../../data/guiderData';
import { ImageWithFallback } from '../../components/ImageWithFallback';
import { Button } from '../../components/ui/Button';
import { Search } from '../../components/ui/Search';

export function HeroSection({ onNavigate, onExploreSearch }) {
  const [heroSearch, setHeroSearch] = useState('');

  const handleHeroSubmit = (e) => {
    e.preventDefault();
    if (onExploreSearch) {
      onExploreSearch(heroSearch.trim());
    } else {
      onNavigate('explore');
    }
  };

  return (
    <section className="relative bg-primary dark:bg-dark-surface text-on-primary overflow-hidden">
      <ImageWithFallback
        src={HERO_IMAGE}
        alt="Sunlight glowing across traditional felucca sailboats on the Nile River in Aswan"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-scrim/55" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-gutter-xl py-section-lg flex flex-col items-center text-center gap-gutter-lg">
        <div className="max-w-3xl flex flex-col gap-gutter-sm">
          <span className="inline-flex items-center gap-1.5 self-center px-3 py-1 rounded-full bg-surface-container-lowest/20 backdrop-blur-sm text-on-primary font-label text-label-md">
            <span className="material-symbols-outlined text-body-md" aria-hidden="true">
              explore
            </span>
            <span>Curated Egypt Travel Companion</span>
          </span>
          <h1 className="font-headline text-display-lg-mobile sm:text-display-lg text-on-primary text-balance">
            Explore Egypt Like Never Before
          </h1>
          <p className="font-body text-body-lg text-on-primary/90 text-pretty max-w-2xl mx-auto">
            Discover iconic monuments, hidden local sanctuaries, trusted Egyptologists, and AI-crafted routes tailored to your pace.
          </p>
        </div>

        <Search
          variant="hero"
          id="home-hero-search-form"
          inputId="home-hero-search-input"
          value={heroSearch}
          onChange={setHeroSearch}
          onSubmit={handleHeroSubmit}
          ariaLabel="Search destinations, cities, or temples in Egypt"
          placeholder="Search destinations, cities, or experiences..."
          submitLabel="Explore"
        />

        <div className="flex flex-wrap items-center justify-center gap-gutter-sm">
          <Button variant="accent" size="md" onClick={() => onNavigate('ai-planner')}>
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              auto_awesome
            </span>
            <span>Plan Trip with AI</span>
          </Button>
          <Button
            variant="outline"
            size="md"
            className="bg-surface-container-lowest/95 dark:bg-dark-surface-container/95 border-transparent"
            onClick={() => onNavigate('tour-guides')}
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              person_pin_circle
            </span>
            <span>Meet Local Guides</span>
          </Button>
        </div>
      </div>
    </section>
  );
}
