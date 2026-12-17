import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { Navbar } from '../../components/Navbar'
import { Footer } from '../../components/Footer'
import { Breadcrumbs } from './plannerUi.jsx'
import { BookingStepper } from '../TripBooking/BookingStepper'
import { BookingSelectedTripCard } from '../TripBooking/BookingSelectedTripCard'
import { BookingRequestForm } from '../TripBooking/BookingRequestForm'
import { BookingSummary } from '../TripBooking/BookingSummary'
import { BookingConfirmation } from '../TripBooking/BookingConfirmation'
import { loadPlan } from '../../lib/planner/client.js'
import { planToTrip, planPriceLabel, planToRequest } from './planToTrip.js'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/
const MAX_TRAVELERS = 12

// Local-calendar YYYY-MM-DD, offset by days from today.
function localDateString(offsetDays = 0) {
  const d = new Date()
  d.setDate(d.getDate() + offsetDays)
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

function parseTravelers(raw) {
  const n = Number.parseInt(raw, 10)
  if (Number.isNaN(n)) return 2
  return Math.min(MAX_TRAVELERS, Math.max(1, n))
}

function formatTripDate(iso) {
  if (!iso) return ''
  return new Date(`${iso}T00:00:00`).toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

function travelerLabel(n) {
  return `${n} Traveler${n === 1 ? '' : 's'}`
}

export function AllPlanBooking({ user, onNavigate, onNotify, theme, onThemeChange, onSubmitRequest }) {
  const navigate = useNavigate()
  // The plan is the one just generated; the itinerary page saved it in this tab.
  const plan = loadPlan()
  const [step, setStep] = useState(1)
  const [reviewed, setReviewed] = useState(false)
  const [form, setForm] = useState(() => ({
    date: DATE_REGEX.test(plan?.answers?.start || '') ? plan.answers.start : localDateString(14),
    travelers: parseTravelers(plan?.answers?.travellers),
    name: user?.name ?? '',
    email: user?.email ?? '',
    phone: '',
    notes: '',
  }))
  const [errors, setErrors] = useState({})
  const [submission, setSubmission] = useState(null)

  const navbar = (
    <Navbar activePage="ai-planner" onNavigate={onNavigate} onOpenAuth={onNavigate} isLoggedIn={Boolean(user)} user={user} theme={theme} onThemeChange={onThemeChange} />
  )
  const footer = (
    <Footer onNavigate={onNavigate} onExploreCategory={() => onNavigate('explore')} onNotify={onNotify} />
  )

  if (!plan) {
    return <Navigate to="/planner" replace />
  }

  const trip = planToTrip(plan)
  const priceLabel = planPriceLabel(plan)
  const dateLabel = formatTripDate(form.date)
  const travelersLabel = travelerLabel(form.travelers)
  const today = localDateString(0)

  const handleChange = (field, value) => {
    setForm((f) => ({ ...f, [field]: field === 'travelers' ? parseTravelers(value) : value }))
    if (errors[field]) setErrors((err) => ({ ...err, [field]: undefined }))
  }

  const validate = () => {
    const next = {}
    if (!form.date) next.date = 'Please choose the date you would like to travel.';
    else if (form.date < today) next.date = 'Choose today or a future date.';
    if (!form.name.trim()) next.name = 'Please enter your full name.';
    if (!EMAIL_REGEX.test(form.email.trim())) next.email = 'Please enter a valid email, such as name@example.com.';
    if ((form.phone.match(/\d/g) ?? []).length < 7) next.phone = 'Please enter a valid phone number with at least 7 digits.';
    setErrors(next)
    return Object.values(next).every((msg) => !msg)
  }

  const handleReview = (e) => {
    e.preventDefault()
    if (!validate()) return
    setReviewed(true)
    setStep(2)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // Same behaviour as the trip booking request: the reference is made in the
  // browser and the request is kept on this device until there is a backend.
  const handleConfirm = () => {
    const reference = `GDR-AI-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`
    const request = planToRequest(plan, form, reference)
    if (onSubmitRequest) onSubmitRequest(request)
    setSubmission({ reference })
    setStep(3)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const canGoTo = (n) => {
    if (n === 1) return true
    if (n === 2) return reviewed
    if (n === 3) return Boolean(submission)
    return false
  }

  return (
    <div className="flex min-h-screen flex-col bg-surface dark:bg-dark-surface">
      {navbar}

      <div className="guider-planner flex-1">
      <main className="flex-1 max-w-5xl mx-auto w-full px-4 sm:px-6 lg:px-gutter-xl py-gutter-lg lg:py-section-sm flex flex-col gap-gutter-lg lg:gap-gutter-xl">
        <Breadcrumbs items={[{ label: 'AI Trip Planner', to: '/planner' }, { label: 'Your Itinerary', to: '/planner/itinerary' }, { label: 'Booking Request' }]} />

        <button
          type="button"
          onClick={() => navigate('/planner/itinerary')}
          className="inline-flex items-center gap-1 self-start font-label text-label-md text-primary dark:text-brand-sky cursor-pointer"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">arrow_back</span>
          <span>Back to Your Itinerary</span>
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
              onBack={() => navigate('/planner/itinerary')}
              backLabel="Back to Your Itinerary"
            />
            <aside className="lg:col-span-4 lg:sticky lg:top-24 flex flex-col gap-gutter-md">
              <BookingSelectedTripCard trip={trip} priceLabel={priceLabel} />
              <div className="bg-surface-container-lowest dark:bg-dark-surface-container-lowest border border-outline-variant dark:border-dark-outline-variant rounded-lg p-gutter-md">
                <p className="font-label text-label-md text-secondary dark:text-dark-secondary">From your AI itinerary</p>
                <p className="mt-1 font-body text-body-sm text-on-surface-variant dark:text-dark-on-surface-variant">
                  {trip.durationLabel} · {trip.location} · {travelersLabel}
                </p>
                <p className="mt-2 font-body text-body-sm text-on-surface-variant dark:text-dark-on-surface-variant">
                  No payment is taken now. The request waits for review.
                </p>
              </div>
            </aside>
          </section>
        )}

        {step === 2 && (
          <BookingSummary
            trip={trip}
            form={form}
            priceLabel={priceLabel}
            dateLabel={dateLabel}
            travelersLabel={travelersLabel}
            onEdit={() => setStep(1)}
            onConfirm={handleConfirm}
          />
        )}

        {step === 3 && submission && (
          <BookingConfirmation
            trip={trip}
            dateLabel={dateLabel}
            travelersLabel={travelersLabel}
            reference={submission.reference}
            onHome={() => onNavigate('home')}
          />
        )}
      </main>
      </div>

      {footer}
    </div>
  )
}

export default AllPlanBooking
