'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { Field, NavButtons, SignupShell } from '../../../components/SignupShell';
import { useAuth } from '../../../components/AuthProvider';
import { readDraft, writeDraft } from '../../../lib/signup-draft';

const USE_CASES = [
  { id: 'creator', label: 'Content creator / influencer' },
  { id: 'agency', label: 'Agency or studio' },
  { id: 'brand', label: 'Brand / in-house marketing' },
  { id: 'team', label: 'Small team publishing together' },
  { id: 'other', label: 'Something else' },
] as const;

export default function SignupWorkspacePage() {
  const router = useRouter();
  const { ready, signedIn } = useAuth();
  const [company, setCompany] = useState('');
  const [useCase, setUseCase] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (ready && signedIn) {
      router.replace('/account');
      return;
    }
    const draft = readDraft();
    if (!draft.planId) {
      router.replace('/signup');
      return;
    }
    if (!draft.email) {
      router.replace('/signup/account');
      return;
    }
    setCompany(draft.company);
    setUseCase(draft.useCase);
  }, [router, ready, signedIn]);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!useCase) {
      setError('Pick how you will use Vrok');
      return;
    }
    writeDraft({ company, useCase });
    router.push('/signup/agreement');
  }

  return (
    <SignupShell
      step="workspace"
      title="About your workspace"
      subtitle="Optional details help us activate the right plan and follow up on payment."
    >
      <form onSubmit={onSubmit} className="space-y-6">
        <Field
          label="Company or channel name (optional)"
          value={company}
          onChange={setCompany}
          required={false}
          autoComplete="organization"
        />

        <fieldset>
          <legend className="mb-3 text-sm text-[color:var(--color-ink-muted)]">
            How will you use Vrok?
          </legend>
          <div className="space-y-2">
            {USE_CASES.map((item) => {
              const active = useCase === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setUseCase(item.id);
                    setError('');
                  }}
                  className={`flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm transition ${
                    active
                      ? 'border-[color:var(--color-signal)] bg-[color:var(--color-signal)]/10'
                      : 'border-[color:var(--color-line)] bg-[color:var(--color-panel)] hover:border-[color:var(--color-ink-muted)]'
                  }`}
                >
                  <span
                    className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                      active
                        ? 'border-[color:var(--color-signal)] bg-[color:var(--color-signal)]'
                        : 'border-[color:var(--color-line)]'
                    }`}
                    aria-hidden
                  >
                    {active ? <span className="h-1.5 w-1.5 rounded-full bg-[#06221f]" /> : null}
                  </span>
                  {item.label}
                </button>
              );
            })}
          </div>
        </fieldset>

        {error ? <p className="text-sm text-red-400">{error}</p> : null}
        <NavButtons backHref="/signup/account" nextLabel="Continue" />
      </form>
    </SignupShell>
  );
}
