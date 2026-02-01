import { config } from '../lib/config';

const getBaseUrl = () => config.apiBaseUrl;

/**
 * Base fetch wrapper for API calls.
 * @param {string} path - API path (e.g. '/products')
 * @param {RequestInit} options - fetch options
 */
export async function apiRequest(path, options = {}) {
  const url = `${getBaseUrl()}${path}`;
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  };
  const response = await fetch(url, { ...options, headers });
  if (!response.ok) {
    const err = new Error(response.statusText);
    err.status = response.status;
    err.body = await response.json().catch(() => ({}));
    throw err;
  }
  return response.json().catch(() => ({}));
}

export const api = {
  get: (path) => apiRequest(path, { method: 'GET' }),
  post: (path, body) => apiRequest(path, { method: 'POST', body: JSON.stringify(body) }),
  put: (path, body) => apiRequest(path, { method: 'PUT', body: JSON.stringify(body) }),
  delete: (path) => apiRequest(path, { method: 'DELETE' }),
};
