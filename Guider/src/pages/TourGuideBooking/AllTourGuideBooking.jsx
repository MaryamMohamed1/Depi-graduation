import { useState } from 'react';
import { Navigate, useLocation, useNavigate, useParams } from 'react-router-dom';
import { Navbar } from '../../components/Navbar';
import Footer from '../../components/Footer';
import { TOUR_GUIDES } from '../../data/guiderData';
import { TourGuideNotFoundSection } from '../TourGuideProfile/TourGuideNotFoundSection';
import { TourGuideStepper } from './TourGuideStepper';
import { TourGuideSelectedCard } from './TourGuideSelectedCard';
import { TourGuideRequestForm, DURATIONS } from './TourGuideRequestForm';
import { TourGuideSummary } from './TourGuideSummary';
import { TourGuideConfirmation } from './TourGuideConfirmation';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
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

export function AllTourGuideBooking({ user, onNavigate, onNotify, theme, onThemeChange }) {
  const { guideId } = useParams();
  const guide = TOUR_GUIDES.find((g) => g.id === guideId) ?? null;
  const location = useLocation();
  const navigate = useNavigate();

  const [step, setStep] = useState(1);
  const [reviewed, setReviewed] = useState(false);
  const [form, setForm] = useState(() => ({
    date: localDateString(14),
    duration: DURATIONS[1],
    travelers: 2,
    language: guide?.languages[0] ?? '',
    meeting: '',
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
        state={{
          from: `${location.pathname}${location.search}`,
          label: guide ? `Booking with ${guide.name}` : 'Guide booking',
        }}
      />
    );
  }

  const navbar = (
    <Navbar activePage="guide-booking" onNavigate={onNavigate} onOpenAuth={onNavigate} isLoggedIn user={user} theme={theme} onThemeChange={onThemeChange} />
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

  const today = localDateString(0);
  const profilePath = `/tour-guides/${guide.id}`;
  const dateLabel = formatTripDate(form.date);
  const travelersLabel = travelerLabel(form.travelers);

  const handleChange = (field, value) => {
    setForm((f) => ({ ...f, [field]: value }));
    if (errors[field]) setErrors((err) => ({ ...err, [field]: undefined }));
  };

  const validate = () => {
    const next = {};
    if (!form.date) next.date = 'Please choose the date you would like to meet.';
    else if (form.date < today) next.date = 'Choose today or a future date.';
    if (!form.meeting.trim()) next.meeting = 'Please tell us where you would like to meet.';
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

  // TODO: POST this request to the backend. No guide-booking endpoint exists yet,
  // so nothing is saved and the reference below is generated in the browser.
  const handleSubmit = () => {
    const reference = `GDR-G-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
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
          onClick={() => navigate(profilePath)}
          className="inline-flex items-center gap-1 self-start font-label text-label-md text-primary dark:text-brand-sky cursor-pointer"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">arrow_back</span>
          <span>Back to Guide Profile</span>
        </button>

        <TourGuideStepper current={step} canGoTo={canGoTo} onGoTo={setStep} />

        {step === 1 && (
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-start">
            <TourGuideRequestForm
              form={form}
              errors={errors}
              today={today}
              languages={guide.languages}
              maxTravelers={MAX_TRAVELERS}
              onChange={handleChange}
              onSubmit={handleReview}
              onBack={() => navigate(profilePath)}
            />
            <aside className="lg:col-span-4 lg:sticky lg:top-24">
              <TourGuideSelectedCard guide={guide} />
            </aside>
          </section>
        )}

        {step === 2 && (
          <TourGuideSummary
            guide={guide}
            form={form}
            dateLabel={dateLabel}
            travelersLabel={travelersLabel}
            onEdit={() => setStep(1)}
            onConfirm={handleSubmit}
          />
        )}

        {step === 3 && submission && (
          <TourGuideConfirmation
            guide={guide}
            meeting={form.meeting.trim()}
            reference={submission.reference}
            onBackToGuides={() => navigate('/tour-guides')}
          />
        )}
      </main>

      {footer}
    </>
  );
}

export default AllTourGuideBooking;
