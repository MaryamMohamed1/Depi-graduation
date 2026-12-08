import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../../components/Navbar.jsx'
import Footer from '../../components/Footer.jsx'
import SearchBar from '../../components/SearchBar.jsx'
import SectionHeader from '../../components/SectionHeader.jsx'
import PlaceCard from '../../components/PlaceCard.jsx'
import { categories, destinations, hiddenGems, heroSlides, planSteps } from '../../data/places.js'
import { isLoggedIn } from '../../lib/api.js'

export default function Home() {
  // Simple carousel: change the hero photo every 6 seconds.
  const [slide, setSlide] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setSlide((current) => (current + 1) % heroSlides.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="min-h-screen bg-surface">
      <Navbar />

      {/* ---------- HERO ---------- */}
      <section className="container-page pt-6">
        <div className="relative overflow-hidden rounded-[28px]">
          {heroSlides.map((item, index) => (
            <img
              key={item.place}
              src={item.image}
              alt={item.place}
              className={
                'h-[460px] w-full object-cover transition-opacity duration-1000 ' +
                (index === slide ? 'opacity-100' : 'absolute inset-0 opacity-0')
              }
            />
          ))}

          {/* dark gradient so the text stays readable */}
          <div className="absolute inset-0 bg-gradient-to-r from-deep/85 via-deep/55 to-deep/10" />

          {/* handwritten note, like the original design */}
          <span className="absolute right-8 top-8 hidden rotate-[-3deg] rounded-full bg-deep/70 px-4 py-1 font-script text-lg text-gold md:block">
            More than just tourist spots!
          </span>

          <div className="absolute inset-0 flex flex-col justify-center px-8 md:px-14">
            <span className="w-fit rounded-full bg-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-primary-container">
              Welcome to Guider
            </span>
            <h1 className="mt-4 max-w-2xl text-4xl font-extrabold leading-[1.05] text-white md:text-6xl">
              Discover Beyond <br />
              <span className="text-primary-container">the Known.</span>
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/80 md:text-base">
              Explore the most loved places and hidden gems across Egypt — from iconic landmarks to ancient local
              treasures.
            </p>

            <div className="mt-8">
              <SearchBar />
            </div>

            <div className="mt-6 flex items-center gap-3">
              {heroSlides.map((item, index) => (
                <button
                  key={item.place}
                  onClick={() => setSlide(index)}
                  aria-label={'Show ' + item.place}
                  className={
                    'h-2 rounded-full transition-all ' +
                    (index === slide ? 'w-6 bg-primary-container' : 'w-2 bg-white/50')
                  }
                />
              ))}
              <span className="ml-2 text-xs text-white/70">{heroSlides[slide].place}</span>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- CATEGORY CHIPS ---------- */}
      <section className="container-page mt-6">
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat.label}
              className="flex items-center gap-2 rounded-full border border-muted2 bg-card px-4 py-2 text-sm font-semibold text-ink-soft transition hover:border-primary hover:text-primary"
            >
              <span className="msym text-[18px] text-primary">{cat.icon}</span>
              {cat.label}
            </button>
          ))}
          <button className="flex items-center gap-2 rounded-full border border-muted2 bg-card px-4 py-2 text-sm font-semibold text-ink-soft">
            More <span className="msym text-[18px]">expand_more</span>
          </button>
        </div>
      </section>

      {/* ---------- POPULAR DESTINATIONS ---------- */}
      <section className="container-page mt-14">
        <SectionHeader
          icon="explore"
          title="Popular Destinations"
          subtitle="Discover Egypt's most iconic wonders and vibrant sights"
          to="/explore"
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {destinations.map((place) => (
            <PlaceCard key={place.id} place={place} />
          ))}
        </div>
      </section>

      {/* ---------- HIDDEN GEMS ---------- */}
      <section className="container-page mt-16">
        <SectionHeader
          icon="diamond"
          title="Hidden Gems"
          subtitle="Unseen Egypt. Authentic & unforgettable experiences off the beaten path."
          to="/hidden-gems"
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {hiddenGems.map((place) => (
            <PlaceCard key={place.id} place={place} />
          ))}
        </div>
      </section>

      {/* ---------- AI CONCIERGE ---------- */}
      <section className="container-page mt-16">
        <div className="grid overflow-hidden rounded-[28px] bg-deep text-white md:grid-cols-[1.1fr_0.9fr]">
          <div className="p-8 md:p-10">
            <span className="eyebrow text-primary-container">AI Concierge</span>
            <h2 className="mt-3 text-3xl font-extrabold">Plan Your Trip</h2>
            <p className="mt-2 max-w-sm text-sm text-white/70">
              Let our AI trip planner create your custom journey in Egypt!
            </p>

            <div className="mt-6 space-y-4">
              <label className="block">
                <span className="mb-1 block text-xs font-semibold text-white/60">Your Preferred Vibe / City</span>
                <select className="w-full rounded-lg bg-white/10 px-4 py-3 text-sm text-white focus:outline-none">
                  <option>Cairo &amp; Pyramids Highlights</option>
                  <option>Luxor &amp; Aswan Nile Cruise</option>
                  <option>Sinai Coastal &amp; Bedouin Trek</option>
                  <option>Siwa Oasis &amp; Salt Pools</option>
                </select>
              </label>

              <div className="grid grid-cols-2 gap-3">
                <label className="block">
                  <span className="mb-1 block text-xs font-semibold text-white/60">Budget Tier</span>
                  <select className="w-full rounded-lg bg-white/10 px-3 py-3 text-sm text-white focus:outline-none">
                    <option>Balanced ($$)</option>
                    <option>Backpacker ($)</option>
                    <option>Luxury / Private ($$$)</option>
                  </select>
                </label>
                <label className="block">
                  <span className="mb-1 block text-xs font-semibold text-white/60">Travelers</span>
                  <select className="w-full rounded-lg bg-white/10 px-3 py-3 text-sm text-white focus:outline-none">
                    <option>2 Travelers</option>
                    <option>Solo Adventurer</option>
                    <option>Family (3-5)</option>
                    <option>Group (6+)</option>
                  </select>
                </label>
              </div>

              <Link
                to={isLoggedIn() ? '/planner' : '/login'}
                className="btn-primary w-full justify-center bg-primary-container text-primary-ink hover:bg-card"
              >
                <span className="msym text-[18px]">auto_awesome</span> Plan My Trip
              </Link>
            </div>
          </div>

          <div className="bg-white/5 p-8 md:p-10">
            <div className="flex items-center justify-between">
              <span className="eyebrow text-white/60">Suggested 3-Day Outline</span>
              <span className="rounded-full bg-gold/20 px-3 py-1 text-xs font-bold text-gold">Est: $420 / pers</span>
            </div>
            <ul className="mt-5 space-y-4">
              {planSteps.map((step) => (
                <li key={step.day} className="flex gap-3">
                  <span className="flex h-8 w-8 flex-none items-center justify-center rounded-full bg-primary-container text-xs font-bold text-primary-ink">
                    {step.day}
                  </span>
                  <p className="pt-1.5 text-sm text-white/80">{step.title}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ---------- TESTIMONIAL ---------- */}
      <section className="container-page mt-16">
        <div className="rounded-[28px] border border-muted2 bg-card p-8 md:p-10">
          <span className="msym text-4xl text-primary">format_quote</span>
          <h2 className="mt-2 text-2xl font-extrabold text-primary-ink">What Our Travelers Say</h2>
          <div className="mt-4 flex gap-1 text-gold">
            {[1, 2, 3, 4, 5].map((star) => (
              <span key={star} className="msym msym-fill text-[18px]">
                star
              </span>
            ))}
          </div>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink-soft">
            "Guider helped me find amazing hidden spots in Egypt that no commercial agency offered. The Siwa salt lake
            camp was completely unforgettable!"
          </p>
          <div className="mt-6 flex items-center gap-3">
            <img src="img/testimonial-sarah.jpg" alt="Sarah Ahmed" className="h-11 w-11 rounded-full object-cover" />
            <div>
              <p className="text-sm font-bold text-primary-ink">Sarah Ahmed</p>
              <p className="text-xs text-ink-muted">Traveled to Siwa &amp; Dahab</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}