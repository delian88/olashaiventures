const API_BASE = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '');

async function request(endpoint, options = {}) {
  const url = `${API_BASE}${endpoint}`;
  const response = await fetch(url, {
    headers: {
      Accept: 'application/json',
      ...(options.body ? { 'Content-Type': 'application/json' } : {}),
      ...options.headers,
    },
    ...options,
  });

  const payload = await response.json().catch(() => ({
    ok: false,
    message: 'Unexpected response from server.',
  }));

  if (!response.ok || payload.ok === false) {
    const error = new Error(payload.message || 'Request failed.');
    error.status = response.status;
    error.errors = payload.errors || {};
    throw error;
  }

  return payload;
}

export async function fetchSiteData() {
  const res = await request('/api/site-data');
  return res.data;
}

export async function submitContactForm(formData) {
  return request('/api/contact', {
    method: 'POST',
    body: JSON.stringify(formData),
  });
}

export async function submitQuoteRequest(formData) {
  return request('/api/quote', {
    method: 'POST',
    body: JSON.stringify(formData),
  });
}

export async function subscribeNewsletter(email) {
  return request('/api/newsletter', {
    method: 'POST',
    body: JSON.stringify({ email }),
  });
}

export async function fetchThemeConfig() {
  const res = await request('/api/theme');
  return res.data;
}

export async function adminLogin(email, password) {
  const res = await request('/api/admin/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });
  return res.data;
}

export async function adminLogout(token) {
  return request('/api/admin/logout', {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function fetchAdminDashboard(token) {
  const res = await request('/api/admin/dashboard', {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
}

export async function saveAdminSection(token, section, data) {
  const res = await request(`/api/admin/section/${section}`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify({ data }),
  });
  return res;
}

export async function saveThemeConfig(config, token) {
  return request('/api/admin/theme', {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify(config),
  });
}

export function trackPageView(path) {
  const apiBase = (import.meta.env.VITE_API_BASE_URL || '').trim();
  const shouldTrack =
    Boolean(apiBase) || import.meta.env.VITE_ENABLE_API_HYDRATION === 'true';
  if (!shouldTrack || path.startsWith('/admin')) return;

  const url = `${API_BASE}/api/analytics/track`;
  fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      path,
      referrer: typeof document !== 'undefined' ? document.referrer || '' : '',
    }),
    keepalive: true,
  }).catch(() => {});
}
