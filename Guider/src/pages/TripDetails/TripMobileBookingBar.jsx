import { Button } from '../../components/ui/Button';

// Fixed bottom bar, shown on screens below lg. Desktop uses TripBookingSidebar.
export function TripMobileBookingBar({ priceLabel, disabled, onBook }) {
  return (
    <div className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-surface-container-lowest dark:bg-dark-surface-container-lowest border-t border-outline-variant dark:border-dark-outline-variant px-gutter-md py-3 flex items-center justify-between gap-gutter-md shadow-lg">
      <div>
        <span className="font-body text-body-sm text-on-surface-variant dark:text-dark-on-surface-variant">Request booking</span>
        <p className="font-headline text-headline-sm text-primary dark:text-brand-sky tabular-nums">
          {priceLabel}{' '}
          <span className="font-body text-body-sm font-normal text-on-surface-variant dark:text-dark-on-surface-variant">/ person</span>
        </p>
      </div>
      <Button size="lg" disabled={disabled} onClick={onBook}>Book This Trip</Button>
    </div>
  );
}

export default TripMobileBookingBar;
