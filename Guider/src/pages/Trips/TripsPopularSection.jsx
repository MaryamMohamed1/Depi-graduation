import { TripsCard } from './TripsCard';

// Desktop only. The mobile design has no popular row.
export function TripsPopularSection({ trips, onOpen }) {
  return (
    <section aria-labelledby="popular-trips-heading" className="hidden lg:block max-w-7xl mx-auto w-full px-gutter-xl pt-section-sm pb-gutter-xl">
      <div className="mb-gutter-lg">
        <h2 id="popular-trips-heading" className="font-headline text-headline-lg text-on-surface dark:text-dark-on-surface">Popular Trips</h2>
        <p className="font-body text-body-lg text-on-surface-variant dark:text-dark-on-surface-variant">Explore experiences travelers love.</p>
      </div>
      <div className="grid grid-cols-3 gap-gutter-lg items-stretch">
        {trips.map((trip) => (
          <TripsCard key={trip.id} trip={trip} onOpen={onOpen} />
        ))}
      </div>
    </section>
  );
}

export default TripsPopularSection;
