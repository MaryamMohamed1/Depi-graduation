import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { api } from '../../lib/api';
import { friendlyAuthError } from '../../lib/authMessages';

export default function CreatePassword() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [done, setDone] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    if (password.length < 8) return setErrorMsg('Choose a password with at least 8 characters.');
    if (password !== confirmPassword) return setErrorMsg('The passwords do not match yet. Please enter the same password in both fields.');
    const token = params.get('token');
    if (!token) return setErrorMsg('This password reset link is incomplete or no longer valid. Request a new link.');
    setErrorMsg('');
    setIsSubmitting(true);
    const result = await api.resetPassword({ token, newPassword: password });
    setIsSubmitting(false);
    if (result.error) return setErrorMsg(friendlyAuthError(result.error));
    setDone(true);
  };

  return (
    <div className="max-w-lg mx-auto w-full px-4 sm:px-6 py-section-sm">
      <Card variant="elevated" className="p-gutter-lg md:p-gutter-xl">
        {done ? <div className="flex flex-col gap-gutter-md text-center">
          <h1 className="font-headline text-headline-md">Password Updated</h1>
          <p className="font-body text-body-md text-on-surface-variant">You can now sign in with your new password.</p>
          <Button variant="primary" size="lg" fullWidth onClick={() => navigate('/login')}>Continue to Login</Button>
        </div> : <form onSubmit={submit} className="flex flex-col gap-gutter-md">
          <div>
            <h1 className="font-headline text-headline-md">Create New Password</h1>
            <p className="font-body text-body-md text-on-surface-variant">Choose a new password for your Guider account.</p>
          </div>
          {errorMsg && (
            <div role="alert" aria-live="polite" className="flex items-start gap-gutter-sm p-3 rounded bg-error-container text-on-error-container font-body text-body-sm">
              <span className="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">error</span>
              <span>{errorMsg}</span>
            </div>
          )}
          <div className="flex flex-col gap-1">
            <label htmlFor="create-password-new" className="font-label text-label-md text-on-surface dark:text-dark-on-surface">
              New Password
            </label>
            <div className="relative">
              <input
                id="create-password-new"
                className="w-full py-2.5 pl-3 pr-12 rounded border border-outline-variant dark:border-dark-outline-variant bg-surface-container-lowest dark:bg-dark-surface-container-low text-on-surface dark:text-dark-on-surface placeholder:text-on-surface-variant dark:placeholder:text-dark-on-surface-variant font-body text-body-md caret-primary dark:caret-dark-primary focus:outline-none focus:border-secondary dark:focus:border-dark-secondary focus:ring-1 focus:ring-secondary dark:focus:ring-dark-secondary"
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter at least 8 characters"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                minLength={8}
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword((visible) => !visible)}
                aria-label={showPassword ? 'Hide passwords' : 'Show passwords'}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 inline-flex items-center justify-center rounded-full text-on-surface-variant dark:text-dark-on-surface-variant hover:bg-surface-container-low dark:hover:bg-dark-surface-container-high cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  {showPassword ? 'visibility_off' : 'visibility'}
                </span>
              </button>
            </div>
          </div>
          <div className="flex flex-col gap-1">
            <label htmlFor="create-password-confirm" className="font-label text-label-md text-on-surface dark:text-dark-on-surface">
              Confirm New Password
            </label>
            <input
              id="create-password-confirm"
              className="w-full py-2.5 px-3 rounded border border-outline-variant dark:border-dark-outline-variant bg-surface-container-lowest dark:bg-dark-surface-container-low text-on-surface dark:text-dark-on-surface placeholder:text-on-surface-variant dark:placeholder:text-dark-on-surface-variant font-body text-body-md caret-primary dark:caret-dark-primary focus:outline-none focus:border-secondary dark:focus:border-dark-secondary focus:ring-1 focus:ring-secondary dark:focus:ring-dark-secondary"
              type={showPassword ? 'text' : 'password'}
              placeholder="Enter the password again"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              minLength={8}
              required
            />
          </div>
          <Button type="submit" variant="primary" size="lg" fullWidth disabled={isSubmitting}>{isSubmitting ? 'Updating…' : 'Update Password'}</Button>
        </form>}
      </Card>
    </div>
  );
}
