export const API_BASE = import.meta.env.VITE_API_URL ?? '/api';

type ApiErrorBody = { message?: string };

export async function apiRequest<T>(path: string, options?: RequestInit): Promise<T> {
  let res: Response;
  try {
    res = await fetch(`${API_BASE}${path}`, {
      headers: { 'Content-Type': 'application/json' },
      ...options,
    });
  } catch {
    throw new Error('Cannot reach the API server. Run the backend: cd backend && npm start');
  }

  const text = await res.text();
  let data: T & ApiErrorBody;

  try {
    data = JSON.parse(text) as T & ApiErrorBody;
  } catch {
    if (text.trimStart().startsWith('<!DOCTYPE') || text.trimStart().startsWith('<html')) {
      throw new Error(
        'API returned HTML instead of JSON. Restart the backend (cd backend && npm start), then refresh this page.'
      );
    }
    throw new Error('Invalid response from server');
  }

  if (!res.ok) throw new Error(data.message || 'Request failed');
  return data;
}
