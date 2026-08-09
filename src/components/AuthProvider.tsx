'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { AuthRoutes, type User } from '@social-publisher/shared';
import { apiFetch } from '../lib/api';
import {
  clearSession,
  readSession,
  writeSession,
  type LandingSession,
} from '../lib/session';

type AuthState = {
  ready: boolean;
  session: LandingSession | null;
  user: User | null;
  signedIn: boolean;
  setSessionFromAuth: (input: {
    token: string;
    refreshToken?: string;
    email: string;
    name: string;
    planId?: string;
    planName?: string;
  }) => void;
  refreshUser: () => Promise<User | null>;
  signOut: () => void;
};

const AuthContext = createContext<AuthState | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [session, setSession] = useState<LandingSession | null>(null);
  const [user, setUser] = useState<User | null>(null);

  const load = useCallback(async () => {
    const stored = readSession();
    setSession(stored);
    if (!stored?.token) {
      setUser(null);
      setReady(true);
      return;
    }
    try {
      const me = await apiFetch<User>(AuthRoutes.me, { token: stored.token });
      setUser(me);
      const next = {
        ...stored,
        email: me.email,
        name: me.profile.displayName || stored.name,
      };
      writeSession(next);
      setSession(next);
    } catch {
      clearSession();
      setSession(null);
      setUser(null);
    } finally {
      setReady(true);
    }
  }, []);

  useEffect(() => {
    void load();
    const onChange = () => {
      void load();
    };
    window.addEventListener('sp-auth-change', onChange);
    window.addEventListener('storage', onChange);
    return () => {
      window.removeEventListener('sp-auth-change', onChange);
      window.removeEventListener('storage', onChange);
    };
  }, [load]);

  const setSessionFromAuth = useCallback(
    (input: {
      token: string;
      refreshToken?: string;
      email: string;
      name: string;
      planId?: string;
      planName?: string;
    }) => {
      writeSession(input);
      setSession(input);
      void load();
    },
    [load],
  );

  const refreshUser = useCallback(async () => {
    const stored = readSession();
    if (!stored?.token) {
      setUser(null);
      return null;
    }
    const me = await apiFetch<User>(AuthRoutes.me, { token: stored.token });
    setUser(me);
    return me;
  }, []);

  const signOut = useCallback(() => {
    clearSession();
    setSession(null);
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({
      ready,
      session,
      user,
      signedIn: Boolean(session?.token && user),
      setSessionFromAuth,
      refreshUser,
      signOut,
    }),
    [ready, session, user, setSessionFromAuth, refreshUser, signOut],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
