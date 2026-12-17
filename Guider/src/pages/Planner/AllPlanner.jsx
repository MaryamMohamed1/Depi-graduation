import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { Navbar } from '../../components/Navbar'
import { Footer } from '../../components/Footer'
import { PageHero, Field, Stepper } from './plannerUi.jsx'
import '../../styles/planner.css'
import { STEPS, questionsFor } from '../../lib/planner/questions.js'
import { CITY_TO_GOV } from '../../lib/planner/places.js'
import { COUNTRIES, money } from '../../lib/planner/visitor.js'
import { requestPlan, savePlan, saveAnswers } from '../../lib/planner/client.js'

const interests = ['History & Culture', 'Museums & Art', 'Nature & Wildlife', 'Adventure', 'Beaches', 'Food & Local Cuisine', 'Religious Sites', 'Shopping', 'Hidden Gems', 'Architecture']
const cityOptions = ['Cairo', 'Giza', 'Luxor', 'Aswan', 'Siwa Oasis', 'Fayoum', 'Dahab', 'Alexandria', 'Hurghada', 'Minya', 'Sohag', 'Rosetta', 'Farafra', 'Qena']

const BUDGET_TO_LEVEL = { Budget: 'budget', Moderate: 'mid', Comfort: 'mid', Luxury: 'premium' }

// The cities on the first screen decide the governorates, so the governorate
// question starts from them. Three is the most the plan can carry.
const govsFromCities = (cities) => [...new Set((cities || []).map((city) => CITY_TO_GOV[city]).filter(Boolean))].slice(0, 3)

const DEFAULT_ANSWERS = {
  cities: ['Cairo', 'Luxor'],
  // places she types herself: the list above is a shortcut, not the limit
  customPlaces: [],
  start: '',
  end: '',
  currency: 'USD',
  budget: 'Moderate',
  travellers: 2,
  // no interests are pre-ticked: a trip built around archaeology nobody asked
  // for is exactly the complaint this answers
  interests: [],
  who: '',
  visitor: '',
  country: '',
  budgetLevel: 'mid',
  tripKind: '',
  govs: [],
  food: '',
  firstVisit: '',
  pace: '',
  mobility: '',
  transport: '',
  earlyBird: '',
}

function OptionButton({ option, selected, onClick, multi }) {
  const selectedForeground = 'text-on-primary dark:text-dark-on-primary-container'
  const defaultForeground = 'text-on-surface-variant dark:text-dark-on-surface-variant'

  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={
        selected
          ? 'flex items-start gap-gutter-sm rounded-lg border-2 border-primary dark:border-dark-primary bg-primary dark:bg-dark-primary-container p-gutter-md text-left transition-colors duration-state-change'
          : 'flex items-start gap-gutter-sm rounded-lg border border-outline-variant dark:border-dark-outline-variant bg-surface-container-lowest dark:bg-dark-surface-container-lowest p-gutter-md text-left transition-colors duration-state-change hover:border-primary dark:hover:border-dark-primary'
      }
    >
      <span className={`msym mt-0.5 text-[18px] ${selected ? selectedForeground : defaultForeground}`}>{selected ? (multi ? 'check_box' : 'radio_button_checked') : multi ? 'check_box_outline_blank' : 'radio_button_unchecked'}</span>
      <span>
        <span className={`block font-label text-label-lg ${selected ? 'text-on-primary dark:text-dark-on-primary-container' : 'text-on-surface dark:text-dark-on-surface'}`}>{option.label}</span>
        {option.note && <span className={`mt-0.5 block font-body text-body-sm ${selected ? 'text-on-primary/80 dark:text-dark-on-primary-container/80' : 'text-on-surface-variant dark:text-dark-on-surface-variant'}`}>{option.note}</span>}
      </span>
    </button>
  )
}

