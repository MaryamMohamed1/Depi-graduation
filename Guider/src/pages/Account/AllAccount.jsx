import { useEffect, useState } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { Navbar } from '../../components/Navbar';
import { DESTINATIONS, INITIAL_BOOKING_REQUESTS } from '../../data/guiderData';
import { listSavedTrips, removeSavedTrip } from '../../lib/savedTrips';
import { AccountSidebar } from './AccountSidebar';
import { AccountOverviewSection } from './AccountOverviewSection';
import { AccountTripsSection } from './AccountTripsSection';
import { AccountSavedAITripsSection } from './AccountSavedAITripsSection';
import { AccountWishlistSection } from './AccountWishlistSection';
import { AccountRequestsSection } from './AccountRequestsSection';
import { AccountContributionsSection } from './AccountContributionsSection';
import { AccountProfileSection } from './AccountProfileSection';
import { AccountSettingsSection } from './AccountSettingsSection';

// Saved guides are not stored in app state yet, so the list starts empty.
const SAVED_GUIDES = [];

export function AllAccount({ user, onNavigate, theme, onThemeChange, wishlist, contributions = [], requests = INITIAL_BOOKING_REQUESTS, onToggleWishlist, onProfileSave, onLogout, onNotify }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [section, setSection] = useState(() =>
    ['contributions', 'ai-trips'].includes(location.state?.section)
      ? location.state.section
      : 'overview'
  );
  const [toast, setToast] = useState('');
  // Saved AI trips live in the browser: the planner writes them there, so the
  // account reads them when it opens and keeps the list in state afterwards.
  const [aiTrips, setAiTrips] = useState(() => listSavedTrips());
  const [profile, setProfile] = useState(() => ({
    name: user?.name ?? '',
    email: user?.email ?? '',
    phone: user?.phone ?? '',
    city: user?.city ?? '',
  }));

  useEffect(() => {
    if (!toast) return undefined;
    const t = setTimeout(() => setToast(''), 2600);
    return () => clearTimeout(t);
  }, [toast]);

  // All hooks are above this point. Guests go to login and come back here.
  if (!user) {
    return <Navigate to="/login" replace state={{ from: location.pathname, label: 'My account' }} />;
  }

  const notify = (msg) => setToast(msg);
  const navbar = (
    <Navbar activePage="account" onNavigate={onNavigate} onOpenAuth={onNavigate} isLoggedIn user={user} theme={theme} onThemeChange={onThemeChange} />
  );

  const savedDestinations = DESTINATIONS.filter((d) => wishlist.has(d.id));
  const upcomingTrips = requests.filter((b) => b.type === 'trip' && b.status === 'Accepted');
  const pending = requests.filter((b) => b.status === 'Pending');
  const firstName = user.name.split(' ')[0];

  const counts = {
    trips: aiTrips.length + upcomingTrips.length,
    wishlist: savedDestinations.length + SAVED_GUIDES.length,
    pending: pending.length,
    contributions: contributions.length,
  };

  const saveProfile = (form) => {
    const updatedProfile = {
      ...form,
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      city: form.city.trim(),
    };

    if (!updatedProfile.name || !updatedProfile.email) {
      notify('Please complete your name and email address.');
      return;
    }

    if (!onProfileSave(updatedProfile)) {
      notify('Your profile could not be saved. Check your browser storage and try again.');
      return;
    }

    setProfile(updatedProfile);
    notify('Profile changes saved on this device.');
  };

  return (
    <>
      {navbar}

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-gutter-xl py-gutter-lg lg:py-gutter-xl flex flex-col lg:flex-row gap-gutter-lg lg:gap-gutter-xl">
        <AccountSidebar
          user={user}
          active={section}
          onSelect={setSection}
          onLogout={onLogout}
        />

        <div className="flex-1 min-w-0">
          {section === 'overview' && (
            <AccountOverviewSection
              firstName={firstName}
              counts={counts}
              recent={requests.slice(0, 2)}
              onJump={setSection}
              onViewRequest={() => setSection('requests')}
            />
          )}
          {section === 'trips' && (
            <AccountTripsSection
              upcomingTrips={upcomingTrips}
              // Catalogue trips have their own page; AI plan bookings do not, so show the request.
              onViewTrip={(booking) => booking.targetId ? navigate(`/trips/${booking.targetId}`) : setSection('requests')}
            />
          )}
          {section === 'ai-trips' && (
            <AccountSavedAITripsSection
              trips={aiTrips}
              onRemove={(trip) => {
                setAiTrips(removeSavedTrip(trip.id));
                notify(`“${trip.title}” removed from your saved trips.`);
              }}
              onPlanNew={() => onNavigate('ai-planner')}
            />
          )}
          {section === 'wishlist' && (
            <AccountWishlistSection
              destinations={savedDestinations}
              guides={SAVED_GUIDES}
              onViewDestination={() => onNavigate('explore')}
              onRemoveDestination={(d) => {
                onToggleWishlist(d);
                notify('Removed from Wishlist');
              }}
              onViewGuide={() => notify('Saved guide profiles are coming soon')}
              onBrowseGuides={() => onNavigate('tour-guides')}
            />
          )}
          {section === 'requests' && (
            <AccountRequestsSection
              requests={requests}
              onViewDetails={() => notify('Booking request details are coming soon')}
            />
          )}
          {section === 'contributions' && (
            <AccountContributionsSection
              contributions={contributions}
              onShareGem={() => onNavigate('share-hidden-gem')}
              onViewPlace={() => notify('Place page is coming soon')}
            />
          )}
          {section === 'profile' && (
            <AccountProfileSection initial={profile} onSave={saveProfile} />
          )}
          {section === 'settings' && (
            <AccountSettingsSection
              onChangePassword={() =>
                navigate('/forgot-password', {
                  state: {
                    initialEmail: user.email,
                    from: '/account',
                    section: 'settings',
                  },
                })
              }
            />
          )}
        </div>
      </main>

      {toast && (
        <div role="status" aria-live="polite" className="fixed bottom-4 right-4 z-50 rounded-md border border-outline-variant dark:border-dark-outline-variant bg-surface-container-lowest dark:bg-dark-surface-container-lowest text-on-surface dark:text-dark-on-surface shadow-lg px-4 py-3 font-body text-body-md">
          {toast}
        </div>
      )}
    </>
  );
}

export default AllAccount;
