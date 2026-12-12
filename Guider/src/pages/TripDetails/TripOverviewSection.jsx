const PANEL =
  'bg-surface-container-lowest dark:bg-dark-surface-container-lowest border border-outline-variant dark:border-dark-outline-variant rounded-lg';
const HEADING = 'font-headline text-on-surface dark:text-dark-on-surface';
const MUTED = 'text-on-surface-variant dark:text-dark-on-surface-variant';

export function TripOverviewSection({ trip }) {
  return (
    <section className={`${PANEL} p-gutter-md lg:p-gutter-lg flex flex-col gap-gutter-md`}>
      <h2 className={`${HEADING} text-title-md lg:text-headline-md`}>Overview</h2>
      <p className={`font-body text-body-md lg:text-body-lg ${MUTED} text-pretty`}>{trip.summary}</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md pt-gutter-sm border-t border-outline-variant dark:border-dark-outline-variant">
        <div className="flex flex-col gap-gutter-xs">
          <h3 className={`${HEADING} text-title-md`}>Trip Highlights</h3>
          <ul className={`flex flex-col gap-1.5 font-body text-body-md ${MUTED}`}>
            {trip.highlights.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="material-symbols-outlined text-title-md text-secondary dark:text-dark-secondary" aria-hidden="true">check_circle</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col gap-gutter-xs">
          <h3 className={`${HEADING} text-title-md`}>Main Attractions</h3>
          <ul className={`flex flex-col gap-1.5 font-body text-body-md ${MUTED}`}>
            {trip.attractions.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="material-symbols-outlined text-title-md text-accent dark:text-dark-accent" aria-hidden="true">place</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default TripOverviewSection;
