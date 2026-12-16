import { useState } from 'react';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { ImageWithFallback } from '../../components/ImageWithFallback';
import { AccountHeader } from './AccountHeader';
import { formatPrice } from '../../data/guiderData';

// The sample trips have no photograph of their own, so they borrow the one
// that matches where they go.
const TRIP_IMAGES = {
  'ai-cairo-luxor-5': '/assets/images/dest_giza_pyramids_1796912129886.jpg',
  'ai-siwa-4': '/assets/images/dest_siwa_lakes_1797196754975.jpg',
};

const PANEL = 'bg-surface-container-lowest dark:bg-dark-surface-container-lowest border border-outline-variant dark:border-dark-outline-variant rounded-lg';

const tripImage = (trip) => trip.image || TRIP_IMAGES[trip.id] || '';

const dateRange = (trip) =>
  trip.startDate && trip.endDate ? `${trip.startDate} – ${trip.endDate}` : 'Dates to be set';

const tripBudget = (trip) =>
  trip.budgetLabel || (trip.budgetUsd ? formatPrice(trip.budgetUsd, 'USD') : 'Estimate only');

export function AccountSavedAITripsSection({ trips, onRemove, onPlanNew }) {
  const [openId, setOpenId] = useState('');
  const [confirmId, setConfirmId] = useState('');

  const openTrip = trips.find((trip) => trip.id === openId) || null;

  const close = () => {
    setOpenId('');
    setConfirmId('');
  };

  const remove = (trip) => {
    onRemove(trip);
    close();
  };

  const deleteControls = (trip, size = 'sm') =>
    confirmId === trip.id ? (
      <div className="flex flex-wrap items-center gap-gutter-sm">
        <span className="font-body text-body-sm text-on-surface-variant dark:text-dark-on-surface-variant">Delete this plan?</span>
        <Button variant="danger" size={size} onClick={() => remove(trip)}>Yes, delete</Button>
        <Button variant="ghost" size={size} onClick={() => setConfirmId('')}>Keep it</Button>
      </div>
    ) : (
      <Button variant="danger" size={size} onClick={() => setConfirmId(trip.id)}>
        <span className="material-symbols-outlined text-title-md" aria-hidden="true">delete</span>
        Delete
      </Button>
    );

  return (
    <section className="flex flex-col gap-gutter-lg" aria-label="Saved AI Trips">
      <AccountHeader
        title="Saved AI Trips"
        subtitle={
          trips.length === 0
            ? 'Plans you keep from the AI planner are stored on this device.'
            : `${trips.length} ${trips.length === 1 ? 'plan' : 'plans'} kept from the AI planner, stored on this device.`
        }
        action={
          <Button size="md" onClick={onPlanNew}>
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">auto_awesome</span>
            Plan a new trip
          </Button>
        }
      />

      {trips.length === 0 && (
        <div className={`${PANEL} p-gutter-lg flex flex-col items-start gap-gutter-sm`}>
          <h2 className="font-headline text-title-md text-on-surface dark:text-dark-on-surface">No saved AI trips yet</h2>
          <p className="font-body text-body-md text-on-surface-variant dark:text-dark-on-surface-variant">
            Build a plan in the AI planner and press Save Trip. It shows up here, and it stays after you close the browser.
          </p>
          <Button size="md" onClick={onPlanNew}>Open the AI planner</Button>
        </div>
      )}

      {openTrip && (
        <div className="flex flex-col gap-gutter-md">
          <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
            <Button variant="outline" size="md" onClick={close}>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">arrow_back</span>
              All saved trips
            </Button>
            {deleteControls(openTrip, 'md')}
          </div>

          <Card className="overflow-hidden">
            <ImageWithFallback
              src={tripImage(openTrip)}
              alt={openTrip.title}
              fallbackTitle={openTrip.title}
              className="h-52 w-full object-cover"
            />
            <div className="p-gutter-lg flex flex-col gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-secondary dark:text-dark-secondary">
                  {openTrip.cities.join(' & ')} • {openTrip.days.length} Days
                </span>
                <h2 className="font-headline text-headline-sm text-on-surface dark:text-dark-on-surface">{openTrip.title}</h2>
                <p className="font-body text-body-md text-on-surface-variant dark:text-dark-on-surface-variant">{openTrip.summary}</p>
                <p className="font-body text-body-sm text-on-surface-variant dark:text-dark-on-surface-variant">
                  {dateRange(openTrip)} • {openTrip.travelers} {openTrip.travelers === 1 ? 'Traveler' : 'Travelers'} • Est. {tripBudget(openTrip)}
                </p>
              </div>

              <ol className="flex flex-col gap-gutter-md">
                {openTrip.days.map((day) => (
                  <li key={day.day} className="border-t border-outline-variant dark:border-dark-outline-variant pt-gutter-md first:border-t-0 first:pt-0">
                    <h3 className="font-headline text-title-sm text-on-surface dark:text-dark-on-surface">
                      Day {day.day}: {day.title}
                    </h3>
                    <ul className="mt-gutter-sm flex flex-col gap-gutter-sm">
                      {day.stops.map((stop, index) => (
                        <li key={`${day.day}-${index}`} className="flex gap-gutter-sm">
                          <span className="w-20 shrink-0 font-label text-label-md text-secondary dark:text-dark-secondary tabular-nums">{stop.time}</span>
                          <span className="min-w-0">
                            <span className="block font-body text-body-md text-on-surface dark:text-dark-on-surface">{stop.place}</span>
                            {stop.note && (
                              <span className="block font-body text-body-sm text-on-surface-variant dark:text-dark-on-surface-variant">{stop.note}</span>
                            )}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ol>

              {openTrip.budgetBreakdown?.length > 0 && (
                <div className="border-t border-outline-variant dark:border-dark-outline-variant pt-gutter-md">
                  <h3 className="font-headline text-title-sm text-on-surface dark:text-dark-on-surface">Estimated budget</h3>
                  <dl className="mt-gutter-sm flex flex-col gap-2">
                    {openTrip.budgetBreakdown.map((line) => (
                      <div key={line.category} className="flex justify-between gap-gutter-sm font-body text-body-sm">
                        <dt className="text-on-surface-variant dark:text-dark-on-surface-variant">{line.category}</dt>
                        <dd className="font-medium text-on-surface dark:text-dark-on-surface tabular-nums">
                          {line.amount ?? (line.amountUsd != null ? formatPrice(line.amountUsd, 'USD') : '')}
                        </dd>
                      </div>
                    ))}
                    {openTrip.budgetLabel && (
                      <div className="flex justify-between gap-gutter-sm border-t border-outline-variant dark:border-dark-outline-variant pt-2 font-headline text-title-sm text-primary dark:text-dark-primary">
                        <dt>Estimated total</dt>
                        <dd className="tabular-nums">{openTrip.budgetLabel}</dd>
                      </div>
                    )}
                  </dl>
                  {openTrip.budgetNote && (
                    <p className="mt-gutter-sm font-body text-body-sm text-on-surface-variant dark:text-dark-on-surface-variant">{openTrip.budgetNote}</p>
                  )}
                </div>
              )}
            </div>
          </Card>
        </div>
      )}

      {!openTrip && trips.length > 0 && (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-gutter-md">
          {trips.map((trip) => (
            <Card key={trip.id} variant="action" className="flex flex-col">
              <button
                type="button"
                onClick={() => { setOpenId(trip.id); setConfirmId(''); }}
                className="flex flex-1 flex-col text-left cursor-pointer"
              >
                <ImageWithFallback
                  src={tripImage(trip)}
                  alt={trip.title}
                  fallbackTitle={trip.title}
                  className="h-40 w-full object-cover"
                />
                <div className="p-gutter-md flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-secondary dark:text-dark-secondary">
                    {trip.cities.join(' & ')} • {trip.days.length} Days
                  </span>
                  <h2 className="font-headline text-title-md text-on-surface dark:text-dark-on-surface">{trip.title}</h2>
                  <p className="font-body text-body-sm text-on-surface-variant dark:text-dark-on-surface-variant">
                    {dateRange(trip)} • {trip.travelers} {trip.travelers === 1 ? 'Traveler' : 'Travelers'} • Est. {tripBudget(trip)}
                  </p>
                </div>
              </button>
              <div className="flex flex-wrap items-center gap-gutter-sm p-gutter-md pt-0 mt-auto">
                <Button size="md" onClick={() => { setOpenId(trip.id); setConfirmId(''); }}>View plan</Button>
                {deleteControls(trip)}
              </div>
            </Card>
          ))}
        </div>
      )}
    </section>
  );
}

export default AccountSavedAITripsSection;
