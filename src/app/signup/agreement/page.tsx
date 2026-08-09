'use client';

import { useEffect, useState, type FormEvent, type ReactNode } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  AuthRoutes,
  SubscriptionRoutes,
  type RegisterResponse,
} from '@social-publisher/shared';
import { apiFetch } from '../../../lib/api';
import { NavButtons, SignupShell } from '../../../components/SignupShell';
import { useAuth } from '../../../components/AuthProvider';
import {
  clearDraft,
  readDraft,
  writeDraft,
  type SignupDraft,
} from '../../../lib/signup-draft';

export default function SignupAgreementPage() {
  const router = useRouter();
  const { setSessionFromAuth } = useAuth();
  const [draft, setDraft] = useState<SignupDraft | null>(null);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [acceptedPrivacy, setAcceptedPrivacy] = useState(false);
  const [marketingOptIn, setMarketingOptIn] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const d = readDraft();
    if (!d.planId) {
      router.replace('/signup');
      return;
    }
    if (!d.email || !d.password) {
      router.replace('/signup/account');
      return;
    }
    if (!d.useCase) {
      router.replace('/signup/workspace');
      return;
    }
    setDraft(d);
    setAcceptedTerms(d.acceptedTerms);
    setAcceptedPrivacy(d.acceptedPrivacy);
    setMarketingOptIn(d.marketingOptIn);
  }, [router]);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!draft) return;
    if (!acceptedTerms || !acceptedPrivacy) {
      setError('Accept the Terms of Service and Privacy Policy to continue');
      return;
    }

    writeDraft({ acceptedTerms, acceptedPrivacy, marketingOptIn });
    setError('');
    setBusy(true);

    try {
      const result = await apiFetch<RegisterResponse>(AuthRoutes.register, {
        method: 'POST',
        body: JSON.stringify({
          email: draft.email,
          password: draft.password,
          firstName: draft.firstName,
          lastName: draft.lastName,
        }),
      });

      setSessionFromAuth({
        token: result.tokens.accessToken,
        refreshToken: result.tokens.refreshToken,
        email: result.user.email,
        name: result.user.profile.displayName,
        planId: draft.planId,
        planName: draft.planName,
      });

      try {
        await apiFetch(SubscriptionRoutes.requestAccess, {
          method: 'POST',
          token: result.tokens.accessToken,
          body: JSON.stringify({
            name: `${draft.firstName} ${draft.lastName}`.trim(),
            email: draft.email,
            company: draft.company || undefined,
            planId: draft.planId,
            interval: 'month',
            message: [
              `Signed up for ${draft.planName} via website.`,
              `Use case: ${draft.useCase}.`,
              marketingOptIn ? 'Opted in to product updates.' : 'Declined marketing emails.',
            ].join(' '),
            preferredContact: draft.email,
          }),
        });
      } catch {
        // Account still created; access request can be retried from account
      }

      clearDraft();
      router.push(`/welcome?plan=${encodeURIComponent(draft.planName || 'your plan')}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Sign up failed');
    } finally {
      setBusy(false);
    }
  }

  if (!draft) {
    return (
      <main className="mx-auto max-w-3xl px-6 py-16 text-[color:var(--color-ink-muted)]">
        Loading…
      </main>
    );
  }

  return (
    <SignupShell
      step="agreement"
      title="Review & agree"
      subtitle="Confirm your plan and accept the legal terms. Your account is created on this step."
    >
      <form onSubmit={onSubmit} className="space-y-8">
        <aside className="rounded-xl border border-[color:var(--color-line)] bg-[color:var(--color-panel)] p-5">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-[color:var(--color-ink-muted)]">
            Summary
          </h2>
          <dl className="mt-4 space-y-3 text-sm">
            <Row label="Plan" value={draft.planName || '—'} />
            <Row
              label="Billing"
              value={
                draft.priceMonthly === 0 ? 'Free' : `$${draft.priceMonthly}/mo · offline payment`
              }
            />
            <Row label="Email" value={draft.email} />
            <Row
              label="Name"
              value={`${draft.firstName} ${draft.lastName}`.trim() || '—'}
            />
            {draft.company ? <Row label="Company" value={draft.company} /> : null}
          </dl>
        </aside>

        <div className="space-y-4 rounded-xl border border-[color:var(--color-line)] bg-[color:var(--color-panel)] p-5">
          <Check
            checked={acceptedTerms}
            onChange={setAcceptedTerms}
            label={
              <>
                I agree to the{' '}
                <Link href="/terms" target="_blank" className="text-[color:var(--color-signal)] underline-offset-2 hover:underline">
                  Terms of Service
                </Link>
              </>
            }
          />
          <Check
            checked={acceptedPrivacy}
            onChange={setAcceptedPrivacy}
            label={
              <>
                I have read the{' '}
                <Link href="/privacy" target="_blank" className="text-[color:var(--color-signal)] underline-offset-2 hover:underline">
                  Privacy Policy
                </Link>
              </>
            }
          />
          <Check
            checked={marketingOptIn}
            onChange={setMarketingOptIn}
            label="Send me product updates and tips (optional)"
          />
        </div>

        <p className="text-xs leading-relaxed text-[color:var(--color-ink-muted)]">
          Vrok keeps video files on your device. We process account, license, and
          platform-connection data as described in the Privacy Policy. Paid plans are granted
          manually after offline payment.
        </p>

        {error ? <p className="text-sm text-red-400">{error}</p> : null}
        <NavButtons
          backHref="/signup/workspace"
          nextLabel={busy ? 'Creating account…' : 'Create account'}
          busy={busy}
          disabled={!acceptedTerms || !acceptedPrivacy}
        />
      </form>
    </SignupShell>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4">
      <dt className="text-[color:var(--color-ink-muted)]">{label}</dt>
      <dd className="text-right font-medium">{value}</dd>
    </div>
  );
}

function Check({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label: ReactNode;
}) {
  return (
    <label className="flex cursor-pointer items-start gap-3 text-sm">
      <input
        type="checkbox"
        className="mt-1 h-4 w-4 accent-[color:var(--color-signal)]"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
      />
      <span>{label}</span>
    </label>
  );
}
