'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { PaymentRoutes } from '@social-publisher/shared';
import { apiFetch } from '../../lib/api';
import { useAuth } from '../../components/AuthProvider';
import { readSession } from '../../lib/session';

type Invoice = {
  id: string;
  number?: string;
  status?: string;
  total?: number;
  currency?: string;
  createdAt?: string;
};

export default function InvoicesPage() {
  const { ready, signedIn } = useAuth();
  const [items, setItems] = useState<Invoice[]>([]);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!ready || !signedIn) return;
    const token = readSession()?.token;
    if (!token) return;
    void apiFetch<Invoice[]>(PaymentRoutes.invoices, { token })
      .then(setItems)
      .catch((err) => setError(err instanceof Error ? err.message : 'Failed to load'));
  }, [ready, signedIn]);

  if (!ready) {
    return <main className="mx-auto max-w-3xl px-6 py-16 text-[color:var(--color-ink-muted)]">Loading…</main>;
  }

  if (!signedIn) {
    return (
      <main className="mx-auto max-w-3xl px-6 py-16">
        <h1 className="font-[family-name:var(--font-display)] text-4xl">Invoices</h1>
        <p className="mt-3 text-[color:var(--color-ink-muted)]">
          <Link href="/login" className="text-[color:var(--color-signal)]">
            Sign in
          </Link>{' '}
          to view invoices from offline payments.
        </p>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="font-[family-name:var(--font-display)] text-4xl tracking-tight">Invoices</h1>
      <p className="mt-3 text-[color:var(--color-ink-muted)]">
        Manual payments recorded by our team appear here.
      </p>
      {error ? <p className="mt-4 text-sm text-red-400">{error}</p> : null}
      <ul className="mt-8 space-y-3">
        {items.map((inv) => (
          <li
            key={inv.id}
            className="flex justify-between gap-3 rounded-xl border border-[color:var(--color-line)] bg-[color:var(--color-panel)] px-4 py-3 text-sm"
          >
            <span>
              {inv.number || inv.id.slice(-8)} · {inv.status || 'issued'}
            </span>
            <span className="text-[color:var(--color-ink-muted)]">
              {inv.total != null ? `$${inv.total} ${inv.currency || 'usd'}` : '—'}
              {inv.createdAt ? ` · ${new Date(inv.createdAt).toLocaleDateString()}` : ''}
            </span>
          </li>
        ))}
        {items.length === 0 && !error ? (
          <li className="text-sm text-[color:var(--color-ink-muted)]">No invoices yet</li>
        ) : null}
      </ul>
    </main>
  );
}
