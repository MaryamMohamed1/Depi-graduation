import { TRIPS, formatPrice } from '../../data/guiderData';
import { ImageWithFallback } from '../../components/ImageWithFallback';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';

export function CuratedTripsAISection({
  currency = 'USD',
  onNavigate,
  onSelectTrip,
}) {
  const popularTrips = TRIPS.slice(0, 2);

  return (
    <section className="bg-surface-container-low dark:bg-dark-surface-container-low border-y border-outline-variant dark:border-dark-outline-variant transition-colors duration-state-change">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-gutter-xl py-section-sm flex flex-col gap-gutter-lg">
        <div className="flex flex-wrap items-end justify-between gap-gutter-md">
          <div>
            <h2 className="font-headline text-headline-lg text-on-surface dark:text-dark-on-surface">
              Curated Multi-Day Trips &amp; AI Planning
            </h2>
            <p className="font-body text-body-lg text-on-surface-variant dark:text-dark-on-surface-variant">
              Choose a ready-made route with local guides or generate a tailored itinerary in seconds.
            </p>
          </div>
          <Button variant="outline" size="md" onClick={() => onNavigate('trips')}>
            View All Trips
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
          {popularTrips.map((trip) => (
            <Card key={trip.id} variant="action" className="lg:col-span-4 flex flex-col h-full group">
              <div className="relative aspect-[16/10] overflow-hidden bg-surface-container dark:bg-dark-surface-container">
                <ImageWithFallback
                  src={trip.image}
                  alt={trip.title}
                  fallbackTitle={trip.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-surface-enter"
                />
                <span className="absolute top-3 left-3 inline-flex items-center px-2.5 py-1 rounded-full bg-surface-container-lowest dark:bg-dark-surface-container-lowest text-on-surface dark:text-dark-on-surface font-label text-label-md shadow-sm">
                  {trip.durationLabel}
                </span>
              </div>
              <div className="p-gutter-md flex flex-col flex-1 gap-gutter-sm">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-label text-label-md text-secondary dark:text-dark-secondary">
                    {trip.location}
                  </span>
                  <span className="font-headline text-title-md text-primary dark:text-brand-sky tabular-nums">
                    {formatPrice(trip.priceUsd, currency)}
                  </span>
                </div>
                <h3 className="font-headline text-headline-sm text-on-surface dark:text-dark-on-surface">
                  {trip.title}
                </h3>
                <p className="font-body text-body-md text-on-surface-variant dark:text-dark-on-surface-variant flex-1">
                  {trip.summary}
                </p>
                <div className="pt-gutter-sm border-t border-outline-variant dark:border-dark-outline-variant">
                  <Button variant="primary" size="md" fullWidth onClick={() => onSelectTrip(trip)}>
                    View Trip Itinerary
                  </Button>
                </div>
              </div>
            </Card>
          ))}

          {/* AI Trip Planner Featured Card */}
          <Card
            variant="accent"
            className="lg:col-span-4 p-gutter-lg flex flex-col justify-between gap-gutter-md bg-accent-container/45 dark:bg-dark-surface-container"
          >
            <div className="flex flex-col gap-gutter-sm">
              <span className="inline-flex items-center gap-1.5 self-start px-3 py-1 rounded-full bg-accent-container dark:bg-dark-accent-container text-on-accent-container dark:text-dark-on-accent-container font-label text-label-md">
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                  auto_awesome
                </span>
                <span>Smart Itinerary Builder</span>
              </span>
              <h3 className="font-headline text-headline-md text-on-surface dark:text-dark-on-surface">
                Design Your Custom Egypt Journey with AI
              </h3>
              <p className="font-body text-body-md text-on-surface-variant dark:text-dark-on-surface-variant">
                Pick your cities, dates, budget, and travel interests to receive a balanced day-by-day plan with budget breakdowns and interactive map pins.
              </p>
              <ul className="flex flex-col gap-1.5 pt-gutter-xs font-body text-body-sm text-on-surface dark:text-dark-on-surface">
                <li className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-body-md text-secondary dark:text-dark-secondary" aria-hidden="true">
                    check_circle
                  </span>
                  <span>Day-by-day curated schedule &amp; pacing</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-body-md text-secondary dark:text-dark-secondary" aria-hidden="true">
                    check_circle
                  </span>
                  <span>Live AI chat to refine stops or budget</span>
                </li>
              </ul>
            </div>
            <Button variant="accent" size="lg" fullWidth onClick={() => onNavigate('ai-planner')}>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                auto_awesome
              </span>
              <span>Start AI Trip Planner</span>
            </Button>
          </Card>
        </div>
      </div>
    </section>
  );
}
