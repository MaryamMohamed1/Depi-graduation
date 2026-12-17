import { useState } from 'react';
import { Navigate, useLocation, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { Navbar } from '../../components/Navbar';
import Footer from '../../components/Footer';
import { Button } from '../../components/ui/Button';
import { ImageWithFallback } from '../../components/ImageWithFallback';
import { TRIPS, formatPrice } from '../../data/guiderData';
import { TripNotFoundSection } from '../TripDetails/TripNotFoundSection';
import { BookingStepper } from './BookingStepper';
import { BookingSelectedTripCard } from './BookingSelectedTripCard';
import { BookingRequestForm } from './BookingRequestForm';
import { BookingSummary } from './BookingSummary';
import { BookingConfirmation } from './BookingConfirmation';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;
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

function parseTravelers(raw) {
  const n = Number.parseInt(raw, 10);
  if (Number.isNaN(n)) return 2;
  return Math.min(MAX_TRAVELERS, Math.max(1, n));
}

function formatTripDate(iso) {
  if (!iso) return '';
  return new Date(`${iso}T00:00:00`).toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

function travelerLabel(n) {
  return `${n} Traveler${n === 1 ? '' : 's'}`;
}

export function AllTripBooking({ user, onNavigate, onNotify, theme, onThemeChange }) {
  const { tripId } = useParams();
  const trip = TRIPS.find((t) => t.id === tripId) ?? null;
  const location = useLocation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const initialDate = searchParams.get('date') ?? '';
  const [step, setStep] = useState(1);
  const [reviewed, setReviewed] = useState(false);
  const [form, setForm] = useState(() => ({
    date: DATE_REGEX.test(initialDate) ? initialDate : localDateString(14),
    travelers: parseTravelers(searchParams.get('travelers')),
    name: user?.name ?? '',
    email: user?.email ?? '',
    phone: '',
    notes: '',
  }));
  const [errors, setErrors] = useState({});
  const [submission, setSubmission] = useState(null);

  // All hooks are above this point. Guests go to login and come back here.
  if (!user) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: `${location.pathname}${location.search}`, label: trip ? trip.title : 'Trip booking' }}
      />
    );
  }

  const navbar = (
    <Navbar activePage="trip-booking" onNavigate={onNavigate} onOpenAuth={onNavigate} isLoggedIn user={user} theme={theme} onThemeChange={onThemeChange} />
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
  const dateLabel = formatTripDate(form.date);
  const travelersLabel = travelerLabel(form.travelers);
  const today = localDateString(0);
  const tripPath = `/trips/${trip.id}`;

  const handleChange = (field, value) => {
    setForm((f) => ({
      ...f,
      [field]: field === 'travelers' ? parseTravelers(value) : value,
    }));
    if (errors[field]) setErrors((err) => ({ ...err, [field]: undefined }));
  };

  const validate = () => {
    const next = {};
    if (!form.date) next.date = 'Please choose the date you would like to travel.';
    else if (form.date < today) next.date = 'Choose today or a future date.';
    if (!form.name.trim()) next.name = 'Please enter your full name.';
    if (!EMAIL_REGEX.test(form.email.trim())) next.email = 'Please enter a valid email, such as name@example.com.';
    if ((form.phone.match(/\d/g) ?? []).length < 7) next.phone = 'Please enter a valid phone number with at least 7 digits.';
    setErrors(next);
    return Object.values(next).every((msg) => !msg);
  };

  const handleReview = (e) => {
    e.preventDefault();
    if (!validate()) return;
    setReviewed(true);
    setStep(2);
  };

  // TODO: POST this request to the backend. No booking endpoint exists yet,
  // so nothing is saved and the reference below is generated in the browser.
  const handleConfirm = () => {
    const reference = `GDR-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmission({ reference });
    setStep(3);
  };

  const canGoTo = (n) => {
    if (n === 1) return true;
    if (n === 2) return reviewed;
    if (n === 3) return Boolean(submission);
    return false;
  };

  return (
    <>
      {navbar}

      <main className="flex-1 max-w-5xl mx-auto w-full px-4 sm:px-6 lg:px-gutter-xl py-gutter-lg lg:py-section-sm flex flex-col gap-gutter-lg lg:gap-gutter-xl">
        <button
          type="button"
          onClick={() => navigate(tripPath)}
          className="inline-flex items-center gap-1 self-start font-label text-label-md text-primary dark:text-brand-sky cursor-pointer"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">arrow_back</span>
          <span>Back to Trip Details</span>
        </button>

        <BookingStepper current={step} canGoTo={canGoTo} onGoTo={setStep} />

        {step === 1 && (
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-start">
            <BookingRequestForm
              form={form}
              errors={errors}
              today={today}
              maxTravelers={MAX_TRAVELERS}
              onChange={handleChange}
              onSubmit={handleReview}
              onBack={() => navigate(tripPath)}
            />
            <aside className="lg:col-span-4 lg:sticky lg:top-24">
              <BookingSelectedTripCard trip={trip} priceLabel={priceLabel} />
            </aside>
          </section>
        )}

        {step === 2 && (
          <BookingSummary trip={trip} form={form} priceLabel={priceLabel} dateLabel={dateLabel} travelersLabel={travelersLabel} onEdit={() => setStep(1)} onConfirm={handleConfirm} />
        )}

        {step === 3 && submission && (
          <BookingConfirmation trip={trip} dateLabel={dateLabel} travelersLabel={travelersLabel} reference={submission.reference} onHome={() => onNavigate('home')} />
        )}
      </main>

      {footer}
    </>
  );
}

export default AllTripBooking;
