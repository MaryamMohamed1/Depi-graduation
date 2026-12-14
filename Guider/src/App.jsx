import { Routes, Route, useNavigate, useLocation } from 'react-router-dom'
import { useEffect, useState } from 'react'
import Home from './pages/Home/AllHome.jsx'
import Login from './pages/auth/Login.jsx'
import Signup from './pages/auth/Signup.jsx'
import ForgotPassword from './pages/auth/ForgotPassword.jsx'
import Explore from "./pages/Explore/AllExplore.jsx";
import CreatePassword from './pages/auth/CreatePassword.jsx'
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

// Only accept in-app paths as a post-login destination.
function safeReturnPath(from) {
  return typeof from === 'string' && from.startsWith('/') && !from.startsWith('//')
    ? from
    : '/home';
}

// Route table: only the three pages that are built so far.
// The app opens on the login page, as agreed for the team project.
export default function App() {
  const navigate = useNavigate();
  const location = useLocation();
  const [user, setUser] = useState(null);
  const [wishlist, setWishlist] = useState(() => new Set());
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
    setWishlist((current) => {
      const next = new Set(current);
      if (next.has(destination.id)) next.delete(destination.id);
      else next.add(destination.id);
      return next;
    });
  };

  // Every destination the navbar and footer can ask for. Unknown names do nothing.
  const ROUTES = {
    home: '/home',
    explore: '/explore',
    trips: '/trips',
    'tour-guides': '/tour-guides',
    faqs: '/faqs',
    about: '/about',
    account: '/account',
    contact: '/contact-support',
    login: '/login',
    signup: '/signup',
    'forgot-password': '/forgot-password',
  };

  const onNavigate = (destination) => {
    const path = ROUTES[destination];
    if (path) navigate(path);
  };

  // Login and signup pass { name, email } here. Trip pages send guests to /login
  // with state.from, so they land back on the page they came from.
  const authProps = {
    pendingActionLabel: location.state?.label,
    onCompleteAuth: (account) => {
      setUser(account ?? null);
      navigate(safeReturnPath(location.state?.from), { replace: true });
    },
    onSwitchMode: (mode) => navigate(mode === 'login' ? '/login' : mode === 'signup' ? '/signup' : '/forgot-password'),
    onCancel: () => navigate('/home'),
  };

  const onLogout = () => {
    setUser(null);
    navigate('/login');
  };

  // Home hands the chosen category / search text to Explore through the URL
  const exploreCategory = (category) =>
    navigate(category && category !== 'All' ? `/explore?${new URLSearchParams({ category })}` : '/explore');
  const exploreSearch = (q) =>
    navigate(q ? `/explore?${new URLSearchParams({ q })}` : '/explore');

  const tripProps = {
    user,
    onNavigate,
    onNotify: setNotification,
    theme,
    onThemeChange: setTheme,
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
      <Routes>
        <Route
          path="/"
          element={<Home user={user} wishlist={wishlist} onNavigate={onNavigate} onExploreCategory={exploreCategory} onExploreSearch={exploreSearch} onToggleWishlist={onToggleWishlist} onSelectDestination={() => navigate('/explore')} onNotify={setNotification} theme={theme} onThemeChange={setTheme} />}
        />
        <Route
          path="/home"
          element={<Home user={user} wishlist={wishlist} onNavigate={onNavigate} onExploreCategory={exploreCategory} onExploreSearch={exploreSearch} onToggleWishlist={onToggleWishlist} onSelectDestination={() => navigate('/explore')} onNotify={setNotification} theme={theme} onThemeChange={setTheme} />}
        />
        <Route path="/login" element={<Login {...authProps} />} />
        <Route path="/signup" element={<Signup {...authProps} />} />
        <Route path="/forgot-password" element={<ForgotPassword {...authProps} />} />
        <Route path="/create-password" element={<CreatePassword />} />
        <Route path="/contact-support" element={<Contact {...tripProps} />} />
        <Route
          path="/explore"
          element={<Explore user={user} wishlist={wishlist} onNavigate={onNavigate} onToggleWishlist={onToggleWishlist} onSelectDestination={() => navigate('/explore')} onNotify={setNotification} theme={theme} onThemeChange={setTheme} />}
        />
        <Route path="/trips" element={<AllTrips {...tripProps} />} />
        <Route path="/trips/:tripId" element={<TripDetails {...tripProps} />} />
        <Route path="/trips/:tripId/book" element={<TripBooking {...tripProps} />} />
        <Route path="/faqs" element={<AllFAQs {...tripProps} />} />
        <Route path="/about" element={<AllAbout {...tripProps} />} />
        <Route path="/account" element={<AllAccount {...tripProps} wishlist={wishlist} onToggleWishlist={onToggleWishlist} onLogout={onLogout} />} />
        <Route path="/tour-guides" element={<AllTourGuides {...tripProps} />} />
        <Route path="/tour-guides/:guideId" element={<AllTourGuideProfile {...tripProps} />} />
        <Route path="/tour-guides/:guideId/book" element={<AllTourGuideBooking {...tripProps} />} />
        {/* any other address goes back home instead of showing a blank page */}
        <Route path="*" element={<Error404 />} />
      </Routes>
    </>
  );
}
