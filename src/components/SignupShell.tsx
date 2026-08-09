import Link from 'next/link';
import type { ReactNode } from 'react';
import { SIGNUP_STEPS, type SignupStepId } from '../lib/signup-draft';

export function SignupShell({
  step,
  title,
  subtitle,
  children,
}: {
  step: SignupStepId;
  title: string;
  subtitle: string;
  children: ReactNode;
}) {
  const index = SIGNUP_STEPS.findIndex((s) => s.id === step);

  return (
    <main className="mx-auto max-w-3xl px-6 py-12 md:py-16">
      <div className="glass-prism">
        <div className="glass-inner p-6 sm:p-8">
          <nav aria-label="Sign up progress" className="mb-8">
            <ol className="flex flex-wrap items-center gap-2 text-xs sm:gap-3">
              {SIGNUP_STEPS.map((s, i) => {
                const done = i < index;
                const active = i === index;
                return (
                  <li key={s.id} className="flex items-center gap-2 sm:gap-3">
                    {i > 0 ? (
                      <span className="hidden h-px w-4 bg-white/15 sm:block" aria-hidden />
                    ) : null}
                    <span
                      className={`inline-flex items-center gap-2 ${
                        active
                          ? 'text-[color:var(--color-signal)]'
                          : done
                            ? 'text-[color:var(--color-ink)]'
                            : 'text-[color:var(--color-ink-muted)]'
                      }`}
                    >
                      <span
                        className={`flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-semibold ${
                          active
                            ? 'bg-[color:var(--color-signal)] text-[#041416]'
                            : done
                              ? 'bg-[color:var(--color-signal)]/20 text-[color:var(--color-signal)]'
                              : 'border border-[rgba(255,232,214,0.2)]'
                        }`}
                      >
                        {done ? '✓' : i + 1}
                      </span>
                      <span className={active ? 'font-medium' : ''}>{s.label}</span>
                    </span>
                  </li>
                );
              })}
            </ol>
            <p className="mt-3 text-[11px] uppercase tracking-[0.18em] text-[color:var(--color-ink-muted)]">
              Step {index + 1} of {SIGNUP_STEPS.length}
            </p>
          </nav>

          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[color:var(--color-signal)]">
            Sign up
          </p>
          <h1 className="page-title mt-3 text-3xl md:text-4xl">{title}</h1>
          <p className="mt-3 max-w-xl text-[color:var(--color-ink-muted)]">{subtitle}</p>

          <div className="mt-8">{children}</div>

          <p className="mt-8 text-center text-sm text-[color:var(--color-ink-muted)]">
            Already have an account?{' '}
            <Link
              href="/login"
              className="text-[color:var(--color-signal)] underline-offset-2 hover:underline"
            >
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}

export function Field({
  label,
  value,
  onChange,
  type = 'text',
  required = true,
  hint,
  autoComplete,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  required?: boolean;
  hint?: string;
  autoComplete?: string;
}) {
  return (
    <label className="block text-sm">
      <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[color:var(--color-ink-muted)]">
        {label}
      </span>
      <input
        className="field-site"
        type={type}
        value={value}
        required={required}
        autoComplete={autoComplete}
        onChange={(e) => onChange(e.target.value)}
      />
      {hint ? <span className="mt-1.5 block text-xs text-[color:var(--color-ink-muted)]">{hint}</span> : null}
    </label>
  );
}

export function NavButtons({
  backHref,
  nextLabel,
  busy,
  disabled,
}: {
  backHref?: string;
  nextLabel: string;
  busy?: boolean;
  disabled?: boolean;
}) {
  return (
    <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
      {backHref ? (
        <Link href={backHref} className="btn-secondary-site">
          Back
        </Link>
      ) : (
        <span />
      )}
      <button type="submit" disabled={busy || disabled} className="btn-primary-site disabled:opacity-60">
        {busy ? 'Please wait…' : nextLabel}
      </button>
    </div>
  );
}
