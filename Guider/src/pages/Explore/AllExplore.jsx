import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { DESTINATIONS } from '../../data/guiderData';
import { ExploreCategoriesSection } from './ExploreCategoriesSection';
import { ExploreHeroSection } from './ExploreHeroSection';
import { ExploreListingSection } from './ExploreListingSection';
import { HiddenGemsSpotlightSection } from './HiddenGemsSpotlightSection';
import { WhyGuiderSection } from './WhyGuiderSection';
import { Navbar } from '../../components/Navbar';
import Footer from '../../components/Footer';

const ITEMS_PER_PAGE = 9;

export function AllExplore({
  user,
  wishlist,
  onToggleWishlist,
  onSelectDestination,
  onNavigate,
  onNotify,
  theme,
  onThemeChange,
  initialCategory = 'All',
  initialSearch = '',
}) {
  const [searchParams, setSearchParams] = useSearchParams();
  const urlCategory = searchParams.get('category') || initialCategory;
  const urlSearch = searchParams.get('q') ?? initialSearch;

  const [search, setSearch] = useState(urlSearch);
  const [city, setCity] = useState('All');
  const [category, setCategory] = useState(urlCategory);
  const [sort, setSort] = useState('popular');
  const [page, setPage] = useState(1);
  const isFirstLocationEffect = useRef(true);

  // follow the URL if it changes while Explore is already open
  useEffect(() => {
    setCategory(urlCategory);
    setSearch(urlSearch);
    setPage(1);
  }, [urlCategory, urlSearch]);

  useLayoutEffect(() => {
    if (isFirstLocationEffect.current) {
      isFirstLocationEffect.current = false;
      if (urlCategory === 'All' && !urlSearch) {
        window.scrollTo({ top: 0, behavior: 'auto' });
      } else {
        const frame = window.requestAnimationFrame(() => {
          document.getElementById('explore-listing')?.scrollIntoView({
            behavior: 'auto',
            block: 'start',
          });
        });
        return () => window.cancelAnimationFrame(frame);
      }
      return;
    }

    if (urlCategory === 'All' && !urlSearch) return;
    const frame = window.requestAnimationFrame(() => {
      const el = document.getElementById('explore-listing');
      if (el) {
        el.scrollIntoView({ behavior: 'auto', block: 'start' });
      }
    });
    return () => window.cancelAnimationFrame(frame);
  }, [urlCategory, urlSearch]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = DESTINATIONS.filter((d) => {
      const matchSearch =
        !q ||
        d.name.toLowerCase().includes(q) ||
        d.city.toLowerCase().includes(q) ||
        d.desc.toLowerCase().includes(q);
      const matchCity = city === 'All' || d.city === city;
      const matchCat = category === 'All' || d.category === category;
      return matchSearch && matchCity && matchCat;
    });

    if (sort === 'popular') list.sort((a, b) => b.popular - a.popular);
    if (sort === 'rating') list.sort((a, b) => b.rating - a.rating);
    if (sort === 'recent') list.sort((a, b) => b.recent - a.recent);

    return list;
  }, [search, city, category, sort]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
  const safePage = Math.min(page, totalPages);
  const paginatedDestinations = filtered.slice(
    (safePage - 1) * ITEMS_PER_PAGE,
    safePage * ITEMS_PER_PAGE
  );

  const activeChips = useMemo(() => {
    const chips = [];
    if (search) chips.push({ key: 'search', label: `Search: "${search}"` });
    if (city !== 'All') chips.push({ key: 'city', label: `City: ${city}` });
    if (category !== 'All') chips.push({ key: 'category', label: `Category: ${category}` });
    return chips;
  }, [search, city, category]);

  const scrollToListing = () => {
    const el = document.getElementById('explore-listing');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const preserveScrollPosition = (update) => {
    const scrollY = window.scrollY;
    update();
    window.requestAnimationFrame(() => {
      window.scrollTo({ top: scrollY, behavior: 'auto' });
      window.requestAnimationFrame(() => {
        window.scrollTo({ top: scrollY, behavior: 'auto' });
        window.setTimeout(() => {
          window.scrollTo({ top: scrollY, behavior: 'auto' });
        }, 50);
      });
    });
  };

  const handleCategoryChange = (nextCategory) => {
    const update = () => {
      setCategory(nextCategory);
      setPage(1);
      const nextParams = new URLSearchParams(searchParams);
      if (nextCategory === 'All') nextParams.delete('category');
      else nextParams.set('category', nextCategory);
      setSearchParams(nextParams, { replace: true });
      if (nextCategory !== 'All') {
        window.requestAnimationFrame(scrollToListing);
      }
    };

    if (nextCategory === 'All') preserveScrollPosition(update);
    else update();
  };

  const handleClearAll = () => {
    preserveScrollPosition(() => {
      setSearch('');
      setCity('All');
      setCategory('All');
      setPage(1);
      setSearchParams({}, { replace: true });
    });
  };

  const handleSearchChange = (value) => {
    const update = () => {
      setSearch(value);
      setPage(1);
      const nextParams = new URLSearchParams(searchParams);
      if (value.trim()) nextParams.set('q', value);
      else nextParams.delete('q');
      setSearchParams(nextParams, { replace: true });
    };

    if (!value.trim() && search) preserveScrollPosition(update);
    else update();
  };

  const handleClearChip = (key) => {
    if (key === 'search') handleSearchChange('');
    if (key === 'city') preserveScrollPosition(() => setCity('All'));
    if (key === 'category') {
      preserveScrollPosition(() => {
        setCategory('All');
        setSearchParams((current) => {
          const nextParams = new URLSearchParams(current);
          nextParams.delete('category');
          return nextParams;
        }, { replace: true });
        setPage(1);
      });
    }
    setPage(1);
  };

  const goToPage = (targetPage) => {
    const clamped = Math.max(1, Math.min(totalPages, targetPage));
    setPage(clamped);
    scrollToListing();
  };

  return (
    <>
      <Navbar
        activePage="explore"
        onNavigate={onNavigate}
        onOpenAuth={onNavigate}
        isLoggedIn={Boolean(user)}
        user={user}
        theme={theme}
        onThemeChange={onThemeChange}
      />

      <ExploreHeroSection
        search={search}
        onSearchChange={handleSearchChange}
        onSubmit={(e) => {
          e.preventDefault();
          scrollToListing();
        }}
      />

      <ExploreCategoriesSection
        category={category}
        onCategoryChange={handleCategoryChange}
      />

      <ExploreListingSection
        search={search}
        city={city}
        category={category}
        sort={sort}
        safePage={safePage}
        totalPages={totalPages}
        filteredCount={filtered.length}
        paginatedDestinations={paginatedDestinations}
        activeChips={activeChips}
        wishlist={wishlist}
        onSearchChange={(val) => {
          handleSearchChange(val);
        }}
        onCityChange={(val) => {
          setCity(val);
          setPage(1);
        }}
        onCategoryChange={handleCategoryChange}
        onSortChange={(val) => {
          setSort(val);
          setPage(1);
        }}
        onClearChip={handleClearChip}
        onClearAll={handleClearAll}
        onPageChange={goToPage}
        onToggleWishlist={onToggleWishlist}
        onSelectDestination={onSelectDestination}
      />

      <HiddenGemsSpotlightSection
        onExploreHiddenGems={() => {
          handleCategoryChange('Hidden Gems');
          scrollToListing();
        }}
        onSelectDestination={onSelectDestination}
      />

      <WhyGuiderSection
        onScrollToListing={scrollToListing}
        onNavigate={onNavigate}
      />

      <Footer
        onNavigate={onNavigate}
        onExploreCategory={(nextCategory) => {
          handleCategoryChange(nextCategory);
          scrollToListing();
        }}
        onNotify={onNotify}
      />
    </>
  );
}

export default AllExplore;
