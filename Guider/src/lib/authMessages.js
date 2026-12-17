export function friendlyAuthError(error) {
  const message = typeof error === 'string' ? error.trim().toLowerCase() : '';

  if (!message) {
    return 'Something went wrong while connecting to Guider. Please try again.';
  }
  if (message.includes('unable to reach') || message.includes('failed to fetch') || message.includes('network')) {
    return 'We could not reach Guider right now. Please check your connection and try again.';
  }
  if (message.includes('too many')) {
    return 'You have made several attempts. Please wait a few minutes, then try again.';
  }
  if (message.includes('invalid email or password')) {
    return 'The email or password does not match. Please check both and try again.';
  }
  if (message.includes('please verify your email')) {
    return 'Please verify your email before logging in. Check your inbox for the verification link.';
  }
  if (message.includes('already exists')) {
    return 'An account with this email or name already exists. Try logging in instead.';
  }
  if (message.includes('invalid or expired reset') || message.includes('invalid or expired') || message.includes('missing or invalid')) {
    return 'This password reset link is no longer valid. Request a new link and try again.';
  }
  if (message.includes('invalid or expired session')) {
    return 'Your session has ended. Please log in again to continue.';
  }
  if (message.includes('token is required') || message.includes('token is invalid')) {
    return 'This verification link is incomplete or has expired. Request a new one to continue.';
  }
  if (message.includes('username, email, and password')) {
    return 'Please complete your name, email address, and password to create your account.';
  }
  if (message.includes('valid token and an 8-character')) {
    return 'Please use a valid reset link and choose a password with at least 8 characters.';
  }
  if (message.includes('api ') || message.includes('500') || message.includes('server')) {
    return 'Guider is having trouble right now. Please try again in a moment.';
  }

  return 'We could not complete that request. Please review your details and try again.';
}
