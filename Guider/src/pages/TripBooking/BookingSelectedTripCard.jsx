import { ImageWithFallback } from '../../components/ImageWithFallback';

const HEADING = 'font-headline text-on-surface dark:text-dark-on-surface';
const MUTED = 'text-on-surface-variant dark:text-dark-on-surface-variant';

export function BookingSelectedTripCard({ trip, priceLabel }) {
  return (
    <div className="bg-surface-container-lowest dark:bg-dark-surface-container-lowest border border-outline-variant dark:border-dark-outline-variant rounded-lg overflow-hidden shadow-sm">
      <ImageWithFallback src={trip.image} alt={trip.title} fallbackTitle={trip.title} className="w-full aspect-4/3 object-cover" />
      <div className="p-gutter-md flex flex-col gap-2">
        <span className="font-label text-label-md text-secondary dark:text-dark-secondary">
          {trip.location} • {trip.durationLabel}
        </span>
        <h2 className={`${HEADING} text-title-md`}>{trip.title}</h2>
        <p className="font-headline text-headline-sm text-primary dark:text-brand-sky tabular-nums pt-2 border-t border-outline-variant dark:border-dark-outline-variant">
          {priceLabel}{' '}
          <span className={`font-body text-body-sm font-normal ${MUTED}`}>per traveler</span>
        </p>
      </div>
    </div>
  );
}

export default BookingSelectedTripCard;
