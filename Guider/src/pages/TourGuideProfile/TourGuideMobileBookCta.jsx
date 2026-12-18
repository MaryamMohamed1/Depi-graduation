import { Button } from '../../components/ui/Button';

// Fixed bottom bar, shown below lg. Desktop uses TourGuideBookingSidebar.
export function TourGuideMobileBookCta({ guide, onContact, onBook }) {
  return (
    <div className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-surface-container-lowest dark:bg-dark-surface-container-lowest border-t border-outline-variant dark:border-dark-outline-variant px-gutter-md py-3 flex items-center justify-between gap-gutter-md shadow-lg">
      <div className="min-w-0">
        <span className="font-headline text-title-md text-on-surface dark:text-dark-on-surface block truncate">Explore with {guide.name.split(' ')[0]}</span>
        <p className="font-body text-body-sm text-on-surface-variant dark:text-dark-on-surface-variant">Request a private tour</p>
      </div>
      <div className="flex items-center gap-gutter-xs shrink-0">
        <Button variant="outline" size="sm" onClick={onContact}>Contact</Button>
        <Button size="sm" onClick={onBook}>Book</Button>
      </div>
    </div>
  );
}

export default TourGuideMobileBookCta;
