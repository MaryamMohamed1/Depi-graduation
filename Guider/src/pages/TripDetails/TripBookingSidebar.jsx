import { Button } from '../../components/ui/Button';

const MUTED = 'text-on-surface-variant dark:text-dark-on-surface-variant';
const INPUT =
  'w-full py-2.5 px-3 rounded border border-outline-variant dark:border-dark-outline-variant bg-surface dark:bg-dark-surface-container-low text-on-surface dark:text-dark-on-surface font-body text-body-md focus:outline-none focus:border-secondary dark:focus:border-dark-secondary focus:ring-1 focus:ring-secondary dark:focus:ring-dark-secondary';
const STEP_BUTTON =
  'w-8 h-8 rounded-full border border-outline-variant dark:border-dark-outline-variant bg-surface-container-lowest dark:bg-dark-surface-container-lowest text-on-surface dark:text-dark-on-surface flex items-center justify-center hover:bg-surface-container-low dark:hover:bg-dark-surface-container-low disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer';

// Desktop sticky sidebar. Mobile uses TripMobileBookingBar instead.
export function TripBookingSidebar({
  priceLabel,
  durationLabel,
  maxTravelers,
  date,
  today,
  travelers,
  onDateChange,
  onTravelersChange,
  onBook,
}) {
  return (
    <aside className="hidden lg:flex lg:col-span-4 sticky top-24 bg-surface-container-lowest dark:bg-dark-surface-container-lowest border border-outline-variant dark:border-dark-outline-variant rounded-lg p-gutter-lg shadow-sm flex-col gap-gutter-md">
      <div className="flex items-baseline justify-between pb-gutter-sm border-b border-outline-variant dark:border-dark-outline-variant">
        <div>
          <span className="font-headline text-headline-lg text-primary dark:text-brand-sky tabular-nums">{priceLabel}</span>
          <span className={`font-body text-body-md ${MUTED}`}> / traveler</span>
        </div>
        <span className="px-2.5 py-1 rounded bg-surface-container-low dark:bg-dark-surface-container font-label text-label-md text-on-surface dark:text-dark-on-surface">
          {durationLabel}
        </span>
      </div>

      <div className="flex flex-col gap-gutter-xs">
        <label htmlFor="td-date" className="font-label text-label-md text-on-surface dark:text-dark-on-surface">
          Preferred Date
        </label>
        <input id="td-date" type="date" min={today} value={date} onChange={(e) => onDateChange(e.target.value)} className={INPUT} />
      </div>

      <div className="flex items-center justify-between py-2 px-3 rounded border border-outline-variant dark:border-dark-outline-variant bg-surface dark:bg-dark-surface-container-low">
        <span className="font-label text-label-md text-on-surface dark:text-dark-on-surface">Travelers</span>
        <div className="flex items-center gap-gutter-sm">
          <button type="button" aria-label="Decrease travelers" disabled={travelers <= 1} onClick={() => onTravelersChange(-1)} className={STEP_BUTTON}>−</button>
          <span className="font-label text-label-lg text-on-surface dark:text-dark-on-surface tabular-nums w-6 text-center">{travelers}</span>
          <button type="button" aria-label="Increase travelers" disabled={travelers >= maxTravelers} onClick={() => onTravelersChange(1)} className={STEP_BUTTON}>+</button>
        </div>
      </div>

      <Button size="lg" fullWidth disabled={!date} onClick={onBook}>Book This Trip</Button>

      <div className="flex items-start gap-gutter-xs p-3 rounded bg-pending-container dark:bg-dark-pending-container text-on-pending-container dark:text-dark-on-pending-container">
        <span className="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">info</span>
        <p className="font-body text-body-sm">
          Request-based booking: your request starts as <strong>Pending</strong> until the organizer reviews it. No payment is charged now.
        </p>
      </div>
    </aside>
  );
}

export default TripBookingSidebar;
