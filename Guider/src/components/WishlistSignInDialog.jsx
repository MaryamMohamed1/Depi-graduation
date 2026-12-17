import { Button } from './ui/Button';

export function WishlistSignInDialog({
  ref,
  destinationName,
  title,
  message,
  actionLabel = 'Log In & Continue',
  onClose,
  onSignIn,
}) {
  return (
    <dialog
      ref={ref}
      aria-labelledby="wishlist-login-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className="m-auto w-[calc(100%-2rem)] max-w-md rounded-lg bg-surface-container-lowest dark:bg-dark-surface-container-lowest text-on-surface dark:text-dark-on-surface border border-outline-variant dark:border-dark-outline-variant p-gutter-lg shadow-xl backdrop:bg-scrim/50"
    >
      <header className="flex items-start justify-between gap-gutter-md mb-gutter-md">
        <div>
          <h2 id="wishlist-login-title" className="font-headline text-headline-sm text-on-surface dark:text-dark-on-surface">
            {title || 'Sign in to save this place'}
          </h2>
          <p className="font-body text-body-sm text-on-surface-variant dark:text-dark-on-surface-variant mt-1">
            {message || `Log in to add ${destinationName} to your Wishlist.`}
          </p>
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
        <Button size="md" onClick={onSignIn}>{actionLabel}</Button>
      </footer>
    </dialog>
  );
}

export default WishlistSignInDialog;
