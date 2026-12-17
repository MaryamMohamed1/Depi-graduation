export function friendlyUserError(error, fallback = 'Something did not go as expected. Please try again.') {
  const message = typeof error === 'string' ? error.trim().toLowerCase() : '';

  if (!message) return fallback;
  if (message.includes('network') || message.includes('fetch') || message.includes('reach') || message.includes('connection')) {
    return 'We could not connect right now. Please check your connection and try again.';
  }
  if (message.includes('too many') || message.includes('rate limit') || message.includes('429')) {
    return 'You have made several attempts. Please wait a few minutes, then try again.';
  }
  if (message.includes('storage') || message.includes('quota') || message.includes('localstorage')) {
    return 'Your browser could not save this right now. Please check storage permissions or try again.';
  }
  if (message.includes('upload') || message.includes('cloudinary')) {
    return 'We could not upload that image. Please choose a JPG, PNG, or WebP image under 5 MB.';
  }
  if (message.includes('unauthorized') || message.includes('401') || message.includes('session')) {
    return 'Your session has ended. Please log in again to continue.';
  }
  if (message.includes('forbidden') || message.includes('403')) {
    return 'You do not have permission to complete this action. Please log in and try again.';
  }
  if (message.includes('not found') || message.includes('404')) {
    return 'We could not find what you were looking for. Please go back and try again.';
  }
  if (message.includes('500') || message.includes('503') || message.includes('server')) {
    return 'Guider is having a quick hiccup. Please try again in a moment.';
  }
  if (message.includes('invalid') || message.includes('expired')) {
    return 'That link or information is no longer valid. Please check it and try again.';
  }

  return fallback;
}
