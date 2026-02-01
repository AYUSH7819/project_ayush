const API_BASE = '/api';

function getToken() {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('token');
}

async function request(path, options = {}) {
  const token = getToken();
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  };
  if (token) headers['Authorization'] = `Bearer ${token}`;

  const res = await fetch(`${API_BASE}${path}`, { ...options, headers });
  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new Error(data.message || res.statusText || 'Request failed');
  }
  return data;
}

export const api = {
  auth: {
    register: (email, password, name) =>
      request('/auth/register', {
        method: 'POST',
        body: JSON.stringify({ email, password, name }),
      }),
    login: (email, password) =>
      request('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      }),
    me: () => request('/auth/me'),
  },
  deals: {
    list: (params) => {
      const sp = new URLSearchParams();
      if (params?.category) sp.set('category', params.category);
      if (params?.access) sp.set('access', params.access);
      if (params?.search) sp.set('search', params.search);
      if (params?.page) sp.set('page', String(params.page));
      if (params?.limit) sp.set('limit', String(params.limit));
      const q = sp.toString();
      return request(`/deals${q ? `?${q}` : ''}`);
    },
    get: (id) => request(`/deals/${id}`),
  },
  claims: {
    create: (dealId) =>
      request('/claims', {
        method: 'POST',
        body: JSON.stringify({ dealId }),
      }),
    my: () => request('/claims/me'),
  },
};
