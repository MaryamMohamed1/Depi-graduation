// Turns a generated plan into the shapes the rest of the app already uses, so
// the AI trip books through the same screens as a catalogue trip and shows up
// in My Account like any other request.

const FALLBACK_PHOTO = '/assets/images/hero_nile_felucca_1797196752004.jpg'

const govLabel = (plan) => (plan?.govs || []).join(' & ') || 'Egypt'

// The shape BookingStepper, BookingSelectedTripCard, BookingRequestForm,
// BookingSummary and BookingConfirmation expect (see TRIPS in data/guiderData).
export function planToTrip(plan) {
  const withPhoto = (plan?.places || []).find((place) => place.img)
  const days = (plan?.days || []).length
  return {
    id: 'ai-plan',
    title: plan?.title || 'Your AI itinerary',
    location: govLabel(plan),
    durationLabel: `${days} Day${days === 1 ? '' : 's'}`,
    image: withPhoto?.img || FALLBACK_PHOTO,
    summary: plan?.summary || '',
  }
}

// The plan's budget is an estimate in the traveller's own currency, so it goes
// through the booking page's priceLabel instead of the USD price field.
export function planPriceLabel(plan) {
  const perPerson = plan?.budget?.perPerson
  return perPerson ? `${perPerson} (estimate)` : 'Estimate only'
}

// One booking request in the shape INITIAL_BOOKING_REQUESTS uses, so
// AccountRequestsSection lists it without any change.
export function planToRequest(plan, form, reference) {
  const start = plan?.answers?.start || form.date
  const end = plan?.answers?.end || form.date
  return {
    id: reference,
    type: 'trip',
    title: `AI itinerary: ${govLabel(plan)}`,
    targetId: 'ai-plan',
    location: govLabel(plan),
    date: start,
    endDate: end,
    travelers: Number(form.travelers) || 2,
    totalUsd: null,
    status: 'Pending',
    notes: (form.notes || '').trim(),
    createdAt: new Date().toISOString().slice(0, 10),
  }
}

// A plan as one saved AI trip, in the shape INITIAL_SAVED_AI_TRIPS uses, so the
// "Saved AI Trips" tab in My Account can list it.
export function planToSavedAiTrip(plan, id) {
  const answers = plan?.answers || {}
  return {
    id: id || `ai-${Date.now()}`,
    title: plan?.title || 'AI itinerary',
    cities: plan?.govs || [],
    startDate: answers.start || '',
    endDate: answers.end || '',
    travelers: Number(answers.travellers) || 2,
    budgetUsd: null,
    interests: answers.interests || [],
    summary: plan?.summary || '',
    days: (plan?.days || []).map((day) => ({
      day: day.n,
      title: day.title,
      stops: (day.items || []).map((item) => ({ time: item.time, place: item.title, note: item.note })),
    })),
  }
}
