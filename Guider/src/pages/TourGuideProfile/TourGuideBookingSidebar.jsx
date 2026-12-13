import { Button } from '../../components/ui/Button';

// Desktop sticky sidebar. Mobile uses TourGuideMobileBookCta instead.
export function TourGuideBookingSidebar({ onBook }) {
  return (
    <aside className="hidden lg:flex lg:col-span-4 sticky top-24 bg-surface-container-lowest dark:bg-dark-surface-container-lowest border border-outline-variant dark:border-dark-outline-variant rounded-lg p-gutter-lg shadow-sm flex-col gap-gutter-md">
      <h2 className="font-headline text-headline-sm text-on-surface dark:text-dark-on-surface">Explore with This Guide</h2>
      <p className="font-body text-body-md text-on-surface-variant dark:text-dark-on-surface-variant">
        Request a guided experience tailored to your travel plans. Choose your preferred date, duration, and meeting point.
      </p>
      <Button size="lg" fullWidth onClick={onBook}>Book This Guide</Button>
      <div className="flex items-start gap-gutter-xs p-3 rounded bg-pending-container dark:bg-dark-pending-container text-on-pending-container dark:text-dark-on-pending-container">
        <span className="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">info</span>
        <p className="font-body text-body-sm">
          Independent guide booking request: starts as <strong>Pending</strong> until the guide reviews and accepts your request.
        </p>
      </div>
    </aside>
  );
}

export default TourGuideBookingSidebar;
