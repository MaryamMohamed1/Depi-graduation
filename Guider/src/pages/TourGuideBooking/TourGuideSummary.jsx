import { Button } from '../../components/ui/Button';
import { ImageWithFallback } from '../../components/ImageWithFallback';

const PANEL =
  'bg-surface-container-lowest dark:bg-dark-surface-container-lowest border border-outline-variant dark:border-dark-outline-variant rounded-lg';
const HEADING = 'font-headline text-on-surface dark:text-dark-on-surface';
const MUTED = 'text-on-surface-variant dark:text-dark-on-surface-variant';
const DT = `font-label text-label-md ${MUTED}`;
const DD = 'font-body text-body-md text-on-surface dark:text-dark-on-surface mt-0.5';

export function TourGuideSummary({ guide, form, dateLabel, travelersLabel, onEdit, onConfirm }) {
  return (
    <section className={`${PANEL} max-w-3xl mx-auto w-full p-gutter-lg lg:p-gutter-xl flex flex-col gap-gutter-lg`}>
      <div>
        <h1 className={`${HEADING} text-headline-md`}>Review Guide Booking Request</h1>
        <p className={`font-body text-body-md ${MUTED} mt-1`}>Confirm your details before sending your request to {guide.name}.</p>
      </div>

      <div className="flex items-center gap-gutter-md p-gutter-md rounded-md bg-surface-container-low dark:bg-dark-surface-container-low border border-outline-variant dark:border-dark-outline-variant">
        <ImageWithFallback src={guide.image} alt={guide.name} fallbackTitle={guide.name} fallbackIcon="person" className="w-20 h-20 rounded object-cover object-top shrink-0" />
        <div className="min-w-0">
          <span className="font-label text-label-md text-secondary dark:text-dark-secondary">Selected Guide • {guide.city}, Egypt</span>
          <h2 className={`${HEADING} text-title-md`}>{guide.name}</h2>
        </div>
      </div>

      <dl className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md py-gutter-md border-y border-outline-variant dark:border-dark-outline-variant">
        <div><dt className={DT}>Preferred Date</dt><dd className={DD}>{dateLabel}</dd></div>
        <div><dt className={DT}>Duration</dt><dd className={DD}>{form.duration}</dd></div>
        <div><dt className={DT}>Travelers &amp; Language</dt><dd className={DD}>{travelersLabel} • {form.language}</dd></div>
        <div><dt className={DT}>Meeting Location</dt><dd className={DD}>{form.meeting.trim()}</dd></div>
        <div><dt className={DT}>Contact Name</dt><dd className={DD}>{form.name.trim()}</dd></div>
        <div><dt className={DT}>Email &amp; Phone</dt><dd className={`${DD} break-all`}>{form.email.trim()} • {form.phone.trim()}</dd></div>
        <div className="sm:col-span-2"><dt className={DT}>Additional Notes</dt><dd className={`${DD} whitespace-pre-wrap break-words`}>{form.notes.trim() || 'None provided'}</dd></div>
      </dl>

      <div className="flex items-start gap-gutter-sm p-gutter-md rounded-md bg-pending-container dark:bg-dark-pending-container text-on-pending-container dark:text-dark-on-pending-container">
        <span className="material-symbols-outlined text-headline-sm shrink-0" aria-hidden="true">schedule</span>
        <p className="font-body text-body-md">
          Your booking request will be sent to the guide for review. Your booking is not confirmed until the request is accepted.
        </p>
      </div>

      <div className="flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-gutter-sm">
        <Button variant="outline" size="lg" onClick={onEdit}>Edit Details</Button>
        <Button size="lg" onClick={onConfirm}>Submit Booking Request</Button>
      </div>
    </section>
  );
}

export default TourGuideSummary;
