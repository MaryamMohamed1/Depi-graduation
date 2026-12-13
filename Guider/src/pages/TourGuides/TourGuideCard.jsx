import { Button } from '../../components/ui/Button';
import { ImageWithFallback } from '../../components/ImageWithFallback';

const MUTED = 'text-on-surface-variant dark:text-dark-on-surface-variant';

export function TourGuideCard({ guide, onContact, onViewProfile }) {
  return (
    <article className="group flex flex-col h-full bg-surface-container-lowest dark:bg-dark-surface-container-lowest border border-outline-variant dark:border-dark-outline-variant rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
      <div className="aspect-[4/3] overflow-hidden bg-surface-container dark:bg-dark-surface-container">
        <ImageWithFallback
          src={guide.image}
          alt={`${guide.name}, local tour guide in ${guide.city}`}
          fallbackTitle={guide.name}
          fallbackIcon="person"
          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-surface-enter"
        />
      </div>

      <div className="p-gutter-md flex flex-col flex-1 gap-gutter-sm">
        <div className="flex items-center justify-between gap-gutter-xs flex-wrap">
          <span className="inline-flex items-center gap-1 text-secondary dark:text-dark-secondary font-label text-label-md">
            <span className="material-symbols-outlined text-body-md" aria-hidden="true">location_on</span>
            <span>{guide.city}</span>
          </span>
          <span className="px-2.5 py-0.5 rounded-full bg-surface-container-low dark:bg-dark-surface-container text-on-surface dark:text-dark-on-surface font-label text-label-md">
            {guide.specialization}
          </span>
        </div>

        <h3 className="font-headline text-title-md text-on-surface dark:text-dark-on-surface">{guide.name}</h3>
        <p className={`font-body text-body-sm ${MUTED} flex-1`}>{guide.bio}</p>

        <div className="flex flex-wrap gap-1 pt-1">
          {guide.languages.map((lang) => (
            <span key={lang} className="px-2 py-0.5 rounded bg-secondary-container dark:bg-dark-secondary-container text-on-secondary-container dark:text-dark-on-secondary-container font-label text-label-md">
              {lang}
            </span>
          ))}
        </div>

        <div className="pt-gutter-sm mt-auto border-t border-outline-variant dark:border-dark-outline-variant grid grid-cols-2 gap-gutter-sm">
          <Button variant="outline" size="md" onClick={() => onContact(guide)}>Contact Guide</Button>
          <Button size="md" onClick={() => onViewProfile(guide.id)}>View Profile</Button>
        </div>
      </div>
    </article>
  );
}

export default TourGuideCard;
