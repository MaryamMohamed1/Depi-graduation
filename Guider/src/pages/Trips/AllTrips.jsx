import { useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Navbar } from '../../components/Navbar';
import Footer from '../../components/Footer';
import { TRIPS, TRIP_CATEGORIES } from '../../data/guiderData';
import { TripsHeroSection } from './TripsHeroSection';
import { TripsPopularSection } from './TripsPopularSection';
import { TripsCategorySection } from './TripsCategorySection';
import { TripsListingSection } from './TripsListingSection';
import { TripsFilterSheet } from './TripsFilterSheet';
import { TripsWhyGuiderSection } from './TripsWhyGuiderSection';

const EMPTY_FILTERS = {
  search: '',
  location: 'All',
  category: 'All',
  duration: 'All',
  price: 'All',
  sort: 'popular',
};

const LOCATIONS = [...new Set(TRIPS.map((t) => t.location))];

const SORTERS = {
  popular: (a, b) => b.popular - a.popular,
  'price-asc': (a, b) => a.priceUsd - b.priceUsd,
  'price-desc': (a, b) => b.priceUsd - a.priceUsd,
  recent: (a, b) => b.recent - a.recent,
};

function matchesDuration(days, key) {
  if (key === '1-2') return days <= 2;
  if (key === '3-4') return days >= 3 && days <= 4;
  if (key === '5+') return days >= 5;
  return true;
}

function matchesPrice(price, key) {
  if (key === 'under300') return price < 300;
  if (key === '300to600') return price >= 300 && price <= 600;
  if (key === 'over600') return price > 600;
  return true;
}

export function AllTrips({ user, onNavigate, onNotify, theme, onThemeChange }) {
  const navigate = useNavigate();
  const sheetRef = useRef(null);
  const [filters, setFilters] = useState(EMPTY_FILTERS);

  const updateFilters = (patch) => setFilters((f) => ({ ...f, ...patch }));
  const clearAll = () => setFilters(EMPTY_FILTERS);
  const openTrip = (id) => navigate(`/trips/${id}`);
  const scrollToTrips = () => {
    document.getElementById('all-trips-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const popularTrips = useMemo(
    () => [...TRIPS].sort((a, b) => b.popular - a.popular).slice(0, 3),
    []
  );

  const results = useMemo(() => {
    const q = filters.search.trim().toLowerCase();
    const list = TRIPS.filter(
      (t) =>
        (!q || t.title.toLowerCase().includes(q) || t.location.toLowerCase().includes(q)) &&
        (filters.location === 'All' || t.location === filters.location) &&
        (filters.category === 'All' || t.category === filters.category) &&
        matchesDuration(t.durationDays, filters.duration) &&
        matchesPrice(t.priceUsd, filters.price)
    );
    return list.sort(SORTERS[filters.sort]);
  }, [filters]);

  // Clicking the active category again clears it, as in the design.
  const selectCategory = (cat) => {
    updateFilters({ category: cat === 'All' || filters.category === cat ? 'All' : cat });
    window.requestAnimationFrame(() => {
      document.getElementById('all-trips-section')?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    });
  };

  return (
    <>
      <Navbar
        activePage="trips"
        onNavigate={onNavigate}
        onOpenAuth={onNavigate}
        isLoggedIn={Boolean(user)}
        user={user}
        theme={theme}
        onThemeChange={onThemeChange}
      />

      <main className="flex-1">
        <TripsHeroSection
          search={filters.search}
          onSearchChange={(v) => updateFilters({ search: v })}
          onSubmit={scrollToTrips}
        />
        <TripsPopularSection trips={popularTrips} onOpen={openTrip} />
        <TripsCategorySection categories={TRIP_CATEGORIES} selected={filters.category} onSelect={selectCategory} />
        <TripsListingSection
          filters={filters}
          locations={LOCATIONS}
          results={results}
          onChange={updateFilters}
          onOpenSheet={() => sheetRef.current?.showModal()}
          onClearAll={clearAll}
          onOpenTrip={openTrip}
        />
        <TripsWhyGuiderSection />
      </main>

      <TripsFilterSheet
        ref={sheetRef}
        filters={filters}
        locations={LOCATIONS}
        onChange={updateFilters}
        onClose={() => sheetRef.current?.close()}
      />

      <Footer onNavigate={onNavigate} onExploreCategory={() => onNavigate('explore')} onNotify={onNotify} />
    </>
  );
}

export default AllTrips;