function Question({ q, answers, setAnswer }) {
  const options = q.options
  const value = answers[q.id]
  const isMulti = q.type === 'multi'
  const toggle = (option) => {
    if (!isMulti) return setAnswer(q.id, option.value)
    const list = Array.isArray(value) ? value : []
    if (list.includes(option.value)) return setAnswer(q.id, list.filter((v) => v !== option.value))
    if (q.max && list.length >= q.max) return
    setAnswer(q.id, [...list, option.value])
  }
  return (
    <div>
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <span className="block font-label text-label-lg text-on-surface dark:text-dark-on-surface">{q.label}</span>
        {isMulti && <span className="font-label text-label-md text-on-surface-variant dark:text-dark-on-surface-variant">{Array.isArray(value) ? value.length : 0} of {q.max} picked</span>}
      </div>
      {q.hint && <p className="mt-1 font-body text-body-sm text-on-surface-variant dark:text-dark-on-surface-variant">{q.hint}</p>}
      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        {options.map((option) => (
          <OptionButton
            key={option.value}
            option={option}
            multi={isMulti}
            selected={isMulti ? (Array.isArray(value) && value.includes(option.value)) : value === option.value}
            onClick={() => toggle(option)}
          />
        ))}
      </div>
    </div>
  )
}

export default function AllPlanner({ user, onNavigate, onNotify, theme, onThemeChange, onRequireLogin }) {
  const navigate = useNavigate()
  const [step, setStep] = useState(1)
  // The wizard opens on the answers the traveller gave last time, so coming
  // back through "Change the answers" edits the trip instead of starting over
  // on the default cities.
  const [params] = useSearchParams()
  const [answers, setAnswers] = useState(() => {
    // Only the link that "Change the answers" builds carries the answers over.
    // A plain visit or a reload starts a clean wizard: coming back to the page
    // is how she starts a new trip.
    let fromLink = null
    try {
      const raw = params.get('a')
      if (raw) fromLink = JSON.parse(raw)
    } catch {
      fromLink = null
    }
    return { ...DEFAULT_ANSWERS, ...(fromLink && typeof fromLink === 'object' ? fromLink : {}) }
  })
  const [error, setError] = useState('')
  const [working, setWorking] = useState(false)
  const [waking, setWaking] = useState(false)

  const requireLogin = () => {
    if (user) return true
    onRequireLogin()
    return false
  }
  const set = (key, value) => {
    if (!requireLogin()) return
    setAnswers((prev) => ({ ...prev, [key]: value }))
  }
  // Changing where you want to go has to change the governorates too, otherwise
  // the plan keeps going to the cities picked on the first pass through here.
  const toggleCity = (city) => {
    if (!requireLogin()) return
    setAnswers((prev) => {
      if (!prev.cities.includes(city) && prev.cities.length >= 3) return prev
      const cities = prev.cities.includes(city) ? prev.cities.filter((item) => item !== city) : [...prev.cities, city]
      return { ...prev, cities, govs: govsFromCities(cities) }
    })
  }
  const toggleInterest = (item) => {
    if (!requireLogin()) return
    setAnswers((prev) => ({ ...prev, interests: prev.interests.includes(item) ? prev.interests.filter((value) => value !== item) : [...prev.interests, item] }))
  }

  // A destination that is not on the chips: she types it, it goes in the plan.
  const [typed, setTyped] = useState('')
  const addTyped = () => {
    if (!requireLogin()) return
    const name = typed.trim().replace(/\s+/g, ' ')
    if (name.length < 2) return setError('Please type a city or place name with at least 2 characters.')
    const known = cityOptions.find((city) => city.toLowerCase() === name.toLowerCase())
    if (known) {
      setTyped('')
      if (!answers.cities.includes(known)) toggleCity(known)
      return
    }
    if ((answers.customPlaces || []).some((item) => item.toLowerCase() === name.toLowerCase())) {
      setTyped('')
      return
    }
    if ((answers.customPlaces || []).length >= 4) return setError('You can add up to 4 custom places. Remove one before adding another.')
    setError('')
    setTyped('')
    setAnswers((prev) => ({ ...prev, customPlaces: [...(prev.customPlaces || []), name] }))
  }
  const removeTyped = (name) => {
    if (!requireLogin()) return
    setAnswers((prev) => ({ ...prev, customPlaces: (prev.customPlaces || []).filter((item) => item !== name) }))
  }

  const checkStep = () => {
    if (step === 1) {
      if (!answers.cities.length && !(answers.customPlaces || []).length) return 'Pick at least one city, or type where you want to go.'
      if (!answers.start || !answers.end) return 'Choose your start and end dates.'
      if (answers.end < answers.start) return 'End date must be after start date.'
    }
    if (step === 2 && answers.visitor === 'foreign' && !answers.country) return 'Choose the country you are visiting from.'
    const missing = questionsFor(step).find((q) => q.required && !answers[q.id])
    if (missing) return `Answer "${missing.label}" to carry on.`
    return ''
  }

  const next = async () => {
    if (!requireLogin()) return
    const problem = checkStep()
    if (problem) return setError(problem)
    setError('')
    if (step < 4) {
      // carry the budget picked on the first screen into the level question,
      // unless the traveller has already changed it themselves
      if (step === 1) set('govs', govsFromCities(answers.cities))
      setStep(step + 1)
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    setWorking(true)
    setWaking(false)
    const priced = { ...answers, currency: money(answers).currency }
    saveAnswers(priced)
    const plan = await requestPlan(priced, () => setWaking(true))
    savePlan(plan)
    setWaking(false)
    setWorking(false)
    navigate('/planner/itinerary')
  }

  const back = () => {
    setError('')
    if (step === 1) return navigate('/')
    setStep(step - 1)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="flex min-h-screen flex-col bg-surface dark:bg-dark-surface">
      <Navbar activePage="ai-planner" onNavigate={onNavigate} onOpenAuth={onNavigate} isLoggedIn={Boolean(user)} user={user} theme={theme} onThemeChange={onThemeChange} />
      {/* the planner's own styles are scoped to the page body, so the
          shared navbar and footer keep the site-wide look */}
      <div className="guider-planner flex-1">
      <PageHero
        eyebrow="Guider AI Assistant"
        title="Let’s Plan Your Next Adventure"
        subtitle="Tell us what you love, where you want to go, and how you like to travel. Our AI will create a personalized itinerary just for you."
        image="img/hero-nile-v2.jpg"
      />

      <section className="container-page py-10">

        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <Stepper steps={STEPS.map((s) => s.title)} current={step} />
          <span className="font-label text-label-md text-on-surface-variant dark:text-dark-on-surface-variant">Step {step} of 4</span>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
          <div className="card p-gutter-lg md:p-gutter-xl" id="preferences">
            {step === 1 && (
              <>
                <h1 className="font-headline text-headline-md text-on-surface dark:text-dark-on-surface">Trip Preferences</h1>
                <p className="mt-1 font-body text-body-md text-on-surface-variant dark:text-dark-on-surface-variant">Complete your preferences below to generate a tailored day-by-day itinerary.</p>

                <div className="mt-6">
                  <span className="mb-1 block font-label text-label-lg text-on-surface dark:text-dark-on-surface">Where do you want to go? <span className="text-error dark:text-dark-error">*</span></span>
                  <div className="flex flex-wrap gap-2">
                    {cityOptions.map((city) => (
                      <button
                        key={city}
                        type="button"
                        onClick={() => toggleCity(city)}
                        aria-pressed={answers.cities.includes(city)}
                        className={answers.cities.includes(city) ? 'btn-primary city-option-selected px-3 py-1.5 font-label text-label-md' : 'btn-outline px-3 py-1.5 font-label text-label-md'}
                      >
                        {answers.cities.includes(city) ? <span className="msym text-[14px]">check</span> : <span className="msym text-[14px]">add</span>}
                        {city}
                      </button>
                    ))}
                  </div>
                  <p className="mt-2 font-body text-body-sm text-on-surface-variant dark:text-dark-on-surface-variant">Selected cities: {answers.cities.join(', ') || 'none yet'} · up to three</p>

                  <div className="mt-4 rounded-lg border border-dashed border-outline-variant dark:border-dark-outline-variant bg-surface-container-low dark:bg-dark-surface-container-low p-gutter-md">
                    <label htmlFor="typed-place" className="block font-label text-label-md text-on-surface dark:text-dark-on-surface">
                      Not on the list? Type any city, village or place and the plan will be built around it.
                    </label>
                    <div className="mt-2 flex gap-2">
                      <input
                        id="typed-place"
                        type="text"
                        value={typed}
                        maxLength={60}
                        placeholder="e.g. Marsa Alam, Tunis village, Wadi el-Hitan"
                        onFocus={requireLogin}
                        onChange={(event) => {
                          if (requireLogin()) setTyped(event.target.value)
                        }}
                        onKeyDown={(event) => {
                          if (event.key === 'Enter') {
                            event.preventDefault()
                            addTyped()
                          }
                        }}
                        className="input py-2"
                      />
                      <button type="button" onClick={addTyped} className="btn-outline whitespace-nowrap px-gutter-md py-2 font-label text-label-md">
                        <span className="msym text-[16px]">add</span> Add
                      </button>
                    </div>
                    {(answers.customPlaces || []).length > 0 && (
                      <div className="mt-2 flex flex-wrap gap-2">
                        {(answers.customPlaces || []).map((place) => (
                          <span key={place} className="flex items-center gap-1 rounded-full bg-primary-container dark:bg-dark-primary-container px-3 py-1 font-label text-label-md text-primary dark:text-dark-on-primary-container">
                            <span className="msym text-[14px]">push_pin</span>
                            {place}
                            <button type="button" onClick={() => removeTyped(place)} aria-label={`Remove ${place}`} className="msym text-[14px] text-ink-soft hover:text-danger">close</button>
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <Field label="Start Date" required>
                    <input type="date" value={answers.start} onChange={(event) => set('start', event.target.value)} onFocus={requireLogin} className="input py-2" />
                  </Field>
                  <Field label="End Date" required>
                    <input type="date" value={answers.end} onChange={(event) => set('end', event.target.value)} onFocus={requireLogin} className="input py-2" />
                  </Field>
                </div>

                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <Field label="Estimated Budget">
                    <div className="flex gap-2">
                      <select
                    value={answers.budget}
                    onChange={(event) => {
                      if (!requireLogin()) return
                      setAnswers((prev) => ({ ...prev, budget: event.target.value, budgetLevel: BUDGET_TO_LEVEL[event.target.value] || 'mid' }))
                    }}
                    onFocus={requireLogin}
                    className="input py-2"
                  >
                        <option>Budget</option>
                        <option>Moderate</option>
                        <option>Comfort</option>
                        <option>Luxury</option>
                      </select>
                    </div>
                  </Field>
                  <Field label="Who’s joining the trip?">
                    <div className="flex items-center gap-3">
                      <button type="button" onClick={() => set('travellers', Math.max(1, answers.travellers - 1))} className="h-9 w-9 rounded-full border border-outline text-lg font-bold text-primary-ink">-</button>
                      <span className="w-8 text-center text-sm font-bold text-primary-ink">{answers.travellers}</span>
                      <button type="button" onClick={() => set('travellers', Math.min(12, answers.travellers + 1))} className="h-9 w-9 rounded-full border border-outline text-lg font-bold text-primary-ink">+</button>
                    </div>
                  </Field>
                </div>

                <div className="mt-6">
                  <span className="mb-1 block text-sm font-semibold text-primary-ink">What are you interested in?</span>
                  <div className="flex flex-wrap gap-2">
                    {interests.map((item) => (
                      <button
                        key={item}
                        type="button"
                        onClick={() => toggleInterest(item)}
                        aria-pressed={answers.interests.includes(item)}
                        className={
                          answers.interests.includes(item)
                            ? 'rounded-full border border-primary dark:border-dark-primary bg-primary dark:bg-brand-sky px-3 py-1.5 text-xs font-bold text-on-primary dark:text-dark-on-primary'
                            : 'rounded-full border border-outline px-3 py-1.5 text-xs font-semibold text-ink-soft'
                        }
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}

            {step > 1 && (
              <>
                <h1 className="font-headline text-headline-md text-on-surface dark:text-dark-on-surface">{STEPS[step - 1].title}</h1>
                <p className="mt-1 font-body text-body-md text-on-surface-variant dark:text-dark-on-surface-variant">{STEPS[step - 1].blurb}</p>
                <div className="mt-6 flex flex-col gap-6">
                  {questionsFor(step).map((q) => (
                    <Question key={q.id} q={q} answers={answers} setAnswer={set} />
                  ))}
                  {step === 2 && answers.visitor === 'foreign' && (
                    <Field label="Which country are you visiting from?" required>
                      <select
                        value={answers.country}
                        onChange={(event) => set('country', event.target.value)}
                        onFocus={requireLogin}
                        className="input py-2"
                      >
                        <option value="">Choose a country</option>
                        {COUNTRIES.map((country) => (
                          <option key={country.code} value={country.code}>
                            {country.name} · {country.currency}
                          </option>
                        ))}
                      </select>
                    </Field>
                  )}
                </div>
              </>
            )}

            {error && (
              <p className="mt-4 flex items-center gap-1 font-label text-label-lg text-error dark:text-dark-error">
                <span className="msym text-[16px]">error</span> {error}
              </p>
            )}

            <div className="mt-6 flex flex-wrap items-center gap-2">
              <button type="button" onClick={back} className="btn-outline" disabled={working}>
                <span className="msym text-[18px]">arrow_back</span> Back
              </button>
              <button type="button" onClick={next} className="btn-primary flex-1 justify-center sm:flex-none" disabled={working}>
                {working ? (
                  <>
                    <span className="msym animate-spin text-[18px]">progress_activity</span> {waking ? 'Waking the AI, up to a minute…' : 'Building your plan…'}
                  </>
                ) : step < 4 ? (
                  <>
                    Continue <span className="msym text-[18px]">arrow_forward</span>
                  </>
                ) : (
                  <>
                    <span className="msym text-[18px]">auto_awesome</span> Generate My Trip
                  </>
                )}
              </button>
            </div>
          </div>

          <aside className="card h-fit p-gutter-lg">
            <h3 className="font-headline text-title-md text-on-surface dark:text-dark-on-surface">How it works</h3>
            <ol className="mt-3 space-y-3 font-body text-body-md text-on-surface-variant dark:text-dark-on-surface-variant">
              <li className="flex gap-2"><span className="msym text-[18px] text-secondary dark:text-dark-secondary">looks_one</span>Pick your cities, dates and interests.</li>
              <li className="flex gap-2"><span className="msym text-[18px] text-secondary dark:text-dark-secondary">looks_two</span>Four short screens about the group, the budget and the pace.</li>
              <li className="flex gap-2"><span className="msym text-[18px] text-secondary dark:text-dark-secondary">looks_3</span>Get a day-by-day itinerary with an estimated budget, then change anything you like.</li>
            </ol>
            <p className="mt-4 rounded-lg bg-surface-container-low dark:bg-dark-surface-container-low p-gutter-md font-body text-body-sm text-on-surface-variant dark:text-dark-on-surface-variant">Budget figures are estimates, not confirmed prices.</p>
          </aside>
        </div>
      </section>
      </div>
      <Footer onNavigate={onNavigate} onExploreCategory={() => onNavigate('explore')} onNotify={onNotify} />
    </div>
  )
}
