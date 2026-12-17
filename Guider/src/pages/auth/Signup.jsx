import { useState } from 'react';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { api } from '../../lib/api';
import { friendlyAuthError } from '../../lib/authMessages';

export function SignUp({
  pendingActionLabel,
  pendingActionMessage,
  onCompleteAuth,
  onSwitchMode,
  onCancel,
}) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isRegistered, setIsRegistered] = useState(false);

  const passwordChecks = {
    length: password.length >= 8,
    number: /\d/.test(password),
    upper: /[A-Z]/.test(password),
  };

  const handleSignupSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim()) {
      setErrorMsg('Please tell us your name so we can personalize your Guider account.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg('Please enter a valid email address, such as name@example.com.');
      return;
    }
    if (!passwordChecks.length) {
      setErrorMsg('Choose a password with at least 8 characters.');
      return;
    }
    if (!passwordChecks.upper) {
      setErrorMsg('Add at least one uppercase letter to make your password stronger.');
      return;
    }
    if (!passwordChecks.number) {
      setErrorMsg('Add at least one number to make your password stronger.');
      return;
    }
    if (password !== confirmPassword) {
      setErrorMsg('The passwords do not match yet. Please enter the same password in both fields.');
      return;
    }
    setErrorMsg('');
    setIsSubmitting(true);

    const result = await api.register({
      username: name.trim(),
      email: email.trim(),
      password,
    });

    setIsSubmitting(false);
    if (result.error) {
      setErrorMsg(friendlyAuthError(result.error));
      return;
    }

    setIsRegistered(true);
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
              <>Sign up to continue: <span className="font-semibold">{pendingActionLabel}</span></>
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

        {isRegistered ? (
          <div className="flex flex-col gap-gutter-md">
            <h1 className="font-headline text-headline-md">Check Your Email</h1>
            <p className="font-body text-body-md text-on-surface-variant dark:text-dark-on-surface-variant">
              Your account was created. Verify your email, then log in to continue.
            </p>
            <Button type="button" variant="primary" size="lg" fullWidth onClick={() => onSwitchMode('login')}>
              Go to Login
            </Button>
          </div>
        ) : <form onSubmit={handleSignupSubmit} className="flex flex-col gap-gutter-md">
          <div>
            <h1 className="font-headline text-headline-md">Create Your Traveler Account</h1>
            <p className="font-body text-body-md text-on-surface-variant dark:text-dark-on-surface-variant">
              Save destinations, customize AI routes, and request vetted Egyptian tour guides.
            </p>
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="auth-signup-name" className="font-label text-label-md">
              Full Name
            </label>
            <input
              id="auth-signup-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="py-2.5 px-3 rounded border border-outline-variant dark:border-dark-outline-variant bg-surface dark:bg-dark-surface-container-low text-on-surface dark:text-dark-on-surface font-body text-body-md"
              required
            />
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="auth-signup-email" className="font-label text-label-md">
              Email Address
            </label>
            <input
              id="auth-signup-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="py-2.5 px-3 rounded border border-outline-variant dark:border-dark-outline-variant bg-surface dark:bg-dark-surface-container-low text-on-surface dark:text-dark-on-surface font-body text-body-md"
              required
            />
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="auth-signup-pass" className="font-label text-label-md">
              Password
            </label>
            <div className="relative">
              <input
                id="auth-signup-pass"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full py-2.5 pl-3 pr-10 rounded border border-outline-variant dark:border-dark-outline-variant bg-surface dark:bg-dark-surface-container-low text-on-surface dark:text-dark-on-surface font-body text-body-md"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword((s) => !s)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-on-surface-variant cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  {showPassword ? 'visibility_off' : 'visibility'}
                </span>
              </button>
            </div>
            <div className="flex flex-wrap gap-3 pt-1 font-label text-label-sm">
              <span className={passwordChecks.length ? 'text-success dark:text-dark-success' : 'text-on-surface-variant'}>
                • 8+ characters
              </span>
              <span className={passwordChecks.upper ? 'text-success dark:text-dark-success' : 'text-on-surface-variant'}>
                • 1 uppercase letter
              </span>
              <span className={passwordChecks.number ? 'text-success dark:text-dark-success' : 'text-on-surface-variant'}>
                • 1 number
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="auth-signup-confirm" className="font-label text-label-md">
              Confirm Password
            </label>
            <input
              id="auth-signup-confirm"
              type={showPassword ? 'text' : 'password'}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="py-2.5 px-3 rounded border border-outline-variant dark:border-dark-outline-variant bg-surface dark:bg-dark-surface-container-low text-on-surface dark:text-dark-on-surface font-body text-body-md"
              required
            />
          </div>

          <Button type="submit" variant="primary" size="lg" fullWidth disabled={isSubmitting}>
            {isSubmitting ? 'Creating Account…' : 'Create Account & Continue'}
          </Button>
        </form>}

        <div className="pt-gutter-sm border-t border-outline-variant dark:border-dark-outline-variant flex justify-between items-center">
          <button
            type="button"
            onClick={() => onSwitchMode('login')}
            className="font-label text-label-md text-secondary dark:text-dark-secondary hover:underline cursor-pointer"
          >
            Already have an account? Log in
          </button>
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

export default SignUp;
