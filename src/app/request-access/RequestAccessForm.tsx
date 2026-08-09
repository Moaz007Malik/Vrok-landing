'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { useSearchParams } from 'next/navigation';
import type { Plan } from '@social-publisher/shared';
import { PlanRoutes, SubscriptionRoutes } from '@social-publisher/shared';
import { apiFetch } from '../../lib/api';

export default function RequestAccessForm() {
  const params = useSearchParams();
  const [plans, setPlans] = useState<Plan[]>([]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [planId, setPlanId] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    void apiFetch<Plan[]>(PlanRoutes.list).then((p) => {
      setPlans(p);
      const fromQuery = params.get('planId');
      setPlanId(fromQuery || p.find((x) => x.slug === 'pro')?.id || p[0]?.id || '');
    });
  }, [params]);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');
    setStatus('');
    try {
      await apiFetch(SubscriptionRoutes.requestAccess, {
        method: 'POST',
        body: JSON.stringify({
          name,
          email,
          company: company || undefined,
          planId,
          interval: 'month',
          message: message || undefined,
          preferredContact: email,
        }),
      });
      setStatus('Request received. Our team will contact you after payment arrangements.');
      setName('');
      setEmail('');
      setCompany('');
      setMessage('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Request failed');
    }
  }

  return (
    <main className="mx-auto max-w-xl px-6 py-16">
      <h1 className="font-[family-name:var(--font-display)] text-4xl tracking-tight">Request access</h1>
      <p className="mt-3 text-[color:var(--color-ink-muted)]">
        Tell us which plan you want. We grant access after offline payment — no card forms.
      </p>
      <form onSubmit={onSubmit} className="mt-8 space-y-4">
        <label className="block text-sm">
          <span className="mb-1.5 block text-[color:var(--color-ink-muted)]">Name</span>
          <input
            className="w-full rounded-md border border-[color:var(--color-line)] bg-[color:var(--color-panel)] px-3 py-2"
            value={name}
            required
            onChange={(e) => setName(e.target.value)}
          />
        </label>
        <label className="block text-sm">
          <span className="mb-1.5 block text-[color:var(--color-ink-muted)]">Email</span>
          <input
            className="w-full rounded-md border border-[color:var(--color-line)] bg-[color:var(--color-panel)] px-3 py-2"
            type="email"
            value={email}
            required
            onChange={(e) => setEmail(e.target.value)}
          />
        </label>
        <label className="block text-sm">
          <span className="mb-1.5 block text-[color:var(--color-ink-muted)]">Company</span>
          <input
            className="w-full rounded-md border border-[color:var(--color-line)] bg-[color:var(--color-panel)] px-3 py-2"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
          />
        </label>
        <label className="block text-sm">
          <span className="mb-1.5 block text-[color:var(--color-ink-muted)]">Plan</span>
          <select
            className="w-full rounded-md border border-[color:var(--color-line)] bg-[color:var(--color-panel)] px-3 py-2"
            value={planId}
            onChange={(e) => setPlanId(e.target.value)}
            required
          >
            {plans.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name} — ${p.priceMonthly}/mo
              </option>
            ))}
          </select>
        </label>
        <label className="block text-sm">
          <span className="mb-1.5 block text-[color:var(--color-ink-muted)]">Message</span>
          <textarea
            className="min-h-24 w-full rounded-md border border-[color:var(--color-line)] bg-[color:var(--color-panel)] px-3 py-2"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
        </label>
        {error ? <p className="text-sm text-red-400">{error}</p> : null}
        {status ? <p className="text-sm text-[color:var(--color-signal)]">{status}</p> : null}
        <button
          type="submit"
          className="w-full rounded-md bg-[color:var(--color-signal)] px-4 py-2.5 text-sm font-semibold text-[#06221f]"
        >
          Submit request
        </button>
      </form>
    </main>
  );
}
