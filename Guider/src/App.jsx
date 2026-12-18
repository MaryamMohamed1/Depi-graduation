import { Routes, Route, Navigate, useNavigate, useLocation } from 'react-router-dom'
import { useEffect, useRef, useState } from 'react'
import Home from './pages/Home/AllHome.jsx'
import Login from './pages/auth/Login.jsx'
import Signup from './pages/auth/Signup.jsx'
import ForgotPassword from './pages/auth/ForgotPassword.jsx'
import Explore from "./pages/Explore/AllExplore.jsx";
import CreatePassword from './pages/auth/CreatePassword.jsx'
import VerifyEmail from './pages/auth/VerifyEmail.jsx'
import Contact from './pages/Contact/Contact.jsx'
import Error404 from './pages/Error/Error404.jsx'
import TripDetails from './pages/TripDetails/AllTripDetails.jsx'
import TripBooking from './pages/TripBooking/AllTripBooking.jsx'
import AllTrips from './pages/Trips/AllTrips.jsx'
import AllTourGuides from './pages/TourGuides/AllTourGuides.jsx'
import AllTourGuideProfile from './pages/TourGuideProfile/AllTourGuideProfile.jsx'
import AllTourGuideBooking from './pages/TourGuideBooking/AllTourGuideBooking.jsx'
import AllFAQs from './pages/FAQs/AllFAQs.jsx'
import AllAbout from './pages/About/AllAbout.jsx'
import AllAccount from './pages/Account/AllAccount.jsx'
import AllDestinationDetails from './pages/DestinationDetails/AllDestinationDetails.jsx'
import AllShareHiddenGem from './pages/ShareHiddenGem/AllShareHiddenGem.jsx'
import AllPlanner from './pages/Planner/AllPlanner.jsx'
import AllItinerary from './pages/Planner/AllItinerary.jsx'
import AllPlanBooking from './pages/Planner/AllPlanBooking.jsx'
import { INITIAL_CONTRIBUTIONS, INITIAL_BOOKING_REQUESTS } from './data/guiderData.js'
import { WishlistSignInDialog } from './components/WishlistSignInDialog.jsx'
import PlannerAssistant from './pages/Planner/PlannerAssistant.jsx'
import { api } from './lib/api.js'
import { friendlyUserError } from './lib/friendlyMessages'

const CONTRIBUTIONS_STORAGE_KEY = 'guider-contributions';
const PROFILE_STORAGE_KEY = 'guider-profile';
const INITIAL_CONTRIBUTION_IDS = new Set(INITIAL_CONTRIBUTIONS.map(({ id }) => id));
const REQUESTS_STORAGE_KEY = 'guider-booking-requests';
const AI_FEATURE_LOGIN_MESSAGE = 'Please log in to use the AI Planner and Guider Assistant.';
const AUTH_PATHS = new Set(['/login', '/signup', '/forgot-password', '/create-password', '/verify-email']);

// Booking requests made in this browser, on top of the sample ones.
function loadRequests() {
  try {
    const stored = localStorage.getItem(REQUESTS_STORAGE_KEY);
    if (!stored) return INITIAL_BOOKING_REQUESTS;
    const saved = JSON.parse(stored);
    if (!Array.isArray(saved)) throw new Error('Saved requests must be an array.');
    const sampleIds = new Set(INITIAL_BOOKING_REQUESTS.map(({ id }) => id));
    return [
      ...saved.filter((request) => request && typeof request.id === 'string' && !sampleIds.has(request.id)),
      ...INITIAL_BOOKING_REQUESTS,
    ];
  } catch (error) {
    console.error('Unable to load the saved booking requests from local storage.', error);
    return INITIAL_BOOKING_REQUESTS;
  }
}

