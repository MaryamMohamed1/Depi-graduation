import { friendlyUserError } from './friendlyMessages';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:3036';

let accessToken = null;
let refreshing = null;

function send(path, options) {
  return fetch(`${API_BASE}${path}`, {
    ...options,
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
      ...options.headers,
    },
  });
}

async function request(path, options = {}) {
  try {
    let response = await send(path, options);

    if (response.status === 401 && !path.startsWith('/api/auth/')) {
      const session = await refreshSession();
      if (session.accessToken) response = await send(path, options);
    }

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      return { error: friendlyUserError(data.message || data.error || `API ${response.status}`, 'We could not complete that request. Please check your details and try again.') };
    }

    return data;
  } catch {
    return { error: 'Unable to reach Guider. Please check your connection and try again.' };
  }
}

export function refreshSession() {
  if (!refreshing) {
    refreshing = request('/api/auth/refresh-token', { method: 'POST' })
      .then((result) => {
        accessToken = result.accessToken || null;
        return result;
      })
      .finally(() => {
        refreshing = null;
      });
  }
  return refreshing;
}

export const api = {
  health: () => request('/api/health'),
  register: (body) => request('/api/auth/register', {
    method: 'POST',
    body: JSON.stringify(body),
  }),
  login: async (body) => {
    const result = await request('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify(body),
    });
    if (result.accessToken) accessToken = result.accessToken;
    return result;
  },
  forgotPassword: (email) => request('/api/auth/forgot-password', {
    method: 'POST',
    body: JSON.stringify({ email }),
  }),
  resetPassword: (body) => request('/api/auth/reset-password', {
    method: 'POST',
    body: JSON.stringify(body),
  }),
  logout: () => {
    accessToken = null;
    return request('/api/auth/logout', { method: 'POST' });
  },
  me: () => request('/api/auth/me'),
  verifyEmail: (token) => request('/api/auth/verify-email', {
    method: 'POST',
    body: JSON.stringify({ token }),
  }),
  planTrip: (preferences) => request('/api/planning/plan', {
    method: 'POST',
    body: JSON.stringify(preferences),
  }),

  // Signed in: the access token identifies the user.
  getWishlist: () => request('/api/me/wishlist'),
  addToWishlist: (destinationId) => request(`/api/me/wishlist/${encodeURIComponent(destinationId)}`, { method: 'PUT' }),
  removeFromWishlist: (destinationId) => request(`/api/me/wishlist/${encodeURIComponent(destinationId)}`, { method: 'DELETE' }),
  getBookingRequests: () => request('/api/me/booking-requests'),
  createBookingRequest: (body) => request('/api/me/booking-requests', {
    method: 'POST',
    body: JSON.stringify(body),
  }),
  getContributions: () => request('/api/me/contributions'),
  createContribution: (body) => request('/api/me/contributions', {
    method: 'POST',
    body: JSON.stringify(body),
  }),
};
