export const LANDING_SESSION_KEY = 'sp_landing_session';

export type LandingSession = {
  token: string;
  refreshToken?: string;
  email: string;
  name: string;
  planId?: string;
  planName?: string;
};

export function readSession(): LandingSession | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(LANDING_SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as LandingSession;
    if (!parsed.token || !parsed.email) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function writeSession(session: LandingSession) {
  localStorage.setItem(LANDING_SESSION_KEY, JSON.stringify(session));
  window.dispatchEvent(new Event('sp-auth-change'));
}

export function clearSession() {
  localStorage.removeItem(LANDING_SESSION_KEY);
  window.dispatchEvent(new Event('sp-auth-change'));
}

export function patchSession(patch: Partial<LandingSession>) {
  const current = readSession();
  if (!current) return null;
  const next = { ...current, ...patch };
  writeSession(next);
  return next;
}