function loadSavedProfile(email) {
  try {
    const stored = localStorage.getItem(PROFILE_STORAGE_KEY);
    if (!stored) return null;

    const profile = JSON.parse(stored);
    if (
      !profile ||
      typeof profile.name !== 'string' ||
      typeof profile.email !== 'string' ||
      typeof profile.phone !== 'string' ||
      typeof profile.city !== 'string'
    ) {
      throw new Error('Saved profile has an invalid format.');
    }

    return profile.email.toLowerCase() === email.toLowerCase() ? profile : null;
  } catch (error) {
    console.error('Unable to load the saved profile from local storage.', error);
    return null;
  }
}

function loadContributions() {
  try {
    const stored = localStorage.getItem(CONTRIBUTIONS_STORAGE_KEY);
    if (!stored) return INITIAL_CONTRIBUTIONS;

    const savedContributions = JSON.parse(stored);
    if (!Array.isArray(savedContributions)) {
      throw new Error('Saved contributions must be an array.');
    }

    return [
      ...INITIAL_CONTRIBUTIONS,
      ...savedContributions.filter(
        (contribution) =>
          contribution &&
          typeof contribution.id === 'string' &&
          !INITIAL_CONTRIBUTION_IDS.has(contribution.id)
      ),
    ];
  } catch (error) {
    console.error('Unable to load saved contributions from local storage.', error);
    return INITIAL_CONTRIBUTIONS;
  }
}

// Only accept in-app paths as a post-login destination.
function safeReturnPath(from) {
  return typeof from === 'string' && from.startsWith('/') && !from.startsWith('//')
    ? from
    : '/home';
}

