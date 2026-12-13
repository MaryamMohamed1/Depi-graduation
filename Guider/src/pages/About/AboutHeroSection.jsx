export function AboutHeroSection() {
  return (
    <section className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-gutter-xl pt-gutter-lg lg:pt-section-sm flex flex-col gap-gutter-md">
      <span className="self-start px-3 py-1 rounded-full bg-primary-container dark:bg-dark-primary-container text-on-primary-container dark:text-dark-on-primary-container font-label text-label-md">
        About Guider
      </span>
      <h1 className="font-headline text-display-lg-mobile lg:text-headline-lg text-on-surface dark:text-dark-on-surface text-balance max-w-3xl">
        A Calmer, Local-First Way to Travel Across Egypt
      </h1>
      <p className="font-body text-body-lg text-on-surface-variant dark:text-dark-on-surface-variant text-pretty max-w-3xl">
        Guider brings Egypt&apos;s iconic monuments, lesser-known oases, vetted local guides, and structured itinerary planning together without travel clutter.
      </p>
    </section>
  );
}

export default AboutHeroSection;
