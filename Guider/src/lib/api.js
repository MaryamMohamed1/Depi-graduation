const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:3036';

async function request(path, options = {}) {
  try {
    const response = await fetch(`${API_BASE}${path}`, {
      headers: { 'Content-Type': 'application/json', ...options.headers },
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
  verifyEmail: (token) => request('/api/auth/verify-email', {
    method: 'POST',
    body: JSON.stringify({ token }),
  }),
  planTrip: (preferences) => request('/api/planning/plan', {
    method: 'POST',
    body: JSON.stringify(preferences),
  }),
};
