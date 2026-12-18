import { Button } from '../../components/ui/Button';

const MUTED = 'text-on-surface-variant dark:text-dark-on-surface-variant';

// Quick contact dialog from the list page. Opened and closed through the ref.
export function TourGuidesContactDialog({ ref, guide, onClose }) {
  const phoneHref = guide ? `tel:${guide.phone.replace(/[^\d+]/g, '')}` : undefined;
  const emailHref = guide
    ? `mailto:${guide.email}?subject=${encodeURIComponent(`Tour inquiry for ${guide.name}`)}&body=${encodeURIComponent(`Hello ${guide.name},\n\nI would like to ask about a private tour.\n\nThank you.`)}`
    : undefined;

  return (
    <dialog
      ref={ref}
      aria-labelledby="tg-contact-title"
      className="m-auto w-[calc(100%-2rem)] max-w-md rounded-lg bg-surface-container-lowest dark:bg-dark-surface-container-lowest text-on-surface dark:text-dark-on-surface border border-outline-variant dark:border-dark-outline-variant p-gutter-lg shadow-xl backdrop:bg-scrim/50"
    >
      <header className="flex items-start justify-between gap-gutter-md mb-gutter-md">
        <div>
          <h2 id="tg-contact-title" className="font-headline text-headline-sm text-on-surface dark:text-dark-on-surface">
            Contact {guide?.name ?? 'Guide'}
          </h2>
          <p className={`font-body text-body-sm ${MUTED}`}>Reach out directly using the available profile channels.</p>
        </div>
        <button
          type="button"
          aria-label="Close"
          onClick={onClose}
          className="w-8 h-8 shrink-0 rounded-full flex items-center justify-center text-on-surface-variant dark:text-dark-on-surface-variant hover:bg-surface-container-low dark:hover:bg-dark-surface-container-low cursor-pointer"
        >
          <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">close</span>
        </button>
      </header>

      {guide && (
        <div className="flex flex-col gap-gutter-sm mb-gutter-lg">
          <a
            href={emailHref}
            aria-label={`Email ${guide.name}`}
            className="p-3 rounded bg-surface-container-low dark:bg-dark-surface-container-low border border-outline-variant dark:border-dark-outline-variant flex items-center gap-3 hover:border-secondary dark:hover:border-dark-secondary transition-colors"
          >
            <span className="material-symbols-outlined text-secondary dark:text-dark-secondary text-headline-sm" aria-hidden="true">mail</span>
            <div>
              <span className={`font-label text-label-md ${MUTED}`}>Email</span>
              <p className="font-body text-body-md text-on-surface dark:text-dark-on-surface break-all">{guide.email}</p>
            </div>
          </a>
          <a
            href={phoneHref}
            aria-label={`Call ${guide.name}`}
            className="p-3 rounded bg-surface-container-low dark:bg-dark-surface-container-low border border-outline-variant dark:border-dark-outline-variant flex items-center gap-3 hover:border-secondary dark:hover:border-dark-secondary transition-colors"
          >
            <span className="material-symbols-outlined text-secondary dark:text-dark-secondary text-headline-sm" aria-hidden="true">call</span>
            <div>
              <span className={`font-label text-label-md ${MUTED}`}>Phone</span>
              <p className="font-body text-body-md text-on-surface dark:text-dark-on-surface">{guide.phone}</p>
            </div>
          </a>
        </div>
      )}

      <footer className="flex justify-end">
        <Button size="md" onClick={onClose}>Close</Button>
      </footer>
    </dialog>
  );
}

export default TourGuidesContactDialog;
