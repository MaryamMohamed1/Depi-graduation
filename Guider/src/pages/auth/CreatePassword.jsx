import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { api } from '../../lib/api';

export default function CreatePassword() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [done, setDone] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    if (password.length < 8) return setErrorMsg('Password must be at least 8 characters long.');
    if (password !== confirmPassword) return setErrorMsg('Passwords do not match.');
    const token = params.get('token');
    if (!token) return setErrorMsg('This reset link is missing or invalid.');
    setErrorMsg('');
    setIsSubmitting(true);
    const result = await api.resetPassword({ token, newPassword: password });
    setIsSubmitting(false);
    if (result.error) return setErrorMsg(result.error);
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
          {errorMsg && <div className="p-3 rounded bg-error-container text-on-error-container font-body text-body-sm">{errorMsg}</div>}
          <input className="py-2.5 px-3 rounded border border-outline-variant bg-surface font-body text-body-md" type="password" placeholder="New password" value={password} onChange={(e) => setPassword(e.target.value)} minLength={8} required />
          <input className="py-2.5 px-3 rounded border border-outline-variant bg-surface font-body text-body-md" type="password" placeholder="Confirm new password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} minLength={8} required />
          <Button type="submit" variant="primary" size="lg" fullWidth disabled={isSubmitting}>{isSubmitting ? 'Updating…' : 'Update Password'}</Button>
        </form>}
      </Card>
    </div>
  );
}
