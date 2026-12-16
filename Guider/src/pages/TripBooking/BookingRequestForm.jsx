import { Button } from '../../components/ui/Button';

const PANEL =
  'bg-surface-container-lowest dark:bg-dark-surface-container-lowest border border-outline-variant dark:border-dark-outline-variant rounded-lg';
const HEADING = 'font-headline text-on-surface dark:text-dark-on-surface';
const MUTED = 'text-on-surface-variant dark:text-dark-on-surface-variant';
const LABEL = 'font-label text-label-md text-on-surface dark:text-dark-on-surface';
const INPUT =
  'w-full py-2.5 px-3 rounded border border-outline-variant dark:border-dark-outline-variant bg-surface dark:bg-dark-surface-container-low text-on-surface dark:text-dark-on-surface font-body text-body-md focus:outline-none focus:border-secondary dark:focus:border-dark-secondary focus:ring-1 focus:ring-secondary dark:focus:ring-dark-secondary';
const ERROR = 'font-body text-body-sm text-error dark:text-dark-error';

export function BookingRequestForm({ form, errors, today, maxTravelers, onChange, onSubmit, onBack, backLabel = 'Back to Trip Details' }) {
  return (
    <form onSubmit={onSubmit} noValidate className={`${PANEL} lg:col-span-8 p-gutter-lg lg:p-gutter-xl flex flex-col gap-gutter-lg`}>
      <div>
        <h1 className={`${HEADING} text-headline-md`}>Request Your Trip Booking</h1>
        <p className={`font-body text-body-md ${MUTED} mt-1`}>
          Complete your trip preferences and contact details. No payment is required now.
        </p>
      </div>

      <fieldset className="flex flex-col gap-gutter-md pt-gutter-sm border-t border-outline-variant dark:border-dark-outline-variant">
        <legend className={`${HEADING} text-title-md mb-gutter-xs`}>Trip Information</legend>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
          <div className="flex flex-col gap-1">
            <label htmlFor="bf-date" className={LABEL}>
              Preferred Date <span className="text-error dark:text-dark-error">*</span>
            </label>
            <input
              id="bf-date"
              type="date"
              min={today}
              value={form.date}
              onChange={(e) => onChange('date', e.target.value)}
              aria-invalid={Boolean(errors.date)}
              className={INPUT}
            />
            {errors.date && <span className={ERROR}>{errors.date}</span>}
          </div>
          <div className="flex flex-col gap-1">
            <label htmlFor="bf-travelers" className={LABEL}>
              Number of Travelers <span className="text-error dark:text-dark-error">*</span>
            </label>
            <input
              id="bf-travelers"
              type="number"
              min={1}
              max={maxTravelers}
              value={form.travelers}
              onChange={(e) => onChange('travelers', e.target.value)}
              className={`${INPUT} tabular-nums`}
            />
          </div>
        </div>
      </fieldset>

      <fieldset className="flex flex-col gap-gutter-md pt-gutter-sm border-t border-outline-variant dark:border-dark-outline-variant">
        <legend className={`${HEADING} text-title-md mb-gutter-xs`}>Contact Details</legend>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
          <div className="sm:col-span-2 flex flex-col gap-1">
            <label htmlFor="bf-name" className={LABEL}>
              Full Name <span className="text-error dark:text-dark-error">*</span>
            </label>
            <input id="bf-name" type="text" value={form.name} onChange={(e) => onChange('name', e.target.value)} aria-invalid={Boolean(errors.name)} className={INPUT} />
            {errors.name && <span className={ERROR}>{errors.name}</span>}
          </div>
          <div className="flex flex-col gap-1">
            <label htmlFor="bf-email" className={LABEL}>
              Email Address <span className="text-error dark:text-dark-error">*</span>
            </label>
            <input id="bf-email" type="email" value={form.email} onChange={(e) => onChange('email', e.target.value)} aria-invalid={Boolean(errors.email)} className={INPUT} />
            {errors.email && <span className={ERROR}>{errors.email}</span>}
          </div>
          <div className="flex flex-col gap-1">
            <label htmlFor="bf-phone" className={LABEL}>
              Phone Number <span className="text-error dark:text-dark-error">*</span>
            </label>
            <input id="bf-phone" type="tel" value={form.phone} onChange={(e) => onChange('phone', e.target.value)} aria-invalid={Boolean(errors.phone)} placeholder="+20 100 000 0000" className={INPUT} />
            {errors.phone && <span className={ERROR}>{errors.phone}</span>}
          </div>
        </div>
      </fieldset>

      <div className="flex flex-col gap-1 pt-gutter-sm border-t border-outline-variant dark:border-dark-outline-variant">
        <label htmlFor="bf-notes" className={LABEL}>Additional Notes (Optional)</label>
        <textarea
          id="bf-notes"
          rows={3}
          value={form.notes}
          onChange={(e) => onChange('notes', e.target.value)}
          placeholder="Tell us about any special requests or additional information..."
          className={INPUT}
        />
      </div>

      <div className="flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-gutter-sm pt-gutter-sm">
        <Button variant="outline" size="lg" onClick={onBack}>{backLabel}</Button>
        <Button type="submit" size="lg">Continue to Booking Summary</Button>
      </div>
    </form>
  );
}

export default BookingRequestForm;
