import { Button } from '../../components/ui/Button';

const PANEL =
  'bg-surface-container-lowest dark:bg-dark-surface-container-lowest border border-outline-variant dark:border-dark-outline-variant rounded-lg';
const HEADING = 'font-headline text-on-surface dark:text-dark-on-surface';
const MUTED = 'text-on-surface-variant dark:text-dark-on-surface-variant';
const LABEL = 'font-label text-label-md text-on-surface dark:text-dark-on-surface';
const INPUT =
  'w-full py-2.5 px-3 rounded border border-outline-variant dark:border-dark-outline-variant bg-surface dark:bg-dark-surface-container-low text-on-surface dark:text-dark-on-surface font-body text-body-md focus:outline-none focus:border-secondary dark:focus:border-dark-secondary focus:ring-1 focus:ring-secondary dark:focus:ring-dark-secondary';
const ERROR = 'font-body text-body-sm text-error dark:text-dark-error';
const STEP_BUTTON =
  'w-8 h-8 rounded-full border border-outline-variant dark:border-dark-outline-variant bg-surface-container-lowest dark:bg-dark-surface-container-lowest text-on-surface dark:text-dark-on-surface flex items-center justify-center hover:bg-surface-container-low dark:hover:bg-dark-surface-container-low disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer';

export const DURATIONS = ['Half Day (4 Hours)', 'Full Day (8 Hours)', 'Multi-Day (2+ Days)'];

export function TourGuideRequestForm({ form, errors, today, languages, maxTravelers, onChange, onSubmit, onBack }) {
  return (
    <form onSubmit={onSubmit} noValidate className={`${PANEL} lg:col-span-8 p-gutter-lg lg:p-gutter-xl flex flex-col gap-gutter-lg`}>
      <div>
        <h1 className={`${HEADING} text-headline-md`}>Request a Private Tour Guide</h1>
        <p className={`font-body text-body-md ${MUTED} mt-1`}>Independent guide booking request. No payment is collected upfront.</p>
      </div>

      <fieldset className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md pt-gutter-sm border-t border-outline-variant dark:border-dark-outline-variant">
        <legend className={`${HEADING} text-title-md mb-gutter-xs`}>Booking Details</legend>

        <div className="flex flex-col gap-1">
          <label htmlFor="gb-date" className={LABEL}>Preferred Date <span className="text-error dark:text-dark-error">*</span></label>
          <input id="gb-date" type="date" min={today} value={form.date} onChange={(e) => onChange('date', e.target.value)} aria-invalid={Boolean(errors.date)} className={INPUT} />
          {errors.date && <span className={ERROR}>{errors.date}</span>}
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="gb-duration" className={LABEL}>Duration <span className="text-error dark:text-dark-error">*</span></label>
          <select id="gb-duration" value={form.duration} onChange={(e) => onChange('duration', e.target.value)} className={INPUT}>
            {DURATIONS.map((d) => <option key={d} value={d}>{d}</option>)}
          </select>
        </div>

        <div className="flex flex-col gap-1">
          <span className={LABEL}>Number of Travelers <span className="text-error dark:text-dark-error">*</span></span>
          <div className="flex items-center justify-between py-2 px-3 rounded border border-outline-variant dark:border-dark-outline-variant bg-surface dark:bg-dark-surface-container-low">
            <button type="button" aria-label="Decrease travelers" disabled={form.travelers <= 1} onClick={() => onChange('travelers', form.travelers - 1)} className={STEP_BUTTON}>−</button>
            <span className="font-label text-label-lg text-on-surface dark:text-dark-on-surface tabular-nums w-6 text-center">{form.travelers}</span>
            <button type="button" aria-label="Increase travelers" disabled={form.travelers >= maxTravelers} onClick={() => onChange('travelers', form.travelers + 1)} className={STEP_BUTTON}>+</button>
          </div>
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="gb-lang" className={LABEL}>Preferred Language <span className="text-error dark:text-dark-error">*</span></label>
          <select id="gb-lang" value={form.language} onChange={(e) => onChange('language', e.target.value)} className={INPUT}>
            {languages.map((l) => <option key={l} value={l}>{l}</option>)}
          </select>
        </div>
      </fieldset>

      <div className="flex flex-col gap-1 pt-gutter-sm border-t border-outline-variant dark:border-dark-outline-variant">
        <label htmlFor="gb-meeting" className={LABEL}>Meeting Location <span className="text-error dark:text-dark-error">*</span></label>
        <input
          id="gb-meeting"
          type="text"
          value={form.meeting}
          onChange={(e) => onChange('meeting', e.target.value)}
          aria-invalid={Boolean(errors.meeting)}
          placeholder="Where would you like to meet your guide?"
          className={INPUT}
        />
        {errors.meeting && <span className={ERROR}>{errors.meeting}</span>}
      </div>

      <fieldset className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md pt-gutter-sm border-t border-outline-variant dark:border-dark-outline-variant">
        <legend className={`${HEADING} text-title-md mb-gutter-xs`}>Contact Details</legend>
        <div className="sm:col-span-2 flex flex-col gap-1">
          <label htmlFor="gb-name" className={LABEL}>Full Name <span className="text-error dark:text-dark-error">*</span></label>
          <input id="gb-name" type="text" value={form.name} onChange={(e) => onChange('name', e.target.value)} aria-invalid={Boolean(errors.name)} className={INPUT} />
          {errors.name && <span className={ERROR}>{errors.name}</span>}
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor="gb-email" className={LABEL}>Email Address <span className="text-error dark:text-dark-error">*</span></label>
          <input id="gb-email" type="email" value={form.email} onChange={(e) => onChange('email', e.target.value)} aria-invalid={Boolean(errors.email)} className={INPUT} />
          {errors.email && <span className={ERROR}>{errors.email}</span>}
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor="gb-phone" className={LABEL}>Phone Number <span className="text-error dark:text-dark-error">*</span></label>
          <input id="gb-phone" type="tel" value={form.phone} onChange={(e) => onChange('phone', e.target.value)} aria-invalid={Boolean(errors.phone)} placeholder="+20 100 000 0000" className={INPUT} />
          {errors.phone && <span className={ERROR}>{errors.phone}</span>}
        </div>
      </fieldset>

      <div className="flex flex-col gap-1 pt-gutter-sm border-t border-outline-variant dark:border-dark-outline-variant">
        <label htmlFor="gb-notes" className={LABEL}>Additional Notes (Optional)</label>
        <textarea
          id="gb-notes"
          rows={3}
          value={form.notes}
          onChange={(e) => onChange('notes', e.target.value)}
          placeholder="Tell your guide about your preferences, interests, or any special requests..."
          className={INPUT}
        />
      </div>

      <div className="flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-gutter-sm pt-gutter-sm">
        <Button variant="outline" size="lg" onClick={onBack}>Back to Guide Profile</Button>
        <Button type="submit" size="lg">Continue to Booking Summary</Button>
      </div>
    </form>
  );
}

export default TourGuideRequestForm;
