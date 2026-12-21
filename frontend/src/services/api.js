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

export async function saveThemeConfig(config, adminKey) {
  return request('/api/admin/theme', {
    method: 'POST',
    headers: {
      'X-Admin-Key': adminKey,
    },
    body: JSON.stringify({ ...config, adminKey }),
  });
}
