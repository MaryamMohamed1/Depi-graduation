import { Button } from '../../components/ui/Button';
import { ImageWithFallback } from '../../components/ImageWithFallback';
import { AccountStatusPill } from './AccountStatusPill';
import { AccountHeader } from './AccountHeader';
import { TRIPS } from '../../data/guiderData';

const PANEL =
  'bg-surface-container-lowest dark:bg-dark-surface-container-lowest border border-outline-variant dark:border-dark-outline-variant rounded-lg';

export function AccountTripsSection({ upcomingTrips, onViewTrip }) {
  return (
    <section className="flex flex-col gap-gutter-lg">
      <AccountHeader
        title="My Trips"
        subtitle="View your confirmed upcoming trips."
      />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
        {upcomingTrips.length === 0 && (
          <p className="font-body text-body-md text-on-surface-variant dark:text-dark-on-surface-variant">
            No confirmed upcoming trips.
          </p>
        )}
        {upcomingTrips.map((booking) => {
          const trip = TRIPS.find((item) => item.id === booking.targetId);
          return (
            <article
              key={booking.id}
              className={`${PANEL} overflow-hidden flex flex-col sm:flex-row`}
            >
              <ImageWithFallback
                src={trip?.image}
                alt={booking.title}
                fallbackTitle={booking.title}
                className="sm:w-40 h-40 sm:h-auto object-cover shrink-0"
              />
              <div className="p-gutter-md flex flex-col gap-gutter-xs flex-1">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <span className="font-label text-label-md text-secondary dark:text-dark-secondary">
                    {booking.location}
                  </span>
                  <AccountStatusPill status={booking.status} />
                </div>
                <h3 className="font-headline text-title-md text-on-surface dark:text-dark-on-surface">
                  {booking.title}
                </h3>
                <p className="font-body text-body-sm text-on-surface-variant dark:text-dark-on-surface-variant">
                  Travel Date: {booking.date} • {booking.travelers} Travelers
                </p>
                <div className="mt-auto pt-gutter-sm">
                  <Button size="md" onClick={() => onViewTrip(booking)}>
                    View Details
                  </Button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default AccountTripsSection;
