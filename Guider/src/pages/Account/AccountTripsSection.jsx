import { useState } from 'react';
import { Button } from '../../components/ui/Button';
import { ImageWithFallback } from '../../components/ImageWithFallback';
import { AccountStatusPill } from './AccountStatusPill';
import { AccountHeader } from './AccountHeader';
import { TRIPS, formatPrice } from '../../data/guiderData';

const PANEL = 'bg-surface-container-lowest dark:bg-dark-surface-container-lowest border border-outline-variant dark:border-dark-outline-variant rounded-lg';

function SubTabs({ tabs, active, onChange }) {
  return (
    <div className="flex gap-gutter-lg border-b border-outline-variant dark:border-dark-outline-variant overflow-x-auto">
      {tabs.map((t) => (
        <button
          key={t.id}
          type="button"
          onClick={() => onChange(t.id)}
          aria-pressed={active === t.id}
          className={`pb-2 font-label text-label-lg whitespace-nowrap cursor-pointer ${
            active === t.id
              ? 'text-primary dark:text-brand-sky border-b-2 border-primary dark:border-brand-sky'
              : 'text-on-surface-variant dark:text-dark-on-surface-variant'
          }`}
        >
          {t.label}
        </button>
      ))}
    </div>
  );
}

export function AccountTripsSection({ aiTrips, upcomingTrips, onViewTrip, onEditAi, onViewAi }) {
  const [tab, setTab] = useState('ai');
  const tabs = [
    { id: 'ai', label: `Saved AI Trips (${aiTrips.length})` },
    { id: 'upcoming', label: `Upcoming Trips (${upcomingTrips.length})` },
  ];

  return (
    <section className="flex flex-col gap-gutter-lg">
      <AccountHeader title="My Trips" subtitle="Access your saved AI-generated itineraries and confirmed upcoming trips." />
      <SubTabs tabs={tabs} active={tab} onChange={setTab} />

      {tab === 'ai' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
          {aiTrips.length === 0 && <p className="font-body text-body-md text-on-surface-variant dark:text-dark-on-surface-variant">No saved AI trips yet.</p>}
          {aiTrips.map((t) => (
            <article key={t.id} className={`${PANEL} overflow-hidden flex flex-col sm:flex-row`}>
              <div className="sm:w-40 h-40 sm:h-auto bg-surface-container dark:bg-dark-surface-container flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-headline-lg text-secondary dark:text-dark-secondary" aria-hidden="true">auto_awesome</span>
              </div>
              <div className="p-gutter-md flex flex-col gap-gutter-xs flex-1">
                <span className="font-label text-label-md text-secondary dark:text-dark-secondary">{t.cities.join(' & ')} • {t.days.length} Days</span>
                <h3 className="font-headline text-title-md text-on-surface dark:text-dark-on-surface">{t.title}</h3>
                <p className="font-body text-body-sm text-on-surface-variant dark:text-dark-on-surface-variant">
                  {t.startDate && t.endDate ? `${t.startDate} – ${t.endDate}` : 'Dates to be set'} • {t.travelers} Travelers • Est. {t.budgetLabel || formatPrice(t.budgetUsd, 'USD')}
                </p>
                <div className="flex gap-gutter-sm pt-gutter-sm mt-auto">
                  <Button size="md" onClick={() => onViewAi(t)}>View Trip</Button>
                  <Button variant="outline" size="md" onClick={() => onEditAi(t)}>Edit</Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {tab === 'upcoming' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
          {upcomingTrips.length === 0 && <p className="font-body text-body-md text-on-surface-variant dark:text-dark-on-surface-variant">No confirmed upcoming trips.</p>}
          {upcomingTrips.map((b) => {
            const trip = TRIPS.find((t) => t.id === b.targetId);
            return (
              <article key={b.id} className={`${PANEL} overflow-hidden flex flex-col sm:flex-row`}>
                <ImageWithFallback src={trip?.image} alt={b.title} fallbackTitle={b.title} className="sm:w-40 h-40 sm:h-auto object-cover shrink-0" />
                <div className="p-gutter-md flex flex-col gap-gutter-xs flex-1">
                  <div className="flex items-center justify-between gap-gutter-sm">
                    <span className="font-label text-label-md text-secondary dark:text-dark-secondary">{b.location}</span>
                    <AccountStatusPill status={b.status} />
                  </div>
                  <h3 className="font-headline text-title-md text-on-surface dark:text-dark-on-surface">{b.title}</h3>
                  <p className="font-body text-body-sm text-on-surface-variant dark:text-dark-on-surface-variant">
                    Travel Date: {b.date} • {b.travelers} Travelers
                  </p>
                  <div className="mt-auto pt-gutter-sm">
                    <Button size="md" onClick={() => onViewTrip(b)}>View Details</Button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}

export default AccountTripsSection;
