import { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { api } from '../../lib/api';
import { friendlyAuthError } from '../../lib/authMessages';

export default function VerifyEmail() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const [status, setStatus] = useState('loading');
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    const token = params.get('token');
    if (!token) {
      setErrorMessage('This verification link is incomplete or no longer valid. Please request a new verification email.');
      setStatus('error');
      return;
    }
    api.verifyEmail(token).then((result) => {
      if (result.error) {
        setErrorMessage(friendlyAuthError(result.error));
        setStatus('error');
        return;
      }
      setStatus('success');
    });
  }, [params]);

  return (
    <div className="max-w-lg mx-auto w-full px-4 sm:px-6 py-section-sm">
      <Card variant="elevated" className="p-gutter-lg md:p-gutter-xl text-center flex flex-col gap-gutter-md">
        {status === 'loading' && <h1 className="font-headline text-headline-md">Verifying Your Email…</h1>}
        {status === 'success' && <>
          <h1 className="font-headline text-headline-md">Email Verified</h1>
          <p className="font-body text-body-md text-on-surface-variant">Your account is active. You can now log in.</p>
          <Button variant="primary" size="lg" fullWidth onClick={() => navigate('/login')}>Continue to Login</Button>
        </>}
        {status === 'error' && <>
          <h1 className="font-headline text-headline-md">Invalid or Expired Link</h1>
          <p role="alert" aria-live="polite" className="font-body text-body-md text-on-surface-variant">{errorMessage}</p>
          <Button variant="primary" size="lg" fullWidth onClick={() => navigate('/signup')}>Back to Sign Up</Button>
        </>}
      </Card>
    </div>
  );
}
