import { CategoriesSection } from './CategoriesSection';
import { CuratedTripsAISection } from './CuratedTripsAISection';
import { FeaturedDestinationsSection } from './FeaturedDestinationsSection';
import { HeroSection } from './HeroSection';
import { HiddenGemsCalloutSection } from './HiddenGemsCalloutSection';
import {Navbar} from '../../components/Navbar';
import Footer from '../../components/Footer';
export function AllHome({
  user,
  wishlist,
  currency = 'USD',
  onNavigate,
  onExploreCategory,
  onExploreSearch,
  onSelectDestination,
  onToggleWishlist,
  onSelectTrip,
  onNotify,
  theme,
  onThemeChange,
}) {
  return (
    <>
    
      <Navbar
        activePage="home"
        onNavigate={onNavigate}
        onOpenAuth={onNavigate}
        isLoggedIn={Boolean(user)}
        user={user}
        theme={theme}
        onThemeChange={onThemeChange}
      />
      <HeroSection onNavigate={onNavigate} onExploreSearch={onExploreSearch} />
      <CategoriesSection onExploreCategory={onExploreCategory} />
      <FeaturedDestinationsSection
        wishlist={wishlist}
        onExploreCategory={onExploreCategory}
        onSelectDestination={onSelectDestination}
        onToggleWishlist={onToggleWishlist}
      />
      <CuratedTripsAISection
        currency={currency}
        onNavigate={onNavigate}
        onSelectTrip={onSelectTrip}
      />
      <HiddenGemsCalloutSection onNavigate={onNavigate} />
      <Footer
        onNavigate={onNavigate}
        onExploreCategory={onExploreCategory}
        onNotify={onNotify}
      />
    </>
  );
}

export default AllHome;
