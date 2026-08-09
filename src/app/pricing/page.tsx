'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import type { Plan } from '@social-publisher/shared';
import { PlanRoutes } from '@social-publisher/shared';
import { apiFetch } from '../../lib/api';
import { useAuth } from '../../components/AuthProvider';

export default function PricingPage() {
  const { signedIn } = useAuth();
  const [plans, setPlans] = useState<Plan[]>([]);

  useEffect(() => {
    void apiFetch<Plan[]>(PlanRoutes.list).then(setPlans).catch(() => setPlans([]));
  }, []);

  return (
    <main className="mx-auto max-w-6xl px-6 py-16">
      <h1 className="font-[family-name:var(--font-display)] text-4xl tracking-tight">Pricing</h1>
      <p className="mt-3 max-w-2xl text-[color:var(--color-ink-muted)]">
        Plans are granted manually after offline payment.
        {signedIn ? ' Change your plan anytime from your account.' : ' Sign up to pick a plan and download the app.'}
      </p>
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {plans.map((plan) => (
          <article
            key={plan.id}
            className={`rounded-xl border border-[color:var(--color-line)] bg-[color:var(--color-panel)] p-6 ${
              plan.isPopular ? 'ring-1 ring-[color:var(--color-signal)]' : ''
            }`}
          >
            <h2 className="text-xl font-semibold">{plan.name}</h2>
            <p className="mt-1 text-sm text-[color:var(--color-ink-muted)]">{plan.description}</p>
            <p className="mt-6 text-3xl font-semibold">
              ${plan.priceMonthly}
              <span className="text-base font-normal text-[color:var(--color-ink-muted)]">/mo</span>
            </p>
            <ul className="mt-4 space-y-1 text-sm text-[color:var(--color-ink-muted)]">
              <li>{plan.features.maxDevices} devices</li>
              <li>{plan.features.maxUploadsPerMonth} uploads / month</li>
              <li>{plan.features.platforms.join(', ')}</li>
            </ul>
            <Link
              href={
                signedIn
                  ? `/account/plan?planId=${plan.id}`
                  : `/signup?planId=${plan.id}`
              }
              className="mt-6 inline-block rounded-md bg-[color:var(--color-signal)] px-4 py-2 text-sm font-semibold text-[#06221f]"
            >
              {signedIn ? `Switch to ${plan.name}` : `Sign up for ${plan.name}`}
            </Link>
          </article>
        ))}
        {plans.length === 0 ? (
          <p className="text-[color:var(--color-ink-muted)]">Loading plans… (is the API running?)</p>
        ) : null}
      </div>
    </main>
  );
}
