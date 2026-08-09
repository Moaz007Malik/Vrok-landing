'use client';

import { Suspense, useEffect, useState, type FormEvent } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  PlanRoutes,
  SubscriptionRoutes,
  type Plan,
  type Subscription,
} from '@social-publisher/shared';
import { apiFetch } from '../../../lib/api';
import { useAuth } from '../../../components/AuthProvider';
import { patchSession, readSession } from '../../../lib/session';

export default function ChangePlanPage() {
  return (
    <Suspense fallback={<p className="text-[color:var(--color-ink-muted)]">Loading…</p>}>
      <ChangePlanForm />
    </Suspense>
  );
}

function ChangePlanForm() {
  const router = useRouter();
  const params = useSearchParams();
  const { ready, signedIn, user } = useAuth();
  const [plans, setPlans] = useState<Plan[]>([]);
  const [current, setCurrent] = useState<Subscription | null>(null);
  const [planId, setPlanId] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!ready) return;
    if (!signedIn) {
      router.replace(`/login?next=${encodeURIComponent('/account/plan')}`);
      return;
    }
    const token = readSession()?.token;
    if (!token) return;

    void (async () => {
      const [list, sub] = await Promise.all([
        apiFetch<Plan[]>(PlanRoutes.list),
        apiFetch<Subscription | null>(SubscriptionRoutes.current, { token }),
      ]);
      setPlans(list);
      setCurrent(sub);
      const fromQuery = params.get('planId');
      setPlanId(fromQuery || sub?.planId || list.find((p) => p.isPopular)?.id || list[0]?.id || '');
    })();
  }, [ready, signedIn, router, params]);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const token = readSession()?.token;
    const plan = plans.find((p) => p.id === planId);
    if (!token || !user || !plan) {
      setError('Choose a plan to continue');
      return;
    }
    if (current?.planId === plan.id) {
      setError('You are already on this plan');
      return;
    }

    setBusy(true);
    setError('');
    try {
      await apiFetch(SubscriptionRoutes.requestAccess, {
        method: 'POST',
        token,
        body: JSON.stringify({
          name: user.profile.displayName || user.email,
          email: user.email,
          company: user.profile.company,
          planId: plan.id,
          interval: 'month',
          message:
            message.trim() ||
            `Plan change request: switch to ${plan.name} from current subscription.`,
          preferredContact: user.email,
        }),
      });
      patchSession({ planId: plan.id, planName: plan.name });
      setDone(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not submit plan change');
    } finally {
      setBusy(false);
    }
  }

  if (!ready || !signedIn) {
    return <p className="text-[color:var(--color-ink-muted)]">Loading…</p>;
  }

  if (done) {
    const selected = plans.find((p) => p.id === planId);
    return (
      <div>
        <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[color:var(--color-signal)]">
          Request sent
        </p>
        <h1 className="page-title mt-3 text-4xl">
          Plan change submitted
        </h1>
        <p className="mt-3 max-w-xl text-[color:var(--color-ink-muted)]">
          We received your request for <span className="text-[color:var(--color-ink)]">{selected?.name}</span>.
          Paid plans are activated after offline payment confirmation.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/account"
            className="rounded-md bg-[color:var(--color-signal)] px-5 py-2.5 text-sm font-semibold text-[#06221f]"
          >
            Back to account
          </Link>
          <Link
            href="/support"
            className="rounded-md border border-[color:var(--color-line)] px-5 py-2.5 text-sm"
          >
            Contact support
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div>
      <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[color:var(--color-signal)]">
        Account
      </p>
        <h1 className="page-title mt-3 text-4xl">
          Change plan
        </h1>
      <p className="mt-3 max-w-xl text-[color:var(--color-ink-muted)]">
        Pick a new plan. We will follow up to confirm payment and update your license.
      </p>

      <form onSubmit={onSubmit} className="mt-10 space-y-6">
        <div className="grid gap-3 sm:grid-cols-3">
          {plans.map((plan) => {
            const active = plan.id === planId;
            const isCurrent = current?.planId === plan.id;
            return (
              <button
                key={plan.id}
                type="button"
                onClick={() => {
                  setPlanId(plan.id);
                  setError('');
                }}
                className={`rounded-xl border p-4 text-left transition glass ${
                  active
                    ? 'border-[color:var(--color-signal)] !bg-[color:var(--color-signal)]/10 ring-1 ring-[color:var(--color-signal)]'
                    : 'border-white/12 hover:border-white/25'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold">{plan.name}</span>
                  {isCurrent ? (
                    <span className="text-[10px] uppercase tracking-wide text-[color:var(--color-signal)]">
                      Current
                    </span>
                  ) : plan.isPopular ? (
                    <span className="text-[10px] uppercase tracking-wide text-[color:var(--color-signal)]">
                      Popular
                    </span>
                  ) : null}
                </div>
                <p className="mt-2 text-2xl font-semibold">
                  ${plan.priceMonthly}
                  <span className="text-sm font-normal text-[color:var(--color-ink-muted)]">/mo</span>
                </p>
                <p className="mt-2 text-xs text-[color:var(--color-ink-muted)]">
                  {plan.features.maxDevices} devices · {plan.features.platforms.length} platforms
                </p>
              </button>
            );
          })}
        </div>

        <label className="block text-sm">
          <span className="mb-1.5 block text-[color:var(--color-ink-muted)]">
            Note for our team (optional)
          </span>
          <textarea
            className="min-h-24 w-full rounded-md border border-[color:var(--color-line)] bg-[color:var(--color-canvas)] px-3 py-2.5 outline-none focus:border-[color:var(--color-signal)]"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Billing contact, preferred start date…"
          />
        </label>

        {error ? <p className="text-sm text-red-400">{error}</p> : null}

        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/account"
            className="rounded-md border border-[color:var(--color-line)] px-5 py-2.5 text-sm"
          >
            Back
          </Link>
          <button
            type="submit"
            disabled={busy || !planId}
            className="rounded-md bg-[color:var(--color-signal)] px-6 py-2.5 text-sm font-semibold text-[#06221f] disabled:opacity-60"
          >
            {busy ? 'Submitting…' : 'Request plan change'}
          </button>
        </div>
      </form>
    </div>
  );
}
