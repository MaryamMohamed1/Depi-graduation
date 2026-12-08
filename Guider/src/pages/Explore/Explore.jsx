import { useMemo, useState } from "react";
import Navbar from "../../components/Navbar.jsx";
import Footer from "../../components/Footer.jsx";
import {
  governorates,
  quickVibes,
  exploreCategories,
} from "../../data/places.js";

// The six curated cards shown in the design.
// `vibes` and `category` decide which filters show each card.
const places = [
  {
    id: "alexandria-library",
    name: "Alexandria Library",
    city: "Alexandria, Mediterranean",
    region: "Alexandria & Coast",
    category: "Pharaonic & Islamic",
    vibes: ["Ancient History"],
    badge: {
      label: "Cultural Landmark",
      tone: "dark",
      icon: "account_balance",
    },
    rating: 4.8,
    reviews: "12k",
    image: "img/place-marsa-alam.jpg",
    description:
      "World-renowned modern architectural revival of the historic ancient library.",
    metaLabel: "Entry Ticket",
    price: "$10 Entry",
  },
  {
    id: "siwa-oasis",
    name: "Siwa Oasis & Salt Lakes",
    city: "Siwa Oasis, Western Desert",
    region: "Siwa Oasis & Matrouh",
    category: "Hidden Gems",
    vibes: ["Hidden Gems Only", "Eco & Healing"],
    badge: { label: "Hidden Gem", tone: "gold", icon: "diamond" },
    rating: 4.9,
    reviews: "8k",
    image: "img/gem-siwa.jpg",
    description:
      "Tranquil desert sanctuary famous for hypersaline turquoise hot springs and starlit camps.",
    metaLabel: "Experience",
    price: "Eco-Tour from $45",
  },
  {
    id: "dahab-blue-hole",
    name: "Dahab Coast & Blue Hole",
    city: "Dahab, South Sinai",
    region: "South Sinai (Dahab/Sharm)",
    category: "Beaches & Diving",
    vibes: ["Red Sea & Beaches"],
    badge: { label: "Top Red Sea", tone: "teal", icon: "waves" },
    rating: 4.7,
    reviews: "7k",
    image: "img/gem-dahab.jpg",
    description:
      "Bohemian coastal haven celebrated worldwide for world-class scuba diving and coral reefs.",
    metaLabel: "Diving & Shore",
    price: "Free / Dive $15",
  },
  {
    id: "aswan-high-dam",
    name: "Aswan High Dam & Lake Nasser",
    city: "Aswan, Upper Egypt",
    region: "Aswan & Nubia",
    category: "Nile & Feluccas",
    vibes: [],
    badge: { label: "Nile Experience", tone: "dark", icon: "sailing" },
    rating: 4.6,
    reviews: "6k",
    image: "img/gem-nubian.jpg",
    description:
      "Spectacular modern engineering holding back the mighty Nile, beside the vast Lake Nasser.",
    metaLabel: "Boat Cruise",
    price: "Boat Trip $20",
  },
  {
    id: "wadi-el-rayan",
    name: "Wadi El Rayan Waterfalls",
    city: "Fayoum Oasis",
    region: "Fayoum Oasis",
    category: "Boutique Ecolodges",
    vibes: ["Eco & Healing"],
    badge: { label: "Natural Wonder", tone: "gold", icon: "water_drop" },
    rating: 4.8,
    reviews: "4.2k",
    image: "img/gem-fayoum.jpg",
    description:
      "Egypt's only natural waterfalls, flowing between desert lakes and framed by sand dunes.",
    metaLabel: "Day Trip",
    price: "Day Trip $35",
  },
  {
    id: "historic-cairo-souks",
    name: "Historic Cairo & Souks",
    city: "Old Cairo, Al-Muizz",
    region: "Cairo & Giza",
    category: "Artisans & Souks",
    vibes: ["Authentic Food", "Ancient History"],
    badge: { label: "Heritage Souk", tone: "dark", icon: "storefront" },
    rating: 4.9,
    reviews: "15k",
    image: "img/place-islamic-cairo.jpg",
    description:
      "Labyrinth of 14th-century artisan stalls, aromatic spice bazaars, and hand-hammered brass.",
    metaLabel: "Walking Tour",
    price: "Free / Guided $25",
  },
];

const vibeIcon = {
  "All Vibes": "✨",
  "Hidden Gems Only": "💎",
  "Ancient History": "🏛️",
  "Eco & Healing": "🌿",
  "Authentic Food": "🏺",
  "Red Sea & Beaches": "🌊",
};

const badgeTone = {
  dark: "bg-deep/90 text-white",
  gold: "bg-gold text-primary-ink",
  teal: "bg-teal text-white",
};

