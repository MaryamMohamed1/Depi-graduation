import { useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Navbar } from '../../components/Navbar';
import Footer from '../../components/Footer';
import { TRIPS, formatPrice } from '../../data/guiderData';
import { TripHeroSection } from './TripHeroSection';
import { TripOverviewSection } from './TripOverviewSection';
import { TripItinerarySection } from './TripItinerarySection';
import { TripInclusionsSection } from './TripInclusionsSection';
import { TripBookingSidebar } from './TripBookingSidebar';
import { TripMobileBookingBar } from './TripMobileBookingBar';
import { TripSignInDialog } from './TripSignInDialog';
import { TripNotFoundSection } from './TripNotFoundSection';

const MAX_TRAVELERS = 12;

// Local-calendar YYYY-MM-DD, offset by days from today.
// toISOString() is avoided: it uses UTC and can shift the date.
function localDateString(offsetDays = 0) {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function AllTripDetails({ user, onNavigate, onNotify, theme, onThemeChange }) {
  const { tripId } = useParams();
  const trip = TRIPS.find((t) => t.id === tripId) ?? null;
  const navigate = useNavigate();
  const gateRef = useRef(null);
  const [date, setDate] = useState(() => localDateString(14));
  const [travelers, setTravelers] = useState(2);

  const navbar = (
    <Navbar
      activePage="trip-details"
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

  if (!trip) {
    return (
      <>
        {navbar}
        <TripNotFoundSection onGoHome={() => onNavigate('home')} />
        {footer}
      </>
    );
  }

  const priceLabel = formatPrice(trip.priceUsd, 'USD');
  const today = localDateString(0);
  const bookingPath = `/trips/${trip.id}/book?date=${encodeURIComponent(date)}&travelers=${travelers}`;

  const handleBook = () => {
    if (!user) {
      gateRef.current?.showModal();
      return;
    }
    navigate(bookingPath);
  };

  const handleSignIn = () => {
    gateRef.current?.close();
    navigate('/login', { state: { from: bookingPath, label: trip.title } });
  };

  const changeTravelers = (delta) =>
    setTravelers((n) => Math.min(MAX_TRAVELERS, Math.max(1, n + delta)));

  return (
    <>
      {navbar}

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-gutter-xl py-gutter-lg lg:py-gutter-xl pb-32 lg:pb-gutter-xl flex flex-col gap-gutter-lg lg:gap-gutter-xl">
        <TripHeroSection trip={trip} priceLabel={priceLabel} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-start">
          <div className="lg:col-span-8 flex flex-col gap-gutter-lg lg:gap-gutter-xl min-w-0">
            <TripOverviewSection trip={trip} />
            <TripItinerarySection trip={trip} />
            <TripInclusionsSection trip={trip} />
          </div>

          <TripBookingSidebar
            priceLabel={priceLabel}
            durationLabel={trip.durationLabel}
            maxTravelers={MAX_TRAVELERS}
            date={date}
            today={today}
            travelers={travelers}
            onDateChange={setDate}
            onTravelersChange={changeTravelers}
            onBook={handleBook}
          />
        </div>
      </main>

      <TripMobileBookingBar priceLabel={priceLabel} disabled={!date} onBook={handleBook} />
      <TripSignInDialog ref={gateRef} tripTitle={trip.title} onClose={() => gateRef.current?.close()} onSignIn={handleSignIn} />

      {footer}
    </>
  );
}

export default AllTripDetails;
