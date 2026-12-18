import { useRef } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Navbar } from '../../components/Navbar';
import Footer from '../../components/Footer';
import { TOUR_GUIDES } from '../../data/guiderData';
import { TourGuideProfileHeader } from './TourGuideProfileHeader';
import { TourGuideOverviewSection } from './TourGuideOverviewSection';
import { TourGuideContactSection } from './TourGuideContactSection';
import { TourGuideBookingSidebar } from './TourGuideBookingSidebar';
import { TourGuideMobileBookCta } from './TourGuideMobileBookCta';
import { TourGuideSignInDialog } from './TourGuideSignInDialog';
import { TourGuideNotFoundSection } from './TourGuideNotFoundSection';

export function AllTourGuideProfile({ user, onNavigate, onNotify, theme, onThemeChange }) {
  const { guideId } = useParams();
  const guide = TOUR_GUIDES.find((g) => g.id === guideId) ?? null;
  const navigate = useNavigate();
  const gateRef = useRef(null);

  const navbar = (
    <Navbar
      activePage="guide-profile"
      onNavigate={onNavigate}
      onOpenAuth={onNavigate}
      isLoggedIn={Boolean(user)}
      user={user}
      theme={theme}
      onThemeChange={onThemeChange}
    />
  );
  const footer = (
    <Footer onNavigate={onNavigate} onExploreCategory={() => onNavigate('explore')} onNotify={onNotify} />
  );

  if (!guide) {
    return (
      <>
        {navbar}
        <TourGuideNotFoundSection onGoBack={() => navigate('/tour-guides')} />
        {footer}
      </>
    );
  }

  const bookingPath = `/tour-guides/${guide.id}/book`;

  const handleBook = () => {
    if (!user) {
      gateRef.current?.showModal();
      return;
    }
    navigate(bookingPath);
  };

  const handleSignIn = () => {
    gateRef.current?.close();
    navigate('/login', { state: { from: bookingPath, label: `Booking with ${guide.name}` } });
  };

  const scrollToContact = () =>
    document.getElementById('contact-guide-section')?.scrollIntoView({
      behavior: 'smooth',
      block: 'center',
      inline: 'nearest',
    });

  return (
    <>
      {navbar}

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-gutter-xl py-gutter-lg lg:py-gutter-xl pb-32 lg:pb-gutter-xl flex flex-col gap-gutter-lg lg:gap-gutter-xl">
        {/* Breadcrumb on desktop, back link on mobile */}
        <nav aria-label="Breadcrumb" className="hidden lg:flex items-center gap-gutter-xs font-label text-label-md text-on-surface-variant dark:text-dark-on-surface-variant">
          <button type="button" onClick={() => navigate('/tour-guides')} className="hover:text-primary dark:hover:text-brand-sky cursor-pointer">Tour Guides</button>
          <span className="material-symbols-outlined text-body-md" aria-hidden="true">chevron_right</span>
          <span>{guide.city}</span>
          <span className="material-symbols-outlined text-body-md" aria-hidden="true">chevron_right</span>
          <span className="text-on-surface dark:text-dark-on-surface">{guide.name}</span>
        </nav>
        <button
          type="button"
          onClick={() => navigate('/tour-guides')}
          className="lg:hidden inline-flex items-center gap-1 self-start font-label text-label-md text-primary dark:text-brand-sky cursor-pointer"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">arrow_back</span>
          <span>Tour Guides</span>
        </button>

        <TourGuideProfileHeader guide={guide} onContactClick={scrollToContact} onBookClick={handleBook} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-start">
          <div className="lg:col-span-8 flex flex-col gap-gutter-lg lg:gap-gutter-xl min-w-0">
            <TourGuideOverviewSection guide={guide} />
            <TourGuideContactSection guide={guide} />
          </div>
          <TourGuideBookingSidebar onBook={handleBook} />
        </div>
      </main>

      <TourGuideMobileBookCta
        guide={guide}
        onContact={scrollToContact}
        onBook={handleBook}
      />
      <TourGuideSignInDialog
        ref={gateRef}
        guideName={guide.name}
        onClose={() => gateRef.current?.close()}
        onSignIn={handleSignIn}
      />

      {footer}
    </>
  );
}

export default AllTourGuideProfile;
