import { Navbar } from '../../components/Navbar';
import Footer from '../../components/Footer';
import { AboutHeroSection } from './AboutHeroSection';
import { AboutFeaturesSection } from './AboutFeaturesSection';
import { AboutContributeSection } from './AboutContributeSection';

export function AllAbout({ user, onNavigate, onNotify, theme, onThemeChange }) {
  return (
    <>
      <Navbar
        activePage="about"
        onNavigate={onNavigate}
        onOpenAuth={onNavigate}
        isLoggedIn={Boolean(user)}
        user={user}
        theme={theme}
        onThemeChange={onThemeChange}
      />

      <main className="flex-1 flex flex-col gap-gutter-lg">
        <AboutHeroSection />
        <AboutFeaturesSection />
        <AboutContributeSection onNavigate={onNavigate} />
      </main>

      <Footer onNavigate={onNavigate} onExploreCategory={() => onNavigate('explore')} onNotify={onNotify} />
    </>
  );
}

export default AllAbout;
