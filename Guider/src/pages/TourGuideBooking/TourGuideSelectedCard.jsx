import { ImageWithFallback } from '../../components/ImageWithFallback';

export function TourGuideSelectedCard({ guide }) {
  return (
    <div className="bg-surface-container-lowest dark:bg-dark-surface-container-lowest border border-outline-variant dark:border-dark-outline-variant rounded-lg overflow-hidden shadow-sm">
      <ImageWithFallback src={guide.image} alt={guide.name} fallbackTitle={guide.name} fallbackIcon="person" className="w-full aspect-[4/3] object-cover object-top" />
      <div className="p-gutter-md flex flex-col gap-2">
        <span className="font-label text-label-md text-secondary dark:text-dark-secondary">{guide.city}, Egypt</span>
        <h2 className="font-headline text-title-md text-on-surface dark:text-dark-on-surface">{guide.name}</h2>
        <span className="font-label text-label-md text-on-surface-variant dark:text-dark-on-surface-variant">{guide.specialization}</span>
      </div>
    </div>
  );
}

export default TourGuideSelectedCard;
