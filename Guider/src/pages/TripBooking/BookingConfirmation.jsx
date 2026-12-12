import { Button } from '../../components/ui/Button';

const PANEL =
  'bg-surface-container-lowest dark:bg-dark-surface-container-lowest border border-outline-variant dark:border-dark-outline-variant rounded-lg';
const PENDING_BOX = 'bg-pending-container dark:bg-dark-pending-container text-on-pending-container dark:text-dark-on-pending-container';
const DT = 'font-label text-label-md text-on-surface-variant dark:text-dark-on-surface-variant';
const DD = 'font-body text-body-md text-on-surface dark:text-dark-on-surface';

export function BookingConfirmation({ trip, dateLabel, travelersLabel, reference, onHome }) {
  return (
    <section className={`${PANEL} max-w-2xl mx-auto w-full p-gutter-lg lg:p-gutter-xl text-center flex flex-col items-center gap-gutter-lg`}>
      <div className={`w-16 h-16 rounded-full flex items-center justify-center ${PENDING_BOX}`}>
        <span className="material-symbols-outlined text-headline-lg" aria-hidden="true">hourglass_top</span>
      </div>

      <div className="flex flex-col gap-gutter-xs">
        <span className={`inline-flex items-center gap-1.5 self-center px-3 py-1 rounded-full font-label text-label-md ${PENDING_BOX}`}>
          <span className="material-symbols-outlined text-body-md" aria-hidden="true">pending</span>
          <span>Request Submitted — Pending</span>
        </span>
        <h1 className="font-headline text-headline-md lg:text-headline-lg text-on-surface dark:text-dark-on-surface mt-2">
          Your Booking Request Has Been Submitted
        </h1>
        <p className="font-body text-body-lg text-on-surface-variant dark:text-dark-on-surface-variant">
          Thank you. We&apos;ve received your request and you&apos;ll be notified once its status is updated.
        </p>
      </div>

      <dl className="w-full text-left bg-surface-container-low dark:bg-dark-surface-container-low border border-outline-variant dark:border-dark-outline-variant rounded-md p-gutter-md grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
        <div><dt className={DT}>Booking Reference</dt><dd className="font-headline text-title-md text-primary dark:text-brand-sky tabular-nums">{reference}</dd></div>
        <div><dt className={DT}>Booking Status</dt><dd className="font-label text-label-lg text-on-pending-container dark:text-dark-pending">Pending Review</dd></div>
        <div><dt className={DT}>Selected Trip</dt><dd className={DD}>{trip.title}</dd></div>
        <div><dt className={DT}>Date &amp; Travelers</dt><dd className={DD}>{dateLabel} • {travelersLabel}</dd></div>
      </dl>

      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-gutter-md w-full">
        <Button size="lg" disabled aria-disabled="true" title="Not built yet">View My Booking Requests</Button>
        <Button variant="outline" size="lg" onClick={onHome}>Back to Home</Button>
      </div>
    </section>
  );
}

export default BookingConfirmation;
