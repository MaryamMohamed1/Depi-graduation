import { Button } from '../../components/ui/Button';
import { ImageWithFallback } from '../../components/ImageWithFallback';
import { formatPrice } from '../../data/guiderData';

// One trip card, used by the popular row and the results grid.
export function TripsCard({ trip, onOpen }) {
  return (
    <article className="group flex flex-col h-full bg-surface-container-lowest dark:bg-dark-surface-container-lowest border border-outline-variant dark:border-dark-outline-variant rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
      <div className="relative aspect-4/3 overflow-hidden bg-surface-container dark:bg-dark-surface-container">
        <ImageWithFallback
          src={trip.image}
          alt={trip.title}
          fallbackTitle={trip.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-surface-enter"
        />
        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-surface-container-lowest dark:bg-dark-surface-container-lowest text-on-surface dark:text-dark-on-surface font-label text-label-md shadow-sm">
          {trip.category}
        </span>
      </div>

      <div className="p-gutter-md flex flex-col flex-1 gap-gutter-sm">
        <div className="flex items-center justify-between gap-gutter-sm">
          <span className="inline-flex items-center gap-1 text-secondary dark:text-dark-secondary font-label text-label-md">
            <span className="material-symbols-outlined text-body-md" aria-hidden="true">location_on</span>
            <span>{trip.location}</span>
          </span>
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-surface-container-low dark:bg-dark-surface-container text-on-surface dark:text-dark-on-surface font-label text-label-md">
            <span className="material-symbols-outlined text-body-md" aria-hidden="true">schedule</span>
            <span>{trip.durationLabel}</span>
          </span>
        </div>

        <h3 className="font-headline text-title-md text-on-surface dark:text-dark-on-surface">{trip.title}</h3>
        <p className="font-body text-body-md text-on-surface-variant dark:text-dark-on-surface-variant flex-1">{trip.summary}</p>

        <div className="pt-gutter-sm mt-auto border-t border-outline-variant dark:border-dark-outline-variant flex items-center justify-between gap-gutter-sm">
          <div>
            <span className="font-body text-body-sm text-on-surface-variant dark:text-dark-on-surface-variant">From</span>
            <p className="font-headline text-headline-sm text-primary dark:text-brand-sky tabular-nums">
              {formatPrice(trip.priceUsd, 'USD')}
            </p>
          </div>
          <Button size="md" onClick={() => onOpen(trip.id)}>View Details</Button>
        </div>
      </div>
    </article>
  );
}

export default TripsCard;
