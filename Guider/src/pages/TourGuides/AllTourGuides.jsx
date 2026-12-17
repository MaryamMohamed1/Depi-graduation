import { useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Navbar } from '../../components/Navbar';
import Footer from '../../components/Footer';
import { TOUR_GUIDES } from '../../data/guiderData';
import { TourGuidesHeroSection } from './TourGuidesHeroSection';
import { TourGuidesSpecChips } from './TourGuidesSpecChips';
import { TourGuidesListingSection } from './TourGuidesListingSection';
import { TourGuidesFilterSheet } from './TourGuidesFilterSheet';
import { TourGuidesContactDialog } from './TourGuidesContactDialog';

const EMPTY_FILTERS = { search: '', city: 'All', language: 'All', specialization: 'All' };

const CITIES = [...new Set(TOUR_GUIDES.map((g) => g.city))];
const LANGUAGES = [...new Set(TOUR_GUIDES.flatMap((g) => g.languages))];
const SPECIALIZATIONS = [...new Set(TOUR_GUIDES.map((g) => g.specialization))];

export function AllTourGuides({ user, onNavigate, onNotify, theme, onThemeChange }) {
  const navigate = useNavigate();
  const sheetRef = useRef(null);
  const contactRef = useRef(null);
  const [filters, setFilters] = useState(EMPTY_FILTERS);
  const [contactGuide, setContactGuide] = useState(null);

  const updateFilters = (patch) => setFilters((f) => ({ ...f, ...patch }));
  const clearAll = () => setFilters(EMPTY_FILTERS);
  const viewProfile = (id) => navigate(`/tour-guides/${id}`);
  const scrollToGuides = () => {
    document.getElementById('all-guides-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const openContact = (guide) => {
    setContactGuide(guide);
    contactRef.current?.showModal();
  };
  const closeContact = () => contactRef.current?.close();

  const results = useMemo(() => {
    const q = filters.search.trim().toLowerCase();
    return TOUR_GUIDES.filter(
      (g) =>
        (!q ||
          g.name.toLowerCase().includes(q) ||
          g.city.toLowerCase().includes(q) ||
          g.specialization.toLowerCase().includes(q)) &&
        (filters.city === 'All' || g.city === filters.city) &&
        (filters.language === 'All' || g.languages.includes(filters.language)) &&
        (filters.specialization === 'All' || g.specialization === filters.specialization)
    );
  }, [filters]);

  return (
    <>
      <Navbar
        activePage="tour-guides"
        onNavigate={onNavigate}
        onOpenAuth={onNavigate}
        isLoggedIn={Boolean(user)}
        user={user}
        theme={theme}
        onThemeChange={onThemeChange}
      />

      <main className="flex-1">
        <TourGuidesHeroSection
          search={filters.search}
          onSearchChange={(v) => updateFilters({ search: v })}
          onSubmit={scrollToGuides}
        />
        <TourGuidesSpecChips
          specializations={SPECIALIZATIONS}
          selected={filters.specialization}
          onSelect={(s) => updateFilters({ specialization: s })}
        />
        <TourGuidesListingSection
          filters={filters}
          cities={CITIES}
          languages={LANGUAGES}
          specializations={SPECIALIZATIONS}
          results={results}
          onChange={updateFilters}
          onOpenSheet={() => sheetRef.current?.showModal()}
          onClearAll={clearAll}
          onContact={openContact}
          onViewProfile={viewProfile}
        />
      </main>

      <TourGuidesFilterSheet
        ref={sheetRef}
        filters={filters}
        cities={CITIES}
        languages={LANGUAGES}
        onChange={updateFilters}
        onClose={() => sheetRef.current?.close()}
      />
      <TourGuidesContactDialog ref={contactRef} guide={contactGuide} onClose={closeContact} />

      <Footer onNavigate={onNavigate} onExploreCategory={() => onNavigate('explore')} onNotify={onNotify} />
    </>
  );
}

export default AllTourGuides;
