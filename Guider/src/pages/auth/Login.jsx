import { useState } from 'react';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { api } from '../../lib/api';
import { friendlyAuthError } from '../../lib/authMessages';

export function Login({
  pendingActionLabel,
  pendingActionMessage,
  onCompleteAuth,
  onSwitchMode,
  onCancel,
}) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) || password.length < 6) {
      setErrorMsg('Please check your email address and enter a password with at least 6 characters.');
      return;
    }
    setErrorMsg('');
    setIsSubmitting(true);
    const result = await api.login({ email: email.trim(), password });
    setIsSubmitting(false);
    if (result.error) {
      setErrorMsg(friendlyAuthError(result.error));
      return;
    }
    onCompleteAuth({
      name: result.user.username,
      email: result.user.email,
      id: result.user.id,
      role: result.user.role,
    });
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
              <>Sign in to continue: <span className="font-semibold">{pendingActionLabel}</span></>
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

        <form onSubmit={handleLoginSubmit} className="flex flex-col gap-gutter-md">
          <div>
            <h1 className="font-headline text-headline-md">Welcome Back to Guider</h1>
            <p className="font-body text-body-md text-on-surface-variant dark:text-dark-on-surface-variant">
              Access your saved places, trip itineraries, and booking requests.
            </p>
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="auth-login-email" className="font-label text-label-md">
              Email Address
            </label>
            <input
              id="auth-login-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="py-2.5 px-3 rounded border border-outline-variant dark:border-dark-outline-variant bg-surface dark:bg-dark-surface-container-low text-on-surface dark:text-dark-on-surface font-body text-body-md"
              required
            />
          </div>

          <div className="flex flex-col gap-1">
            <div className="flex items-center justify-between">
              <label htmlFor="auth-login-pass" className="font-label text-label-md">
                Password
              </label>
              <button
                type="button"
                onClick={() => onSwitchMode('recovery')}
                className="font-label text-label-sm text-secondary dark:text-dark-secondary hover:underline cursor-pointer"
              >
                Forgot Password?
              </button>
            </div>
            <div className="relative">
              <input
                id="auth-login-pass"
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
          </div>

          <Button type="submit" variant="primary" size="lg" fullWidth disabled={isSubmitting}>
            {isSubmitting ? 'Signing In…' : 'Log In to Guider'}
          </Button>
        </form>

        <div className="pt-gutter-sm border-t border-outline-variant dark:border-dark-outline-variant flex justify-between items-center">
          <button
            type="button"
            onClick={() => onSwitchMode('signup')}
            className="font-label text-label-md text-secondary dark:text-dark-secondary hover:underline cursor-pointer"
          >
            Create an account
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

export default Login;
