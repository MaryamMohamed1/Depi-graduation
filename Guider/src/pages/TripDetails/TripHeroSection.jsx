import { useNavigate } from 'react-router-dom';
import { ImageWithFallback } from '../../components/ImageWithFallback';

const MUTED = 'text-on-surface-variant dark:text-dark-on-surface-variant';
const ICON_SECONDARY = 'text-secondary dark:text-dark-secondary';

export function TripHeroSection({ trip, priceLabel }) {
  const navigate = useNavigate();
  const thumbs = trip.gallery.filter((src) => src !== trip.image).slice(0, 2);

  return (
    <>
      <button
        type="button"
        onClick={() => navigate('/trips')}
        className="lg:hidden inline-flex items-center gap-1 self-start font-label text-label-md text-primary dark:text-brand-sky cursor-pointer"
      >
        <span className="material-symbols-outlined text-title-md" aria-hidden="true">arrow_back</span>
        <span>Back to Trips</span>
      </button>

      <nav aria-label="Breadcrumb" className={`hidden lg:flex items-center gap-gutter-xs font-label text-label-md ${MUTED}`}>
        <button type="button" onClick={() => navigate('/trips')} className="hover:text-primary dark:hover:text-brand-sky cursor-pointer">
          Trips
        </button>
        <span className="material-symbols-outlined text-body-md" aria-hidden="true">chevron_right</span>
        <span>{trip.location}</span>
        <span className="material-symbols-outlined text-body-md" aria-hidden="true">chevron_right</span>
        <span className="text-on-surface dark:text-dark-on-surface">{trip.title}</span>
      </nav>

      <section className="flex flex-wrap items-end justify-between gap-gutter-md">
        <div className="flex flex-col gap-gutter-xs min-w-0">
          <div className="flex flex-wrap items-center gap-x-gutter-sm gap-y-1">
            <span className="px-3 py-1 rounded-full bg-secondary-container dark:bg-dark-secondary-container text-on-secondary-container dark:text-dark-on-secondary-container font-label text-label-md">
              {trip.category}
            </span>
            <span className={`inline-flex items-center gap-1 font-label text-label-md ${MUTED}`}>
              <span className={`material-symbols-outlined text-body-md ${ICON_SECONDARY}`} aria-hidden="true">location_on</span>
              <span>{trip.location}</span>
            </span>
            <span className={`inline-flex items-center gap-1 font-label text-label-md ${MUTED}`}>
              <span className={`material-symbols-outlined text-body-md ${ICON_SECONDARY}`} aria-hidden="true">schedule</span>
              <span>{trip.durationLabel}</span>
            </span>
          </div>
          <h1 className="font-headline text-on-surface dark:text-dark-on-surface text-headline-md lg:text-headline-lg">{trip.title}</h1>
        </div>
        <div className="lg:text-right">
          <span className={`font-body text-body-sm ${MUTED}`}>Price per traveler</span>
          <p className="font-headline text-headline-md lg:text-headline-lg text-primary dark:text-brand-sky tabular-nums">{priceLabel}</p>
        </div>
      </section>

      {/* Mobile: one image. Desktop: hero plus two thumbnails. */}
      <section className="lg:hidden aspect-[4/3] rounded-lg overflow-hidden bg-surface-container dark:bg-dark-surface-container">
        <ImageWithFallback src={trip.image} alt={trip.title} fallbackTitle={trip.title} className="w-full h-full object-cover" />
      </section>
      <section className="hidden lg:grid grid-cols-12 gap-gutter-md">
        <div className="col-span-8 aspect-[16/10] rounded-lg overflow-hidden bg-surface-container dark:bg-dark-surface-container">
          <ImageWithFallback src={trip.image} alt={trip.title} fallbackTitle={trip.title} className="w-full h-full object-cover" />
        </div>
        <div className="col-span-4 grid grid-rows-2 gap-gutter-md">
          {thumbs.map((src) => (
            <div key={src} className="rounded-lg overflow-hidden bg-surface-container dark:bg-dark-surface-container">
              <ImageWithFallback src={src} alt={trip.title} fallbackTitle={trip.title} className="w-full h-full object-cover" />
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

export default TripHeroSection;
