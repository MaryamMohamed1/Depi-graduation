import { useNavigate, useParams } from 'react-router-dom';
import { Navbar } from '../../components/Navbar';
import Footer from '../../components/Footer';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { ImageWithFallback } from '../../components/ImageWithFallback';
import { DESTINATIONS } from '../../data/guiderData';

export function AllDestinationDetails({ user, onNavigate, onNotify, theme, onThemeChange }) {
  const { destinationId } = useParams();
  const navigate = useNavigate();
  const destination = DESTINATIONS.find((item) => item.id === destinationId);

  const navbar = (
    <Navbar
      activePage="explore"
      onNavigate={onNavigate}
      onOpenAuth={onNavigate}
      isLoggedIn={Boolean(user)}
      user={user}
      theme={theme}
      onThemeChange={onThemeChange}
    />
  );
  const footer = (
    <Footer
      onNavigate={onNavigate}
      onExploreCategory={() => onNavigate('explore')}
      onNotify={onNotify}
    />
  );

  if (!destination) {
    return (
      <>
        {navbar}
        <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-gutter-xl py-section-sm">
          <Card className="p-gutter-lg flex flex-col items-start gap-gutter-md">
            <h1 className="font-headline text-headline-md text-on-surface dark:text-dark-on-surface">
              Destination not found
            </h1>
            <Button variant="primary" size="md" onClick={() => navigate('/explore')}>
              Back to Explore
            </Button>
          </Card>
        </main>
        {footer}
      </>
    );
  }

  const visitDetails = [
    ['Best time to visit', destination.bestTime],
    ['Typical duration', destination.duration],
    ['Opening hours', destination.hours],
    ['Entry fees', destination.fees],
    ['Address', destination.address],
    ['Coordinates', destination.coordinates],
  ];

  return (
    <>
      {navbar}

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-gutter-xl py-gutter-lg lg:py-gutter-xl flex flex-col gap-gutter-lg lg:gap-gutter-xl">
        <Button variant="outline" size="md" onClick={() => navigate('/explore')}>
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            arrow_back
          </span>
          <span>Back to Explore</span>
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-start">
          <section className="lg:col-span-8 flex flex-col gap-gutter-md min-w-0">
            <div className="relative aspect-[16/9] overflow-hidden rounded-lg bg-surface-container dark:bg-dark-surface-container">
              <ImageWithFallback
                src={destination.image}
                alt={`${destination.name} in ${destination.city}`}
                fallbackTitle={destination.name}
                className="w-full h-full object-cover"
              />
              <span className="absolute top-3 left-3 inline-flex items-center px-2.5 py-1 rounded-full bg-surface-container-lowest dark:bg-dark-surface-container-lowest text-on-surface dark:text-dark-on-surface font-label text-label-md shadow-sm">
                {destination.category}
              </span>
            </div>

            <div className="flex flex-col gap-gutter-sm">
              <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                <span className="font-label text-label-md text-secondary dark:text-dark-secondary">
                  {destination.city}, Egypt
                </span>
                <span className="inline-flex items-center gap-1 font-label text-label-md text-on-surface dark:text-dark-on-surface">
                  <span
                    className="material-symbols-outlined text-body-md text-accent dark:text-dark-accent"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                    aria-hidden="true"
                  >
                    star
                  </span>
                  {destination.rating.toFixed(1)}
                </span>
              </div>
              <h1 className="font-headline text-headline-lg text-on-surface dark:text-dark-on-surface">
                {destination.name}
              </h1>
              <p className="font-body text-body-lg text-on-surface-variant dark:text-dark-on-surface-variant">
                {destination.desc}
              </p>
            </div>
          </section>

          <Card className="lg:col-span-4 p-gutter-lg flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-sm text-on-surface dark:text-dark-on-surface">
              Plan Your Visit
            </h2>
            <dl className="flex flex-col divide-y divide-outline-variant dark:divide-dark-outline-variant">
              {visitDetails.map(([label, value]) => (
                <div key={label} className="py-gutter-sm first:pt-0 last:pb-0">
                  <dt className="font-label text-label-sm text-on-surface-variant dark:text-dark-on-surface-variant">
                    {label}
                  </dt>
                  <dd className="font-body text-body-md text-on-surface dark:text-dark-on-surface">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg">
          <Card className="p-gutter-lg flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-sm text-on-surface dark:text-dark-on-surface">
              Highlights
            </h2>
            <ul className="flex flex-col gap-gutter-sm">
              {destination.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex items-start gap-gutter-sm font-body text-body-md text-on-surface-variant dark:text-dark-on-surface-variant"
                >
                  <span
                    className="material-symbols-outlined text-secondary dark:text-dark-secondary"
                    aria-hidden="true"
                  >
                    check_circle
                  </span>
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </Card>

          <Card className="p-gutter-lg flex flex-col gap-gutter-sm">
            <h2 className="font-headline text-headline-sm text-on-surface dark:text-dark-on-surface">
              Local Tip
            </h2>
            <p className="font-body text-body-md text-on-surface-variant dark:text-dark-on-surface-variant">
              {destination.localTip}
            </p>
          </Card>
        </div>

        {destination.nearby.length > 0 && (
          <Card className="p-gutter-lg flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-sm text-on-surface dark:text-dark-on-surface">
              Nearby Places
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
              {destination.nearby.map((place) => (
                <li
                  key={place.id}
                  className="flex items-center justify-between gap-gutter-sm rounded-md bg-surface-container-low dark:bg-dark-surface-container-low p-gutter-sm"
                >
                  <span className="font-label text-label-md text-on-surface dark:text-dark-on-surface">
                    {place.name}
                  </span>
                  <span className="font-body text-body-sm text-on-surface-variant dark:text-dark-on-surface-variant">
                    {place.distance}
                  </span>
                </li>
              ))}
            </ul>
          </Card>
        )}
      </main>

      {footer}
    </>
  );
}

export default AllDestinationDetails;
