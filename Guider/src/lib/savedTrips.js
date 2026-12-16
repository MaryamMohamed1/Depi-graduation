// Saved AI trips: the plans a traveller keeps from the planner.
//
// One localStorage key holds the whole list. The two sample trips are written
// in on the first visit, so the page has something in it before anyone saves a
// plan of their own; after that the stored list is the truth, which is what
// makes deleting a sample trip stick.
import { INITIAL_SAVED_AI_TRIPS } from '../data/guiderData.js'
import { planToSavedAiTrip } from '../pages/Planner/planToTrip.js'

const STORAGE_KEY = 'guider-saved-ai-trips'

const isTrip = (trip) =>
  trip &&
  typeof trip.id === 'string' &&
  typeof trip.title === 'string' &&
  Array.isArray(trip.days)

function write(trips) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(trips))
    return true
  } catch (error) {
    console.error('Unable to save the AI trips to local storage.', error)
    return false
  }
}

// Every saved trip, samples included on a browser that has never saved one.
export function listSavedTrips() {
  let stored = null
  try {
    stored = localStorage.getItem(STORAGE_KEY)
  } catch {
    return INITIAL_SAVED_AI_TRIPS
  }

  if (!stored) {
    write(INITIAL_SAVED_AI_TRIPS)
    return INITIAL_SAVED_AI_TRIPS
  }

  try {
    const parsed = JSON.parse(stored)
    if (!Array.isArray(parsed)) throw new Error('Saved trips must be an array.')
    return parsed.filter(isTrip)
  } catch (error) {
    console.error('Unable to read the saved AI trips from local storage.', error)
    return INITIAL_SAVED_AI_TRIPS
  }
}

// What makes two saves the same trip: the plan's own content, not the moment
// it was saved. Saving the same plan twice therefore keeps one copy.
export function tripFingerprint(plan) {
  const answers = plan?.answers || {}
  const shape = [
    plan?.title || '',
    (plan?.govs || []).join(','),
    (plan?.days || []).map((day) => `${day.n}:${day.title}`).join('|'),
    answers.start || '',
    answers.end || '',
    answers.travellers || '',
  ].join('~')

  let hash = 0
  for (let index = 0; index < shape.length; index += 1) {
    hash = (hash * 31 + shape.charCodeAt(index)) | 0
  }
  return Math.abs(hash).toString(36)
}

const dateLabel = (iso) => {
  if (!iso) return ''
  const [year, month, day] = String(iso).split('-').map(Number)
  if (!year || !month || !day) return String(iso)
  return new Date(year, month - 1, day).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

// A generated plan as one row in the list: the shape the sample trips use,
// plus the budget lines and the answers the plan came from.
export function tripFromPlan(plan, fingerprint) {
  const answers = plan?.answers || {}
  const trip = planToSavedAiTrip(plan, `ai-plan-${fingerprint}`)
  const photo = (plan?.places || []).find((place) => place.img)

  return {
    ...trip,
    startDate: dateLabel(answers.start),
    endDate: dateLabel(answers.end),
    budgetLabel: plan?.budget?.total || '',
    perPerson: plan?.budget?.perPerson || '',
    budgetBreakdown: (plan?.budget?.lines || []).map((line) => ({
      category: line.label,
      amount: line.amount,
    })),
    budgetNote: plan?.budget?.note || '',
    image: photo?.img || '',
    answers,
    fingerprint,
    savedAt: new Date().toISOString(),
  }
}

export function findSavedTrip(plan) {
  if (!plan) return null
  const fingerprint = tripFingerprint(plan)
  return listSavedTrips().find((trip) => trip.fingerprint === fingerprint) || null
}

export function getSavedTrip(id) {
  return listSavedTrips().find((trip) => trip.id === id) || null
}

// Saves the plan and hands back the list. A plan that is already saved is left
// alone: the second press reports `added: false` instead of making a copy.
export function saveTrip(plan) {
  const fingerprint = tripFingerprint(plan)
  const trips = listSavedTrips()
  const existing = trips.find((trip) => trip.fingerprint === fingerprint)
  if (existing) return { trip: existing, added: false, trips }

  const trip = tripFromPlan(plan, fingerprint)
  const next = [trip, ...trips]
  if (!write(next)) return { trip, added: false, trips }
  return { trip, added: true, trips: next }
}

export function removeSavedTrip(id) {
  const next = listSavedTrips().filter((trip) => trip.id !== id)
  write(next)
  return next
}
