import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';

export function HiddenGemsCalloutSection({ onNavigate }) {
  return (
    <section className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-gutter-xl py-section-sm">
      <Card variant="elevated" className="p-gutter-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-lg">
        <div className="flex items-start gap-gutter-md max-w-2xl">
          <span className="w-12 h-12 rounded-md bg-accent-container dark:bg-dark-accent-container text-on-accent-container dark:text-dark-on-accent-container flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
              add_location_alt
            </span>
          </span>
          <div className="flex flex-col gap-gutter-xs">
            <h2 className="font-headline text-headline-sm text-on-surface dark:text-dark-on-surface">
              Know an Undiscovered Spot in Egypt?
            </h2>
            <p className="font-body text-body-md text-on-surface-variant dark:text-dark-on-surface-variant">
              Help fellow curious travelers find quiet Nile viewpoints, artisan workshops, and oasis cafés by sharing a Hidden Gem with the Guider community.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-gutter-sm shrink-0">
          <Button variant="primary" size="lg" onClick={() => onNavigate('share-hidden-gem')}>
            <span>Share a Hidden Gem</span>
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              arrow_forward
            </span>
          </Button>
        </div>
      </Card>
    </section>
  );
}
