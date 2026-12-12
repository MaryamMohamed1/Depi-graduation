const TRIP_PRICING_NOTE =
  'The listed price is per traveler. Submitting a booking request holds no payment. The trip organizer reviews your preferred date and confirms availability before finalizing.';

const PANEL =
  'bg-surface-container-lowest dark:bg-dark-surface-container-lowest border border-outline-variant dark:border-dark-outline-variant rounded-lg';
const HEADING = 'font-headline text-on-surface dark:text-dark-on-surface';
const MUTED = 'text-on-surface-variant dark:text-dark-on-surface-variant';

export function TripInclusionsSection({ trip }) {
  return (
    <>
      <section className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md lg:gap-gutter-lg">
        <div className={`${PANEL} p-gutter-md lg:p-gutter-lg flex flex-col gap-gutter-sm`}>
          <h2 className={`${HEADING} text-headline-sm`}>What&apos;s Included</h2>
          <ul className={`flex flex-col gap-2 font-body text-body-md ${MUTED}`}>
            {trip.included.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="material-symbols-outlined text-title-md text-success dark:text-dark-success" aria-hidden="true">check</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className={`${PANEL} p-gutter-md lg:p-gutter-lg flex flex-col gap-gutter-sm`}>
          <h2 className={`${HEADING} text-headline-sm`}>What&apos;s Not Included</h2>
          <ul className={`flex flex-col gap-2 font-body text-body-md ${MUTED}`}>
            {trip.notIncluded.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="material-symbols-outlined text-title-md text-error dark:text-dark-error" aria-hidden="true">close</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`${PANEL} p-gutter-md lg:p-gutter-lg flex flex-col gap-gutter-sm`}>
        <h2 className={`${HEADING} text-headline-sm`}>Pricing &amp; Booking Request Conditions</h2>
        <p className={`font-body text-body-md ${MUTED}`}>{TRIP_PRICING_NOTE}</p>
      </section>
    </>
  );
}

export default TripInclusionsSection;
