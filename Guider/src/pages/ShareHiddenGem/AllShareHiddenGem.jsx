import { Navbar } from '../../components/Navbar';
import Footer from '../../components/Footer';
import { ShareHiddenGemFormSection } from './ShareHiddenGemFormSection';

export function AllShareHiddenGem({
  user,
  onNavigate,
  onNotify,
  onSubmitGem,
  onCancel,
  onViewContributions,
  theme,
  onThemeChange,
}) {
  return (
    <>
      <Navbar
        activePage="share-hidden-gem"
        onNavigate={onNavigate}
        onOpenAuth={onNavigate}
        isLoggedIn={Boolean(user)}
        user={user}
        theme={theme}
        onThemeChange={onThemeChange}
      />

      <main className="flex-1 w-full">
        <ShareHiddenGemFormSection
          onSubmitGem={onSubmitGem}
          onCancel={onCancel}
          onViewContributions={onViewContributions}
        />
      </main>

      <Footer
        onNavigate={onNavigate}
        onExploreCategory={() => onNavigate('explore')}
        onNotify={onNotify}
      />
    </>
  );
}

export default AllShareHiddenGem;
