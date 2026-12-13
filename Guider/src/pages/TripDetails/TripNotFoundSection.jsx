import { Button } from '../../components/ui/Button';

export function TripNotFoundSection({ onGoHome }) {
  return (
    <main className="flex-1 max-w-3xl mx-auto w-full px-4 sm:px-6 py-section-sm text-center flex flex-col items-center gap-gutter-md">
      <h1 className="font-headline text-headline-md text-on-surface dark:text-dark-on-surface">We couldn&apos;t find that trip</h1>
      <p className="font-body text-body-md text-on-surface-variant dark:text-dark-on-surface-variant">It may have been removed, or the link has a typo.</p>
      <Button size="lg" onClick={onGoHome}>Back to Home</Button>
    </main>
  );
}

export default TripNotFoundSection;
