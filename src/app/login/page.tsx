'use client';

import { useEffect, useState, type FormEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { AuthRoutes, type LoginResponse } from '@social-publisher/shared';
import { apiFetch } from '../../lib/api';
import { useAuth } from '../../components/AuthProvider';

export default function LoginPage() {
  const router = useRouter();
  const { ready, signedIn, setSessionFromAuth } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (ready && signedIn) router.replace('/account');
  }, [ready, signedIn, router]);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      const result = await apiFetch<LoginResponse>(AuthRoutes.login, {
        method: 'POST',
        body: JSON.stringify({ email, password, platform: 'web', appVersion: '0.1.0' }),
      });
      setSessionFromAuth({
        token: result.tokens.accessToken,
        refreshToken: result.tokens.refreshToken,
        email: result.user.email,
        name: result.user.profile.displayName,
      });
      router.push('/account');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed');
    } finally {
      setBusy(false);
    }
  }

  if (!ready || signedIn) {
    return (
      <main className="mx-auto max-w-md px-6 py-16 text-[color:var(--color-ink-muted)]">
        Loading…
      </main>
    );
  }

  return (
    <main className="mx-auto flex max-w-md justify-center px-6 py-16">
      <div className="glass-prism w-full">
        <div className="glass-inner p-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[color:var(--color-signal)]">
            Welcome back
          </p>
          <h1 className="page-title mt-2 text-3xl">Sign in</h1>
          <form onSubmit={onSubmit} className="mt-8 space-y-4">
            <label className="block text-sm">
              <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[color:var(--color-ink-muted)]">
                Email
              </span>
              <input
                className="field-site"
                type="email"
                value={email}
                required
                autoComplete="email"
                onChange={(e) => setEmail(e.target.value)}
              />
            </label>
            <label className="block text-sm">
              <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[color:var(--color-ink-muted)]">
                Password
              </span>
              <input
                className="field-site"
                type="password"
                value={password}
                required
                autoComplete="current-password"
                onChange={(e) => setPassword(e.target.value)}
              />
            </label>
            {error ? <p className="text-sm text-red-300">{error}</p> : null}
            <button type="submit" disabled={busy} className="btn-primary-site w-full disabled:opacity-60">
              {busy ? 'Signing in…' : 'Sign in'}
            </button>
          </form>
          <p className="mt-5 text-sm text-[color:var(--color-ink-muted)]">
            No account?{' '}
            <Link href="/signup" className="text-[color:var(--color-signal)] hover:underline">
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
