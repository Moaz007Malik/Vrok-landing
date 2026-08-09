import Link from 'next/link';
import type { ReactNode } from 'react';
import { APP_NAME } from '@social-publisher/shared';

export default function TermsPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[color:var(--color-signal)]">
        Legal
      </p>
      <h1 className="mt-3 font-[family-name:var(--font-display)] text-4xl tracking-tight">
        Terms of Service
      </h1>
      <p className="mt-3 text-sm text-[color:var(--color-ink-muted)]">Last updated: August 2, 2026</p>

      <div className="mt-10 space-y-8 text-sm leading-relaxed text-[color:var(--color-ink-muted)]">
        <Section title="1. Service">
          {APP_NAME} provides a desktop application and related cloud services for account,
          licensing, and platform connections. Video files remain on your device unless you upload
          them to third-party platforms through the app.
        </Section>
        <Section title="2. Accounts">
          You are responsible for credentials and activity under your account. Do not share license
          keys beyond the device limits of your plan.
        </Section>
        <Section title="3. Plans & payment">
          Paid plans are activated manually after offline payment confirmation. Free or trial access
          may be limited. We may suspend access for unpaid or abusive use.
        </Section>
        <Section title="4. Acceptable use">
          You must comply with laws and with each social platform’s terms when publishing. Do not
          use the service to distribute malware, spam, or infringing content.
        </Section>
        <Section title="5. Third-party platforms">
          YouTube, Facebook, Instagram, TikTok, and similar services are independent. Their outages
          or policy changes are outside our control.
        </Section>
        <Section title="6. Disclaimer">
          The service is provided “as is.” We do not guarantee uninterrupted publishing or that
          platform APIs will remain available.
        </Section>
        <Section title="7. Contact">
          Questions about these terms: use the{' '}
          <Link href="/support" className="text-[color:var(--color-signal)] underline-offset-2 hover:underline">
            support
          </Link>{' '}
          page.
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
