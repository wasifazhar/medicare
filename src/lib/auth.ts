const API_BASE = import.meta.env.VITE_API_URL ?? '/api';

// ── Types ────────────────────────────────────────────────────────────────────

export type UserRole = 'admin' | 'doctor' | 'patient';

export type AuthUser = {
  id: string;
  name: string;
  email: string;
  role: UserRole;
};

type AuthResponse = {
  success: boolean;
  message: string;
  token?: string;
  user?: AuthUser;
};

// ── Hard-coded admin credentials (client-side shortcut) ──────────────────────
// Doctors are registered by admin only; patients self-register.

const ADMIN_CREDENTIALS = {
  email: 'admin@20.com',
  password: 'admin123',
} as const;

const ADMIN_USER: AuthUser = {
  id: 'admin-001',
  name: 'Admin',
  email: 'admin@20.com',
  role: 'admin',
};

// Demo doctor — accessible until admin panel can create real doctor accounts
const DOCTOR_CREDENTIALS = {
  email: 'doctor@medicare.com',
  password: 'doctor123',
} as const;

const DOCTOR_USER: AuthUser = {
  id: 'doctor-001',
  name: 'Dr. Sarah Mitchell',
  email: 'doctor@medicare.com',
  role: 'doctor',
};

// ── Helpers ──────────────────────────────────────────────────────────────────

async function authRequest(
  endpoint: string,
  body: Record<string, string>
): Promise<AuthResponse> {
  const res = await fetch(`${API_BASE}${endpoint}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

  const data: AuthResponse = await res.json();

  if (!res.ok) {
    throw new Error(data.message || 'Something went wrong');
  }

  return data;
}

// ── Auth actions ─────────────────────────────────────────────────────────────

/** Register a patient (self-registration). Role is always 'patient'. */
export function register(name: string, email: string, password: string) {
  return authRequest('/auth/register', { name, email, password, role: 'patient' });
}

/**
 * Login — intercepts the hard-coded admin credentials before hitting the API.
 * Returns a synthetic AuthResponse for admin so no backend is needed.
 */
export async function login(email: string, password: string): Promise<AuthResponse> {
  const normalizedEmail = email.trim().toLowerCase();

  // Admin shortcut
  if (normalizedEmail === ADMIN_CREDENTIALS.email && password === ADMIN_CREDENTIALS.password) {
    return { success: true, message: 'Logged in as admin',  token: 'admin-token-local',  user: ADMIN_USER  };
  }

  // Doctor demo shortcut
  if (normalizedEmail === DOCTOR_CREDENTIALS.email && password === DOCTOR_CREDENTIALS.password) {
    return { success: true, message: 'Logged in as doctor', token: 'doctor-token-local', user: DOCTOR_USER };
  }

  // Regular users — hit the API
  return authRequest('/auth/login', { email, password });
}

// ── Storage ──────────────────────────────────────────────────────────────────

export function saveAuth(token: string, user: AuthUser) {
  localStorage.setItem('medicare_token', token);
  localStorage.setItem('medicare_user', JSON.stringify(user));
}

export function getStoredUser(): AuthUser | null {
  const raw = localStorage.getItem('medicare_user');
  if (!raw) return null;
  try {
    return JSON.parse(raw) as AuthUser;
  } catch {
    return null;
  }
}

export function clearAuth() {
  localStorage.removeItem('medicare_token');
  localStorage.removeItem('medicare_user');
}

// ── Role guards ──────────────────────────────────────────────────────────────

export function isAdmin(): boolean {
  return getStoredUser()?.role === 'admin';
}

export function isPatient(): boolean {
  return getStoredUser()?.role === 'patient';
}

export function isDoctor(): boolean {
  return getStoredUser()?.role === 'doctor';
}
