import { useState } from 'react';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { api } from '../../lib/api';
import { friendlyAuthError } from '../../lib/authMessages';

export function ForgotPassword({
  pendingActionLabel,
  pendingActionMessage,
  initialEmail = '',
  onSwitchMode,
  onCancel,
}) {
  const [recoveryStep, setRecoveryStep] = useState('email'); // 'email' | 'sent' | 'done'
  const [email, setEmail] = useState(initialEmail);
  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleRecoverySubmit = async (e) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg('Please enter the email address you used when creating your Guider account.');
      return;
    }
    setErrorMsg('');
    setIsSubmitting(true);
    const result = await api.forgotPassword(email.trim());
    setIsSubmitting(false);
    if (result.error) {
      setErrorMsg(friendlyAuthError(result.error));
      return;
    }
    setRecoveryStep('sent');
  };

  return (
    <div className="max-w-lg mx-auto w-full px-4 sm:px-6 py-section-sm flex flex-col gap-gutter-lg">
      {(pendingActionMessage || pendingActionLabel) && (
        <div className="p-gutter-md rounded-md bg-primary-container dark:bg-dark-primary-container text-on-primary-container dark:text-dark-on-primary-container border border-primary/20 dark:border-brand-sky/30 flex items-center gap-gutter-sm">
          <span className="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">
            redo
          </span>
          <p className="font-body text-body-sm">
            {pendingActionMessage ?? (
              <>Sign in after recovery to continue: <span className="font-semibold">{pendingActionLabel}</span></>
            )}
          </p>
        </div>
      )}

      <Card variant="elevated" className="p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-lg">


        {errorMsg && (
          <div role="alert" aria-live="polite" className="flex items-start gap-gutter-sm p-3 rounded bg-error-container dark:bg-dark-error-container text-on-error-container dark:text-dark-on-error-container font-body text-body-sm">
            <span className="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">error</span>
            <span>{errorMsg}</span>
          </div>
        )}

        <div className="flex flex-col gap-gutter-md">
          {recoveryStep === 'email' && (
            <form onSubmit={handleRecoverySubmit} className="flex flex-col gap-gutter-md">
              <div>
                <h1 className="font-headline text-headline-md">Reset Your Password</h1>
                <p className="font-body text-body-md text-on-surface-variant dark:text-dark-on-surface-variant">
                  Enter your email address and we will send a password recovery link.
                </p>
              </div>
              <div className="flex flex-col gap-1">
                <label htmlFor="auth-rec-email" className="font-label text-label-md">
                  Account Email
                </label>
                <input
                  id="auth-rec-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full py-2.5 px-3 rounded border border-outline-variant dark:border-dark-outline-variant bg-surface-container-lowest dark:bg-dark-surface-container-low text-on-surface dark:text-dark-on-surface placeholder:text-on-surface-variant dark:placeholder:text-dark-on-surface-variant font-body text-body-md caret-primary dark:caret-dark-primary focus:outline-none focus:border-secondary dark:focus:border-dark-secondary focus:ring-1 focus:ring-secondary dark:focus:ring-dark-secondary"
                  required
                />
              </div>
              <Button type="submit" variant="primary" size="lg" fullWidth disabled={isSubmitting}>
                {isSubmitting ? 'Sending…' : 'Send Recovery Link'}
              </Button>
            </form>
          )}

          {recoveryStep === 'sent' && (
            <div className="text-center flex flex-col items-center gap-gutter-md py-2">
              <span className="w-12 h-12 rounded-full bg-success-container dark:bg-dark-success-container text-success dark:text-dark-success flex items-center justify-center">
                <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                  mark_email_read
                </span>
              </span>
              <h2 className="font-headline text-headline-sm">Check Your Inbox</h2>
              <p className="font-body text-body-md text-on-surface-variant dark:text-dark-on-surface-variant">
                A recovery link has been sent to <span className="font-semibold">{email}</span>.
              </p>
              <p className="font-body text-body-sm text-on-surface-variant">Use the link in the email to choose a new password.</p>
            </div>
          )}

          {recoveryStep === 'done' && (
            <div className="text-center flex flex-col items-center gap-gutter-md py-2">
              <h2 className="font-headline text-headline-sm">Password Updated</h2>
              <p className="font-body text-body-md text-on-surface-variant dark:text-dark-on-surface-variant">
                You can now sign back into your Guider account.
              </p>
              <Button variant="primary" size="md" onClick={() => onSwitchMode('login')}>
                Return to Log In
              </Button>
            </div>
          )}
        </div>

        <div className="pt-gutter-sm border-t border-outline-variant dark:border-dark-outline-variant flex justify-between items-center">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => onSwitchMode('login')}
              className="font-label text-label-md text-secondary dark:text-dark-secondary hover:underline cursor-pointer"
            >
              Back to Log In
            </button>
            <button
              type="button"
              onClick={() => onSwitchMode('signup')}
              className="font-label text-label-md text-secondary dark:text-dark-secondary hover:underline cursor-pointer"
            >
              Create Account
            </button>
          </div>
          <button
            type="button"
            onClick={onCancel}
            className="font-label text-label-md text-on-surface-variant dark:text-dark-on-surface-variant hover:text-primary dark:hover:text-brand-sky cursor-pointer"
          >
            ← Continue Browsing as Guest
          </button>
        </div>
      </Card>
    </div>
  );
}

export default ForgotPassword;
