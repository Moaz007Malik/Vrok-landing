'use client';

import { Suspense, useEffect, useState, type FormEvent } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { PlanRoutes, type Plan } from '@social-publisher/shared';
import { apiFetch } from '../../lib/api';
import { NavButtons, SignupShell } from '../../components/SignupShell';
import { useAuth } from '../../components/AuthProvider';
import { writeDraft, readDraft } from '../../lib/signup-draft';

export default function SignupPlanPage() {
  return (
    <Suspense fallback={<main className="mx-auto max-w-3xl px-6 py-16 text-[color:var(--color-ink-muted)]">Loading…</main>}>
      <PlanStep />
    </Suspense>
  );
}

function PlanStep() {
  const router = useRouter();
  const params = useSearchParams();
  const { ready, signedIn } = useAuth();
  const [plans, setPlans] = useState<Plan[]>([]);
  const [planId, setPlanId] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (ready && signedIn) {
      const planIdQ = params.get('planId');
      router.replace(planIdQ ? `/account/plan?planId=${planIdQ}` : '/account/plan');
    }
  }, [ready, signedIn, router, params]);

  useEffect(() => {
    if (signedIn) return;
    const draft = readDraft();
    void apiFetch<Plan[]>(PlanRoutes.list)
      .then((list) => {
        setPlans(list);
        const fromQuery = params.get('planId');
        const popular = list.find((p) => p.isPopular);
        setPlanId(fromQuery || draft.planId || popular?.id || list[0]?.id || '');
      })
      .catch(() => setPlans([]));
  }, [params, signedIn]);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const plan = plans.find((p) => p.id === planId);
    if (!plan) {
      setError('Choose a plan to continue');
      return;
    }
    writeDraft({
      planId: plan.id,
      planName: plan.name,
      priceMonthly: plan.priceMonthly,
    });
    router.push('/signup/account');
  }

  if (!ready || signedIn) {
    return (
      <main className="mx-auto max-w-3xl px-6 py-16 text-[color:var(--color-ink-muted)]">
        Loading…
      </main>
    );
  }

  return (
    <SignupShell
      step="plan"
      title="Choose your plan"
      subtitle="You can change plans later. Paid access is activated after offline payment."
    >
      <form onSubmit={onSubmit}>
        <div className="grid gap-3 sm:grid-cols-3">
          {plans.map((plan) => {
            const active = plan.id === planId;
            return (
              <button
                key={plan.id}
                type="button"
                onClick={() => {
                  setPlanId(plan.id);
                  setError('');
                }}
                className={`rounded-xl border p-4 text-left transition ${
                  active
                    ? 'border-[color:var(--color-signal)] bg-[color:var(--color-signal)]/10 ring-1 ring-[color:var(--color-signal)]'
                    : 'border-[color:var(--color-line)] bg-[color:var(--color-panel)] hover:border-[color:var(--color-ink-muted)]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold">{plan.name}</span>
                  {plan.isPopular ? (
                    <span className="text-[10px] uppercase tracking-wide text-[color:var(--color-signal)]">
                      Popular
                    </span>
                  ) : null}
                </div>
                <p className="mt-2 text-2xl font-semibold">
                  ${plan.priceMonthly}
                  <span className="text-sm font-normal text-[color:var(--color-ink-muted)]">/mo</span>
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[color:var(--color-ink-muted)]">
                  {plan.features.maxDevices} devices · {plan.features.platforms.length} platforms
                </p>
              </button>
            );
          })}
          {plans.length === 0 ? (
            <p className="text-sm text-[color:var(--color-ink-muted)] sm:col-span-3">
              Loading plans… Make sure the API is running.
            </p>
          ) : null}
        </div>
        {error ? <p className="mt-4 text-sm text-red-400">{error}</p> : null}
        <NavButtons nextLabel="Continue" disabled={!planId} />
      </form>
    </SignupShell>
  );
}