const sortOptions = ["Recommended", "Highest rated"];
const priceRanges = [
  { label: "Free Entry", count: 32, checked: true },
  { label: "$1 - $50", count: 64, checked: true },
  { label: "$50 - $100", count: 21, checked: false },
  { label: "$100+ Premium", count: 11, checked: false },
];
const travelerStyles = ["Solo", "Couples", "Family-Friendly", "Guided Tour"];

// One destination card, styled like the design.
function ExploreCard({ place }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-muted2 bg-card shadow-card transition hover:shadow-hover">
      <div className="relative h-44 overflow-hidden">
        <img
          src={place.image}
          alt={place.name}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <span
          className={
            "absolute left-3 top-3 flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold " +
            badgeTone[place.badge.tone]
          }
        >
          <span className="msym text-[14px]">{place.badge.icon}</span>
          {place.badge.label}
        </span>
        <button
          className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-ink-soft hover:text-primary"
          aria-label="Save"
        >
          <span className="msym text-[18px]">favorite</span>
        </button>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-center justify-between text-xs text-ink-soft">
          <span className="flex items-center gap-1">
            <span className="msym text-[14px] text-primary">location_on</span>
            {place.city}
          </span>
          <span className="flex items-center gap-1 font-semibold text-ink">
            <span className="msym msym-fill text-[14px] text-gold">star</span>
            {place.rating}
            <span className="font-normal text-ink-muted">
              ({place.reviews})
            </span>
          </span>
        </div>

        <h3 className="mt-2 text-[17px] font-extrabold leading-snug text-primary-ink">
          {place.name}
        </h3>
        <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-ink-soft">
          {place.description}
        </p>

        <div className="mt-auto flex items-end justify-between gap-3 border-t border-muted2 pt-3 mt-4">
          <div>
            <p className="eyebrow text-ink-muted">{place.metaLabel}</p>
            <p className="mt-0.5 text-sm font-bold text-ink">{place.price}</p>
          </div>
          <button className="btn-outline whitespace-nowrap px-3 py-1.5 text-xs">
            <span className="msym text-[14px]">add</span> Add to AI Trip
          </button>
        </div>
      </div>
    </article>
  );
}

