import { Link } from 'react-router-dom'
import { BUILD } from '../lib/version.js'

const columns = [
  {
    title: 'Highlights',
    links: ['Iconic Pyramids', 'Oasis Safaris', 'AI Trip Planner', 'Authentic Experiences'],
  },
  {
    title: 'Experiences',
    links: ['Nile Private Felucca', 'Nubian Culture & Cuisine', 'Bedouin Mountain Dinners', 'Certified Egyptologist Guides'],
  },
  {
    title: 'Support & Vision',
    links: ['Egypt Vision 2030', 'Eco-Tourism Standards', 'Emergency Helplines', 'Privacy & Terms'],
  },
]

// Footer with the newsletter box and the link columns from the design.
export default function Footer() {
  return (
    <footer className="mt-20 bg-footer text-white">
      <div className="container-page py-14">
        {/* Newsletter */}
        <div className="flex flex-col gap-6 border-b border-white/10 pb-10 md:flex-row md:items-center md:justify-between">
          <div>
            <h3 className="text-2xl font-extrabold">Stay Updated</h3>
            <p className="mt-1 max-w-md text-sm text-white/70">
              Get secret itinerary drops, seasonal Nile discounts, and local festival invites directly.
            </p>
          </div>
          <form className="flex w-full max-w-md items-center gap-2 rounded-full bg-white/10 p-1.5">
            <input
              type="email"
              placeholder="Your email address"
              className="w-full bg-transparent px-4 py-2 text-sm text-white placeholder:text-white/50 focus:outline-none"
            />
            <button className="rounded-full bg-primary-container px-5 py-2 text-sm font-bold text-primary-ink">
              Subscribe
            </button>
          </form>
        </div>

        <div className="grid gap-10 py-10 md:grid-cols-4">
          <div>
            <img src="img/logo-lockup-white.png" alt="Guider" className="h-16 w-auto" />
            <p className="mt-4 text-sm leading-relaxed text-white/70">
              Discover Beyond the Known. Empowering sustainable exploration and smart itineraries across Egypt's
              iconic treasures and community gems.
            </p>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="eyebrow text-primary-container">{col.title}</h4>
              <ul className="mt-4 space-y-2 text-sm text-white/70">
                {col.links.map((item) => (
                  <li key={item}>
                    <Link to="/home" className="hover:text-white">
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-white/50 md:flex-row md:items-center md:justify-between">
          <span className="order-last text-white/35 md:order-none">Build {BUILD}</span>
          <p>© 2026 Guider. All rights reserved. Built for modern travelers in Egypt.</p>
          <p>Official Smart Tourism Partner</p>
        </div>
      </div>
    </footer>
  )
}