const API_BASE = import.meta.env.VITE_API_URL || '/api';

export function getStoredToken(): string | null {
  return localStorage.getItem('grace_access_token');
}

export function setStoredTokens(access: string, refresh: string) {
  localStorage.setItem('grace_access_token', access);
  localStorage.setItem('grace_refresh_token', refresh);
}

export function clearStoredTokens() {
  localStorage.removeItem('grace_access_token');
  localStorage.removeItem('grace_refresh_token');
}

export async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {},
  auth = false
): Promise<T> {
  const headers: Record<string, string> = {};
  if (!(options.body instanceof FormData)) {
    headers['Content-Type'] = 'application/json';
  }
  if (auth) {
    const token = getStoredToken();
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
  }

  const res = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers: {
      ...headers,
      ...(options.headers as Record<string, string>),
    },
  });

  if (!res.ok) {
    let message = `Request failed (${res.status})`;
    try {
      const data = await res.json();
      message = data.detail || JSON.stringify(data);
    } catch {
      // ignore json parse error
    }
    throw new Error(message);
  }

  if (res.status === 204) {
    return {} as T;
  }
  return res.json();
}
