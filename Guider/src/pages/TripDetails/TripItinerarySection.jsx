const PANEL =
  'bg-surface-container-lowest dark:bg-dark-surface-container-lowest border border-outline-variant dark:border-dark-outline-variant rounded-lg';
const HEADING = 'font-headline text-on-surface dark:text-dark-on-surface';
const MUTED = 'text-on-surface-variant dark:text-dark-on-surface-variant';

export function TripItinerarySection({ trip }) {
  return (
    <section className={`${PANEL} p-gutter-md lg:p-gutter-lg flex flex-col gap-gutter-md`}>
      <h2 className={`${HEADING} text-title-md lg:text-headline-md`}>Day-by-Day Itinerary</h2>
      <ol className="flex flex-col">
        {trip.itinerary.map((stop, i) => {
          const isLast = i === trip.itinerary.length - 1;
          return (
            <li
              key={stop.day}
              className={`flex gap-gutter-md py-gutter-md first:pt-0 last:pb-0 ${
                isLast ? '' : 'border-b border-outline-variant dark:border-dark-outline-variant'
              }`}
            >
              <span className="shrink-0 h-8 px-3 rounded-full bg-primary dark:bg-brand-sky text-on-primary dark:text-dark-on-primary font-label text-label-md flex items-center justify-center">
                Day {stop.day}
              </span>
              <div className="flex flex-col gap-1 min-w-0">
                <h3 className={`${HEADING} text-title-md`}>{stop.title}</h3>
                <p className={`font-body text-body-md ${MUTED}`}>{stop.desc}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

export default TripItinerarySection;
