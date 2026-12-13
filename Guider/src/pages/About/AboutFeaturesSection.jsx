const FEATURES = [
  {
    icon: 'verified_user',
    title: 'Vetted Local Expertise',
    desc: 'Every destination tip and featured tour guide is curated around regional accuracy and respectful cultural travel.',
  },
  {
    icon: 'auto_awesome',
    title: 'Thoughtful AI Routes',
    desc: 'Generate balanced day-by-day plans that honor sunrise opening hours, regional transfers, and local dining.',
  },
  {
    icon: 'favorite',
    title: 'Community Hidden Gems',
    desc: 'Travelers and local storytellers co-create undiscovered sanctuaries—from Tunis pottery lanes to Aswan islands.',
  },
];

export function AboutFeaturesSection() {
  return (
    <section aria-label="What Guider offers" className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-gutter-xl py-gutter-lg lg:py-section-sm grid grid-cols-1 md:grid-cols-3 gap-gutter-md lg:gap-gutter-lg items-stretch">
      {FEATURES.map((f) => (
        <article key={f.title} className="bg-surface-container-lowest dark:bg-dark-surface-container-lowest border border-outline-variant dark:border-dark-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-sm">
          <span className="material-symbols-outlined text-headline-md text-secondary dark:text-dark-secondary" aria-hidden="true">{f.icon}</span>
          <h2 className="font-headline text-headline-sm text-on-surface dark:text-dark-on-surface">{f.title}</h2>
          <p className="font-body text-body-md text-on-surface-variant dark:text-dark-on-surface-variant">{f.desc}</p>
        </article>
      ))}
    </section>
  );
}

export default AboutFeaturesSection;
