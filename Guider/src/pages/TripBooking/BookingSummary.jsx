import { Button } from '../../components/ui/Button';
import { ImageWithFallback } from '../../components/ImageWithFallback';

const PANEL =
  'bg-surface-container-lowest dark:bg-dark-surface-container-lowest border border-outline-variant dark:border-dark-outline-variant rounded-lg';
const HEADING = 'font-headline text-on-surface dark:text-dark-on-surface';
const MUTED = 'text-on-surface-variant dark:text-dark-on-surface-variant';
const DT = 'font-label text-label-md text-on-surface-variant dark:text-dark-on-surface-variant';
const DD = 'font-body text-body-md text-on-surface dark:text-dark-on-surface mt-0.5';

export function BookingSummary({ trip, form, priceLabel, dateLabel, travelersLabel, onEdit, onConfirm }) {
  return (
    <section className={`${PANEL} max-w-3xl mx-auto w-full p-gutter-lg lg:p-gutter-xl flex flex-col gap-gutter-lg`}>
      <div>
        <h1 className={`${HEADING} text-headline-md`}>Review Your Booking Request</h1>
        <p className={`font-body text-body-md ${MUTED} mt-1`}>Check your trip and contact details before submitting.</p>
      </div>

      <div className="flex items-center gap-gutter-md p-gutter-md rounded-md bg-surface-container-low dark:bg-dark-surface-container-low border border-outline-variant dark:border-dark-outline-variant">
        <ImageWithFallback src={trip.image} alt={trip.title} fallbackTitle={trip.title} className="w-24 h-20 rounded object-cover shrink-0" />
        <div className="flex-1 min-w-0">
          <span className="font-label text-label-md text-secondary dark:text-dark-secondary">{trip.location}</span>
          <h2 className={`${HEADING} text-title-md`}>{trip.title}</h2>
          <p className={`font-body text-body-sm ${MUTED}`}>{trip.durationLabel} • {priceLabel} per traveler</p>
        </div>
      </div>

      <dl className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md py-gutter-md border-y border-outline-variant dark:border-dark-outline-variant">
        <div><dt className={DT}>Preferred Date</dt><dd className={DD}>{dateLabel}</dd></div>
        <div><dt className={DT}>Travelers</dt><dd className={DD}>{travelersLabel}</dd></div>
        <div><dt className={DT}>Full Name</dt><dd className={DD}>{form.name.trim()}</dd></div>
        <div>
          <dt className={DT}>Email &amp; Phone</dt>
          <dd className={`${DD} break-all`}>{form.email.trim()} • {form.phone.trim()}</dd>
        </div>
        <div className="sm:col-span-2">
          <dt className={DT}>Additional Notes</dt>
          <dd className={`${DD} whitespace-pre-wrap break-words`}>{form.notes.trim() || 'None provided'}</dd>
        </div>
      </dl>

      <div className="flex items-start gap-gutter-sm p-gutter-md rounded-md bg-pending-container dark:bg-dark-pending-container text-on-pending-container dark:text-dark-on-pending-container">
        <span className="material-symbols-outlined text-headline-sm shrink-0" aria-hidden="true">schedule</span>
        <p className="font-body text-body-md">
          Your booking request will be sent for review. You&apos;ll receive an update once it&apos;s accepted or rejected.
        </p>
      </div>

      <div className="flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-gutter-sm">
        <Button variant="outline" size="lg" onClick={onEdit}>Edit Details</Button>
        <Button size="lg" onClick={onConfirm}>Confirm Booking Request</Button>
      </div>
    </section>
  );
}

export default BookingSummary;
