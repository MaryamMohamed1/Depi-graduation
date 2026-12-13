import { Button } from '../../components/ui/Button';
import { ImageWithFallback } from '../../components/ImageWithFallback';

const MUTED = 'text-on-surface-variant dark:text-dark-on-surface-variant';

export function TourGuideProfileHeader({ guide, onContactClick, onBookClick }) {
  const experience = guide.yearsExperience ? `${guide.yearsExperience} Years Experience` : null;

  return (
    <section className="bg-surface-container-lowest dark:bg-dark-surface-container-lowest border border-outline-variant dark:border-dark-outline-variant rounded-lg p-gutter-md lg:p-gutter-xl flex flex-col lg:flex-row lg:items-center lg:justify-between gap-gutter-lg shadow-sm">
      <div className="flex items-center gap-gutter-md lg:gap-gutter-lg min-w-0">
        <ImageWithFallback
          src={guide.image}
          alt={guide.name}
          fallbackTitle={guide.name}
          fallbackIcon="person"
          className="w-24 h-24 lg:w-32 lg:h-32 rounded-lg object-cover object-top border border-outline-variant dark:border-dark-outline-variant shrink-0"
        />
        <div className="flex flex-col gap-gutter-xs min-w-0">
          <div className="flex flex-wrap items-center gap-gutter-sm">
            <span className="px-3 py-1 rounded-full bg-secondary-container dark:bg-dark-secondary-container text-on-secondary-container dark:text-dark-on-secondary-container font-label text-label-md">
              {guide.specialization}
            </span>
            <span className={`inline-flex items-center gap-1 font-label text-label-md ${MUTED}`}>
              <span className="material-symbols-outlined text-body-md text-secondary dark:text-dark-secondary" aria-hidden="true">location_on</span>
              <span>{guide.city}, Egypt</span>
            </span>
          </div>
          <h1 className="font-headline text-headline-md lg:text-headline-lg text-on-surface dark:text-dark-on-surface">{guide.name}</h1>
          {experience && <p className={`font-label text-label-md ${MUTED}`}>{experience}</p>}
          <div className="hidden lg:flex items-center gap-gutter-xs pt-1 flex-wrap">
            <span className={`font-label text-label-md ${MUTED} mr-1`}>Languages:</span>
            {guide.languages.map((lang) => (
              <span key={lang} className="px-2.5 py-0.5 rounded bg-surface-container-low dark:bg-dark-surface-container font-label text-label-md text-on-surface dark:text-dark-on-surface">
                {lang}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Desktop actions. Mobile uses the bottom bar instead. */}
      <div className="hidden lg:flex items-center gap-gutter-sm shrink-0">
        <Button variant="outline" size="lg" onClick={onContactClick}>Contact Guide</Button>
        <Button size="lg" onClick={onBookClick}>Book This Guide</Button>
      </div>
    </section>
  );
}

export default TourGuideProfileHeader;
