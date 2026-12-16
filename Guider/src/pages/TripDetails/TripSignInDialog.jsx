import { Button } from '../../components/ui/Button';

const HEADING = 'font-headline text-on-surface dark:text-dark-on-surface';
const MUTED = 'text-on-surface-variant dark:text-dark-on-surface-variant';

// Shown to guests who press Book. Opened and closed through the ref.
export function TripSignInDialog({ ref, tripTitle, onClose, onSignIn }) {
  return (
    <dialog
      ref={ref}
      aria-labelledby="td-gate-title"
      className="m-auto w-[calc(100%-2rem)] max-w-md rounded-lg bg-surface-container-lowest dark:bg-dark-surface-container-lowest text-on-surface dark:text-dark-on-surface border border-outline-variant dark:border-dark-outline-variant p-gutter-lg shadow-xl backdrop:bg-scrim/50"
    >
      <header className="flex items-start justify-between gap-gutter-md mb-gutter-md">
        <div>
          <h2 id="td-gate-title" className={`${HEADING} text-headline-sm`}>Sign in to request this booking</h2>
          <p className={`font-body text-body-sm ${MUTED} mt-1`}>You will return to {tripTitle} to complete your request.</p>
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
      <footer className="flex items-center justify-end gap-gutter-sm pt-2">
        <Button variant="outline" size="md" onClick={onClose}>Cancel</Button>
        <Button size="md" onClick={onSignIn}>Log In &amp; Continue</Button>
      </footer>
    </dialog>
  );
}

export default TripSignInDialog;