// Route table for the app's primary navigation actions.
// The app opens on the login page, as agreed for the team project.
export default function App() {
  const navigate = useNavigate();
  const location = useLocation();
  const wishlistGateRef = useRef(null);
  const [user, setUser] = useState(null);
  const [wishlist, setWishlist] = useState(() => new Set());
  const [pendingWishlistDestination, setPendingWishlistDestination] = useState(null);
  const [pendingAuthPrompt, setPendingAuthPrompt] = useState(null);
  const [contributions, setContributions] = useState(loadContributions);
  const [requests, setRequests] = useState(loadRequests);
  const [notification, setNotification] = useState('');
  const [theme, setTheme] = useState(() => {
    try {
      const savedTheme = localStorage.getItem('guider-theme');
      return ['light', 'dark', 'system'].includes(savedTheme) ? savedTheme : 'system';
    } catch {
      return 'system';
    }
  });

  useEffect(() => {
    let active = true;
    api.refreshToken().then((result) => {
      if (!active || result.error || !result.user) return;
      setUser({
        id: result.user.id,
        name: result.user.username,
        email: result.user.email,
        role: result.user.role,
      });
    });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    if (location.pathname === '/explore') {
      return;
    }
    window.scrollTo(0, 0);
  }, [location.key, location.pathname, location.state]);

  useEffect(() => {
    const prompt = location.state?.authPrompt;
    if (!prompt) return;

    setPendingWishlistDestination(null);
    setPendingAuthPrompt(prompt);
    if (wishlistGateRef.current && !wishlistGateRef.current.open) {
      wishlistGateRef.current.showModal();
    }
    navigate(location.pathname, { replace: true, state: null });
  }, [location.key, location.pathname, location.state, navigate]);

  useEffect(() => {
    const colorScheme = window.matchMedia('(prefers-color-scheme: dark)');
    const applyTheme = () => {
      const isDark = theme === 'dark' || (theme === 'system' && colorScheme.matches);
      document.documentElement.classList.toggle('dark', isDark);
    };

    applyTheme();
    if (theme !== 'system') return;

    colorScheme.addEventListener('change', applyTheme);
    return () => colorScheme.removeEventListener('change', applyTheme);
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem('guider-theme', theme);
    } catch {
      // Storage can be unavailable in private browsing; the theme still works for this session.
    }
  }, [theme]);

  const onToggleWishlist = (destination) => {
    if (!user) {
      setPendingAuthPrompt(null);
      setPendingWishlistDestination(destination);
      if (wishlistGateRef.current && !wishlistGateRef.current.open) {
        wishlistGateRef.current.showModal();
      }
      return;
    }

    setWishlist((current) => {
      const next = new Set(current);
      if (next.has(destination.id)) next.delete(destination.id);
      else next.add(destination.id);
      return next;
    });
  };

  const handleWishlistSignIn = () => {
    const destination = pendingWishlistDestination;
    const authPrompt = pendingAuthPrompt;
    if (wishlistGateRef.current?.open) {
      wishlistGateRef.current.close();
    }
    setPendingWishlistDestination(null);
    setPendingAuthPrompt(null);
    if (authPrompt) {
      navigate('/login', {
        state: {
          from: safeReturnPath(authPrompt.from),
          message: authPrompt.message,
        },
      });
      return;
    }

    navigate('/login', {
      state: {
        from: location.pathname,
        label: `Save ${destination.name} to your Wishlist`,
        wishlistDestinationId: destination.id,
      },
    });
  };

  const closeWishlistSignIn = () => {
    if (wishlistGateRef.current?.open) {
      wishlistGateRef.current.close();
    }
    setPendingWishlistDestination(null);
    setPendingAuthPrompt(null);
  };

  const openAiFeatureSignInPrompt = (from) => {
    setPendingWishlistDestination(null);
    setPendingAuthPrompt({ from, message: AI_FEATURE_LOGIN_MESSAGE });
    if (wishlistGateRef.current && !wishlistGateRef.current.open) {
      wishlistGateRef.current.showModal();
    }
  };

  // Every destination the navbar and footer can ask for. Unknown names do nothing.
  const ROUTES = {
    home: '/home',
    explore: '/explore',
    'share-hidden-gem': '/share-hidden-gem',
    trips: '/trips',
    'tour-guides': '/tour-guides',
    'ai-planner': '/planner',
    faqs: '/faqs',
    about: '/about',
    account: '/account',
    contact: '/contact-support',
    login: '/login',
    signup: '/signup',
    'forgot-password': '/forgot-password',
  };

  const handleOpenShareGem = () => {
    const returnTo = location.pathname;
    const returnToSection = location.pathname === '/account' ? 'contributions' : undefined;
    if (!user) {
      navigate('/login', {
        state: {
          from: '/share-hidden-gem',
          returnTo,
          returnToSection,
          label: 'Share a Hidden Gem',
        },
      });
      return;
    }
    navigate('/share-hidden-gem', { state: { returnTo, returnToSection } });
  };

  const onNavigate = (destination) => {
    if (destination === 'share-hidden-gem') {
      handleOpenShareGem();
      return;
    }
    const path = ROUTES[destination];
    if (path) navigate(path);
  };

  const requestAssistantLogin = () => {
    const from = AUTH_PATHS.has(location.pathname)
      ? safeReturnPath(location.state?.from)
      : `${location.pathname}${location.search}`;
    openAiFeatureSignInPrompt(from);
  };

  const isAuthPage = AUTH_PATHS.has(location.pathname);

  const onSelectDestination = (destination) =>
    navigate(`/destinations/${destination.id}`);

  const handleExploreCategory = (category) =>
    navigate(
      category === 'All'
        ? '/explore'
        : `/explore?category=${encodeURIComponent(category)}`
    );

  const handleExploreSearch = (search) => {
    const query = search.trim();
    navigate(query ? `/explore?q=${encodeURIComponent(query)}` : '/explore');
  };

  const onSubmitGem = (gem) => {
    const contribution = {
      ...gem,
      id: `gem-${Date.now()}`,
      status: 'Pending Review',
      submittedAt: new Date().toISOString(),
    };
    const nextContributions = [contribution, ...contributions];
    const savedContributions = nextContributions.filter(
      ({ id }) => !INITIAL_CONTRIBUTION_IDS.has(id)
    );

    try {
      localStorage.setItem(CONTRIBUTIONS_STORAGE_KEY, JSON.stringify(savedContributions));
    } catch (error) {
      console.error('Unable to save the Hidden Gem contribution.', error);
      setNotification(friendlyUserError(error, 'We could not save your Hidden Gem. Please try again.'));
      return false;
    }

    setContributions(nextContributions);
    return true;
  };

  const onSaveProfile = (profile) => {
    try {
      localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile));
    } catch (error) {
      console.error('Unable to save the profile to local storage.', error);
      setNotification(friendlyUserError(error, 'We could not save your profile. Please try again.'));
      return false;
    }

    setUser((current) => (current ? { ...current, ...profile } : current));
    return true;
  };

  // Login and signup pass { name, email } here. Trip pages send guests to /login
  // with state.from, so they land back on the page they came from.
  const authProps = {
    pendingActionLabel: location.state?.label,
    pendingActionMessage: location.state?.message,
    onCompleteAuth: (account) => {
      const savedProfile = account?.email ? loadSavedProfile(account.email) : null;
      setUser(savedProfile ?? account ?? null);
      const wishlistDestinationId = location.state?.wishlistDestinationId;
      if (typeof wishlistDestinationId === 'string') {
        setWishlist((current) => new Set(current).add(wishlistDestinationId));
      }
      navigate(safeReturnPath(location.state?.from), {
        replace: true,
        state: location.state?.returnTo
          ? {
              returnTo: safeReturnPath(location.state.returnTo),
              returnToSection: location.state.returnToSection,
            }
          : undefined,
      });
    },
    onSwitchMode: (mode) =>
      navigate(
        mode === 'login' ? '/login' : mode === 'signup' ? '/signup' : '/forgot-password',
        { state: location.state }
      ),
    onCancel: () => navigate('/home'),
  };

  const onLogout = async () => {
    setUser(null);
    navigate('/home', { replace: true });
    await api.logout();
  };

  // A booking request made from the AI planner, kept next to the sample ones.
  const onSubmitRequest = (request) => {
    setRequests((current) => {
      const next = [request, ...current];
      const sampleIds = new Set(INITIAL_BOOKING_REQUESTS.map(({ id }) => id));
      try {
        localStorage.setItem(
          REQUESTS_STORAGE_KEY,
          JSON.stringify(next.filter(({ id }) => !sampleIds.has(id)))
        );
      } catch (error) {
        console.error('Unable to save the booking request.', error);
      }
      return next;
    });
  };

  const tripProps = {
    user,
    onNavigate,
    onNotify: setNotification,
    theme,
    onThemeChange: setTheme,
    onSubmitRequest,
  };

  return (
    <>
      {notification && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-4 right-4 z-50 flex items-center gap-3 rounded-md border border-outline-variant bg-surface-container-lowest px-4 py-3 text-on-surface shadow-lg dark:border-dark-outline-variant dark:bg-dark-surface-container-lowest dark:text-dark-on-surface"
        >
          <span>{notification}</span>
          <button
            type="button"
            onClick={() => setNotification('')}
            aria-label="Dismiss notification"
            className="material-symbols-outlined text-title-md"
          >
            close
          </button>
        </div>
      )}
      <WishlistSignInDialog
        ref={wishlistGateRef}
        destinationName={pendingWishlistDestination?.name ?? ''}
        title={pendingAuthPrompt ? 'Sign in to continue' : undefined}
        message={pendingAuthPrompt?.message}
        onClose={closeWishlistSignIn}
        onSignIn={handleWishlistSignIn}
      />
      <Routes>
        <Route
          path="/"
          element={<Home user={user} wishlist={wishlist} onNavigate={onNavigate} onExploreCategory={handleExploreCategory} onExploreSearch={handleExploreSearch} onToggleWishlist={onToggleWishlist} onSelectDestination={onSelectDestination} onSelectTrip={(trip) => navigate(`/trips/${trip.id}`)} onNotify={setNotification} theme={theme} onThemeChange={setTheme} />}
        />
        <Route
          path="/home"
          element={<Home user={user} wishlist={wishlist} onNavigate={onNavigate} onExploreCategory={handleExploreCategory} onExploreSearch={handleExploreSearch} onToggleWishlist={onToggleWishlist} onSelectDestination={onSelectDestination} onSelectTrip={(trip) => navigate(`/trips/${trip.id}`)} onNotify={setNotification} theme={theme} onThemeChange={setTheme} />}
        />
        <Route path="/login" element={<Login {...authProps} />} />
        <Route path="/signup" element={<Signup {...authProps} />} />
        <Route
          path="/forgot-password"
          element={
            <ForgotPassword
              {...authProps}
              initialEmail={location.state?.initialEmail ?? ''}
            />
          }
        />
        <Route path="/create-password" element={<CreatePassword />} />
        <Route path="/verify-email" element={<VerifyEmail />} />
        <Route path="/contact-support" element={<Contact {...tripProps} />} />
        <Route
          path="/explore"
          element={<Explore user={user} wishlist={wishlist} onNavigate={onNavigate} onToggleWishlist={onToggleWishlist} onSelectDestination={onSelectDestination} onNotify={setNotification} theme={theme} onThemeChange={setTheme} initialCategory={location.state?.initialCategory ?? 'All'} />}
        />
        <Route path="/destinations/:destinationId" element={<AllDestinationDetails {...tripProps} />} />
        <Route
          path="/share-hidden-gem"
          element={
            user ? (
              <AllShareHiddenGem
                user={user}
                onNavigate={onNavigate}
                onNotify={setNotification}
                onSubmitGem={onSubmitGem}
                onCancel={() =>
                  navigate(safeReturnPath(location.state?.returnTo), {
                    state: location.state?.returnToSection
                      ? { section: location.state.returnToSection }
                      : undefined,
                  })
                }
                onViewContributions={() =>
                  navigate('/account', { state: { section: 'contributions' } })
                }
                theme={theme}
                onThemeChange={setTheme}
              />
            ) : (
              <Navigate
                to="/login"
                replace
                state={{
                  from: '/share-hidden-gem',
                  returnTo: location.state?.returnTo,
                  returnToSection: location.state?.returnToSection,
                  label: 'Share a Hidden Gem',
                }}
              />
            )
          }
        />
        <Route path="/trips" element={<AllTrips {...tripProps} />} />
        <Route path="/trips/:tripId" element={<TripDetails {...tripProps} />} />
        <Route path="/trips/:tripId/book" element={<TripBooking {...tripProps} />} />
        {/* AI trip planner: the plan is generated, then booked as a request */}
        {/* Guests can view the planner form; editing and generated plans need login. */}
        <Route
          path="/planner"
          element={<AllPlanner {...tripProps} onRequireLogin={() => openAiFeatureSignInPrompt('/planner')} />}
        />
        <Route
          path="/planner/itinerary"
          element={user ? <AllItinerary {...tripProps} /> : <Navigate to="/home" replace state={{ authPrompt: { from: '/planner/itinerary', message: AI_FEATURE_LOGIN_MESSAGE } }} />}
        />
        <Route
          path="/planner/book"
          element={
            user ? (
              <AllPlanBooking {...tripProps} />
            ) : (
              <Navigate to="/home" replace state={{ authPrompt: { from: '/planner/book', message: AI_FEATURE_LOGIN_MESSAGE } }} />
            )
          }
        />
        <Route path="/faqs" element={<AllFAQs {...tripProps} />} />
        <Route path="/about" element={<AllAbout {...tripProps} />} />
        <Route path="/account" element={<AllAccount {...tripProps} requests={requests} wishlist={wishlist} contributions={contributions} onToggleWishlist={onToggleWishlist} onProfileSave={onSaveProfile} onLogout={onLogout} />} />
        <Route path="/tour-guides" element={<AllTourGuides {...tripProps} />} />
        <Route path="/tour-guides/:guideId" element={<AllTourGuideProfile {...tripProps} />} />
        <Route path="/tour-guides/:guideId/book" element={<AllTourGuideBooking {...tripProps} />} />
        {/* any other address goes back home instead of showing a blank page */}
        <Route path="*" element={<Error404 />} />
      </Routes>
      {!isAuthPage && (
        <PlannerAssistant user={user} onRequireLogin={requestAssistantLogin} />
      )}
    </>
  );
}
