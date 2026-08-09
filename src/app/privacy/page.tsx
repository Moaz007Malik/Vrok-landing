import Link from 'next/link';
import type { ReactNode } from 'react';
import { APP_NAME } from '@social-publisher/shared';

export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[color:var(--color-signal)]">
        Legal
      </p>
      <h1 className="mt-3 font-[family-name:var(--font-display)] text-4xl tracking-tight">
        Privacy Policy
      </h1>
      <p className="mt-3 text-sm text-[color:var(--color-ink-muted)]">Last updated: August 2, 2026</p>

      <div className="mt-10 space-y-8 text-sm leading-relaxed text-[color:var(--color-ink-muted)]">
        <Section title="1. What we collect">
          Account data (name, email, password hash), plan and license status, access requests,
          support tickets, and optional company / use-case details you provide during sign up.
        </Section>
        <Section title="2. What stays local">
          {APP_NAME} is designed so video binaries stay on your machine. We do not host your media
          library in our cloud for publishing.
        </Section>
        <Section title="3. How we use data">
          To create and secure accounts, grant or revoke licenses, respond to support, and (if you
          opt in) send product updates.
        </Section>
        <Section title="4. Platform connections">
          When you connect social accounts in the desktop app, tokens may sync to our backend for
          license and device management. Platform APIs process content according to their own
          policies.
        </Section>
        <Section title="5. Retention">
          We keep account and billing-related records while your account is active and as needed
          for legal or fraud prevention purposes.
        </Section>
        <Section title="6. Your choices">
          You can update profile details in the account area, decline marketing emails, and request
          deletion via{' '}
          <Link href="/support" className="text-[color:var(--color-signal)] underline-offset-2 hover:underline">
            support
          </Link>
          .
        </Section>
        <Section title="7. Contact">
          Privacy questions go through the same support channel as product help.
        </Section>
      </div>

      <p className="mt-12 text-sm">
        <Link href="/signup/agreement" className="text-[color:var(--color-signal)] underline-offset-2 hover:underline">
          ← Back to agreement
        </Link>
      </p>
    </main>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="text-base font-semibold text-[color:var(--color-ink)]">{title}</h2>
      <p className="mt-2">{children}</p>
    </section>
  );
}
