import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { ImageWithFallback } from '../../components/ImageWithFallback';

export function ShareHiddenGemConfirmation({
  name,
  imageUrl,
  onViewContributions,
  onShareAnother,
}) {
  return (
    <Card
      variant="elevated"
      className="flex flex-col items-center gap-gutter-lg p-section-sm text-center"
    >
      <span className="flex h-16 w-16 items-center justify-center rounded-full bg-pending-container text-on-pending-container dark:bg-dark-pending-container dark:text-dark-on-pending-container">
        <span className="material-symbols-outlined text-headline-lg" aria-hidden="true">
          hourglass_top
        </span>
      </span>
      <div className="flex max-w-md flex-col gap-gutter-sm">
        <span className="inline-flex self-center rounded-full bg-pending-container px-3 py-1 font-label text-label-md text-on-pending-container dark:bg-dark-pending-container dark:text-dark-on-pending-container">
          Pending Review
        </span>
        <h1 className="font-headline text-headline-lg text-on-surface dark:text-dark-on-surface">
          Your Hidden Gem has been submitted successfully!
        </h1>
        <p className="font-body text-body-lg text-on-surface-variant dark:text-dark-on-surface-variant">
          Thank you for sharing <span className="font-semibold text-on-surface dark:text-dark-on-surface">{name}</span> with the Guider community. Your recommendation is now pending review.
        </p>
      </div>
      {imageUrl && (
        <div className="aspect-[16/9] w-full max-w-sm overflow-hidden rounded-lg border border-outline-variant dark:border-dark-outline-variant">
          <ImageWithFallback
            src={imageUrl}
            alt={name}
            fallbackTitle={name}
            className="h-full w-full object-cover"
          />
        </div>
      )}
      <div className="flex flex-wrap justify-center gap-gutter-sm">
        <Button variant="primary" size="lg" onClick={onViewContributions}>
          View My Contributions
        </Button>
        <Button variant="outline" size="lg" onClick={onShareAnother}>
          Share Another Spot
        </Button>
      </div>
    </Card>
  );
}
