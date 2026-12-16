const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:3036';

async function request(path, options = {}) {
  try {
    const response = await fetch(`${API_BASE}${path}`, {
      headers: { 'Content-Type': 'application/json', ...options.headers },
      credentials: 'include',
      ...options,
    });
    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      return { error: data.message || data.error || `API ${response.status}` };
    }

    return data;
  } catch {
    return { error: 'Unable to reach the backend. Make sure it is running on port 3036.' };
  }
}

export const api = {
  health: () => request('/api/health'),
  register: (body) => request('/api/auth/register', {
    method: 'POST',
    body: JSON.stringify(body),
  }),
  login: (body) => request('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify(body),
  }),
  forgotPassword: (email) => request('/api/auth/forgot-password', {
    method: 'POST',
    body: JSON.stringify({ email }),
  }),
  resetPassword: (body) => request('/api/auth/reset-password', {
    method: 'POST',
    body: JSON.stringify(body),
  }),
  logout: () => request('/api/auth/logout', { method: 'POST' }),
  refreshToken: () => request('/api/auth/refresh-token', { method: 'POST' }),
  verifyEmail: (token) => request('/api/auth/verify-email', {
    method: 'POST',
    body: JSON.stringify({ token }),
  }),
  planTrip: (preferences) => request('/api/planning/plan', {
    method: 'POST',
    body: JSON.stringify(preferences),
  }),
};
