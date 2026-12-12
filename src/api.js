export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://backend-sece-xtt7.onrender.com';

export async function apiRequest(path, { token, ...options } = {}) {
  const headers = new Headers(options.headers || {});
  if (options.body && !headers.has('Content-Type')) headers.set('Content-Type', 'application/json');
  if (token) headers.set('Authorization', `Bearer ${token}`);

  let response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, { ...options, headers });
  } catch {
    throw new Error('Unable to connect to the store. Please try again in a moment.');
  }

  const contentType = response.headers.get('content-type') || '';
  const payload = contentType.includes('application/json')
    ? await response.json()
    : await response.text();

  if (!response.ok) {
    const message = typeof payload === 'object' && payload
      ? payload.msg || payload.message
      : (typeof payload === 'string' && !payload.trimStart().startsWith('<') ? payload : '');
    throw new Error(message || `Request failed (${response.status}). Please try again.`);
  }

  return payload;
}
