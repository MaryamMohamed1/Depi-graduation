const POINTS = [
  { icon: 'verified', title: 'Curated Travel Experiences', desc: 'Thoughtfully paced itineraries crafted by regional travel specialists.', tone: 'secondary' },
  { icon: 'explore', title: 'Discover Unique Destinations', desc: 'Reach hidden oases, coastal reefs, and historic quarters effortlessly.', tone: 'secondary' },
  { icon: 'auto_awesome', title: 'Personalized Travel', desc: 'Tailor group size, preferred dates, and special requests directly.', tone: 'accent' },
  { icon: 'event_available', title: 'Easy Booking Requests', desc: 'Submit a request in minutes with no upfront payment required.', tone: 'primary' },
];

const TONE = {
  secondary: 'bg-secondary-container dark:bg-dark-secondary-container text-on-secondary-container dark:text-dark-on-secondary-container',
  accent: 'bg-accent-container dark:bg-dark-accent-container text-on-accent-container dark:text-dark-on-accent-container',
  primary: 'bg-primary-container dark:bg-dark-primary-container text-on-primary-container dark:text-dark-on-primary-container',
};

export function TripsWhyGuiderSection() {
  return (
    <section aria-labelledby="why-choose-heading" className="bg-surface-container-low dark:bg-dark-surface-container-low border-t border-outline-variant dark:border-dark-outline-variant">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-gutter-xl py-section-sm lg:py-section-lg">
        <h2 id="why-choose-heading" className="font-headline text-headline-md lg:text-headline-lg text-on-surface dark:text-dark-on-surface mb-gutter-lg lg:mb-gutter-xl">
          Why Choose Guider?
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md lg:gap-gutter-lg items-stretch">
          {POINTS.map((p) => (
            <article key={p.title} className="p-gutter-lg bg-surface-container-lowest dark:bg-dark-surface-container-lowest border border-outline-variant dark:border-dark-outline-variant rounded-md flex flex-col gap-gutter-sm">
              <span className={`w-10 h-10 rounded-md flex items-center justify-center ${TONE[p.tone]}`}>
                <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">{p.icon}</span>
              </span>
              <h3 className="font-headline text-label-lg text-on-surface dark:text-dark-on-surface">{p.title}</h3>
              <p className="font-body text-body-md text-on-surface-variant dark:text-dark-on-surface-variant">{p.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default TripsWhyGuiderSection;