// Explore directory: hero search, quick vibes, filter sidebar, results grid.
export default function Explore() {
  const [query, setQuery] = useState("");
  const [region, setRegion] = useState("All Governorates");
  const [vibe, setVibe] = useState("All Vibes");
  const [category, setCategory] = useState("All Categories");
  const [sort, setSort] = useState("Recommended");
  const [view, setView] = useState("grid");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const matches = places.filter(
      (p) =>
        (!q ||
          p.name.toLowerCase().includes(q) ||
          p.city.toLowerCase().includes(q)) &&
        (region === "All Governorates" || p.region === region) &&
        (vibe === "All Vibes" || p.vibes.includes(vibe)) &&
        (category === "All Categories" || p.category === category),
    );
    return sort === "Highest rated"
      ? [...matches].sort((a, b) => b.rating - a.rating)
      : matches;
  }, [query, region, vibe, category, sort]);

  const total = exploreCategories[0].count;
  const filtersActive =
    query ||
    region !== "All Governorates" ||
    vibe !== "All Vibes" ||
    category !== "All Categories";

  function resetAll() {
    setQuery("");
    setRegion("All Governorates");
    setVibe("All Vibes");
    setCategory("All Categories");
  }

  return (
    <div className="min-h-screen bg-surface">
      <Navbar />

      {/* ---------- HERO ---------- */}
      <section className="container-page pt-6">
        <div className="relative overflow-hidden rounded-[28px] px-8 py-12 md:px-12 md:py-14">
          <img
            src="img/hero-cairo.jpg"
            alt="Historic Cairo skyline at golden hour"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-deep/90 via-deep/70 to-deep/40" />

          <div className="relative">
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-deep/30 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.08em] text-gold">
              <span className="msym msym-fill text-[14px]">star</span>
              Egyptian Destinations Directory
            </span>
            <h1 className="mt-5 text-5xl font-extrabold leading-[1.02] tracking-tight text-white md:text-7xl">
              Explore Egypt
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-primary-container md:text-lg">
              Find the best places, from iconic ancient wonders to tranquil
              oases, coastal coral reefs, and authentic local experiences.
            </p>

            {/* Search strip */}
            <form
              onSubmit={(e) => e.preventDefault()}
              className="mt-8 flex max-w-4xl flex-col gap-2 rounded-3xl bg-muted/95 p-2 shadow-hover md:flex-row md:items-center md:rounded-full"
            >
              <label className="flex min-w-0 flex-[1.6] items-center gap-3 px-4 py-2">
                <span className="msym text-ink-muted">search</span>
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search places, ancient temples, beaches, or food..."
                  className="w-full bg-transparent text-sm text-ink placeholder:text-ink-muted focus:outline-none"
                />
              </label>

              <div className="hidden h-8 w-px bg-outline/60 md:block" />

              <label className="flex items-center gap-2 px-4 py-2">
                <span className="msym text-primary">location_on</span>
                <select
                  value={region}
                  onChange={(e) => setRegion(e.target.value)}
                  className="bg-transparent text-sm font-semibold text-ink focus:outline-none"
                >
                  {governorates.map((g) => (
                    <option key={g} value={g}>
                      {g}
                    </option>
                  ))}
                </select>
              </label>

              <button
                type="submit"
                className="btn-primary justify-center md:px-7"
              >
                <span className="msym text-[18px]">search</span> Search
              </button>
            </form>

            {/* Quick vibes */}
            <div className="mt-5 flex max-w-4xl flex-wrap items-center gap-2">
              <span className="mr-1 shrink-0 text-xs font-semibold text-white/80">
                Quick Vibes:
              </span>
              {quickVibes.map((v) => (
                <button
                  key={v}
                  onClick={() => setVibe(v)}
                  aria-pressed={vibe === v}
                  className={
                    "shrink-0 whitespace-nowrap rounded-full border px-4 py-1.5 text-xs font-semibold transition " +
                    (vibe === v
                      ? "border-primary bg-primary text-white"
                      : "border-white/25 bg-white/15 text-white backdrop-blur hover:bg-white/25")
                  }
                >
                  {vibeIcon[v]} {v}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------- RESULTS ---------- */}
      <section className="container-page mt-8 grid gap-6 lg:grid-cols-[260px_1fr]">
        {/* Sidebar */}
        <aside className="card h-fit space-y-6 p-5 lg:sticky lg:top-24">
          <div>
            <div className="flex items-center justify-between">
              <h2 className="flex items-center gap-2 text-lg font-extrabold text-primary-ink">
                <span className="msym text-primary">tune</span> Categories
              </h2>
              <button
                onClick={resetAll}
                className="text-xs font-semibold text-primary hover:text-primary-ink"
              >
                Reset All
              </button>
            </div>
            <ul className="mt-4 space-y-1">
              {exploreCategories.map((cat) => {
                const active = category === cat.label;
                return (
                  <li key={cat.label}>
                    <button
                      onClick={() => setCategory(cat.label)}
                      aria-pressed={active}
                      className={
                        "flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm font-semibold transition " +
                        (active
                          ? "bg-primary-container/50 text-primary-ink"
                          : "text-ink-soft hover:bg-muted")
                      }
                    >
                      <span className="flex items-center gap-3">
                        <span
                          className={
                            "msym text-[18px] " +
                            (active ? "text-primary" : "text-ink-muted")
                          }
                        >
                          {cat.icon}
                        </span>
                        {cat.label}
                        {cat.label === "Hidden Gems" && (
                          <span className="rounded-full bg-gold px-1.5 py-0.5 text-[9px] font-bold uppercase text-primary-ink">
                            New
                          </span>
                        )}
                      </span>
                      <span className="text-[11px] font-bold text-ink-soft">
                        {cat.count}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="border-t border-muted2 pt-5">
            <h3 className="text-sm font-extrabold text-primary-ink">
              Price Range
            </h3>
            <ul className="mt-3 space-y-2.5">
              {priceRanges.map((r) => (
                <li key={r.label}>
                  <label className="flex cursor-pointer items-center justify-between text-sm text-ink-soft">
                    <span className="flex items-center gap-2.5">
                      <input
                        type="checkbox"
                        defaultChecked={r.checked}
                        className="h-4 w-4 accent-primary"
                      />
                      {r.label}
                    </span>
                    <span className="text-[11px] text-ink-muted">
                      ({r.count})
                    </span>
                  </label>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-muted2 pt-5">
            <h3 className="text-sm font-extrabold text-primary-ink">
              Traveler Style
            </h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {travelerStyles.map((s) => (
                <button
                  key={s}
                  className={
                    "rounded-full border px-3 py-1.5 text-xs font-semibold transition " +
                    (s === "Couples"
                      ? "border-primary bg-primary-container/50 text-primary-ink"
                      : "border-muted2 bg-card text-ink-soft hover:border-primary")
                  }
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* AI concierge promo */}
          <div className="rounded-xl bg-gradient-to-br from-primary to-deep p-4 text-white">
            <p className="eyebrow flex items-center gap-1.5 text-gold">
              <span className="msym text-[14px]">auto_awesome</span> AI Egypt
              Concierge
            </p>
            <p className="mt-2 text-xs leading-relaxed text-white/80">
              Want a custom 5-day itinerary based on your budget &amp; travel
              dates?
            </p>
            <button className="mt-3 w-full rounded-full bg-white px-4 py-2 text-xs font-bold text-primary-ink hover:bg-primary-container">
              Generate Plan Free →
            </button>
          </div>
        </aside>

        {/* Results column */}
        <div className="min-w-0">
          <div className="flex flex-col gap-4 border-b border-muted2 pb-5 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap items-center gap-3">
              <h2 className="text-xl font-extrabold text-primary-ink md:text-2xl">
                Showing <span className="text-teal">{results.length}</span> of{" "}
                {total} curated destinations
              </h2>
              {region !== "All Governorates" && (
                <button
                  onClick={() => setRegion("All Governorates")}
                  className="flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary-container/40 px-3 py-1 text-xs font-semibold text-primary-ink hover:bg-primary-container"
                >
                  {region}
                  <span className="msym text-[14px]">close</span>
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <label className="flex items-center gap-2 rounded-full border border-muted2 bg-card px-4 py-2 text-sm">
                <span className="text-ink-muted">Sort:</span>
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                  className="bg-transparent font-semibold text-ink focus:outline-none"
                >
                  {sortOptions.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </label>

              <div className="flex items-center gap-1 rounded-full bg-muted p-1 text-sm font-semibold">
                <button
                  onClick={() => setView("grid")}
                  aria-pressed={view === "grid"}
                  className={
                    "flex items-center gap-1.5 rounded-full px-3 py-1.5 " +
                    (view === "grid"
                      ? "bg-card text-primary-ink shadow-card"
                      : "text-ink-soft")
                  }
                >
                  <span className="msym text-[16px]">grid_view</span> Grid
                </button>
                <button
                  onClick={() => setView("map")}
                  aria-pressed={view === "map"}
                  className={
                    "flex items-center gap-1.5 rounded-full px-3 py-1.5 " +
                    (view === "map"
                      ? "bg-card text-primary-ink shadow-card"
                      : "text-ink-soft")
                  }
                >
                  <span className="msym text-[16px]">map</span> Map View
                </button>
              </div>
            </div>
          </div>

          {view === "map" ? (
            <div className="card mt-6 flex flex-col items-center gap-2 p-10 text-center">
              <span className="msym text-4xl text-ink-muted">map</span>
              <h3 className="font-bold text-primary-ink">
                Map view is coming soon
              </h3>
              <p className="max-w-sm text-sm text-ink-soft">
                Switch back to Grid to browse the destinations.
              </p>
            </div>
          ) : results.length > 0 ? (
            <div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {results.map((place) => (
                <ExploreCard key={place.id} place={place} />
              ))}
            </div>
          ) : (
            <div className="card mt-6 flex flex-col items-center gap-3 p-10 text-center">
              <span className="msym text-4xl text-ink-muted">
                travel_explore
              </span>
              <h3 className="text-lg font-bold text-primary-ink">
                No places match these filters
              </h3>
              <p className="max-w-sm text-sm text-ink-soft">
                Try a different vibe, governorate, or category.
              </p>
              {filtersActive && (
                <button onClick={resetAll} className="btn-outline mt-2">
                  Reset filters
                </button>
              )}
            </div>
          )}

          {/* Footer of the results: count and pager */}
          <div className="mt-10 flex flex-col gap-4 border-t border-muted2 pt-6 md:flex-row md:items-center md:justify-between">
            <p className="text-xs text-ink-soft">
              Showing{" "}
              <span className="font-bold text-ink">1 – {results.length}</span>{" "}
              of {total} verified Egyptian spots
            </p>
            <nav
              className="flex items-center gap-2 text-sm font-semibold"
              aria-label="Pages"
            >
              <button
                className="rounded-full border border-muted2 px-4 py-2 text-ink-muted"
                disabled
              >
                Previous
              </button>
              <button className="h-9 w-9 rounded-full bg-primary text-white">
                1
              </button>
              {[2, 3].map((n) => (
                <button
                  key={n}
                  className="h-9 w-9 rounded-full text-ink-soft hover:bg-muted"
                >
                  {n}
                </button>
              ))}
              <span className="px-1 text-ink-muted">…</span>
              <button className="h-9 w-9 rounded-full text-ink-soft hover:bg-muted">
                22
              </button>
              <button className="rounded-full border border-primary px-4 py-2 text-primary hover:bg-primary-container/40">
                Next →
              </button>
            </nav>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
