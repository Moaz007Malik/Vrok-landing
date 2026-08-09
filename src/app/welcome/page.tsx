'use client';

import { Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { APP_NAME } from '@social-publisher/shared';
import {
  downloadLinkProps,
  getWindowsDownloadUrl,
} from '../../lib/downloads';

export default function WelcomePage() {
  return (
    <Suspense fallback={<main className="mx-auto max-w-3xl px-6 py-16">Loading…</main>}>
      <WelcomeContent />
    </Suspense>
  );
}

function WelcomeContent() {
  const params = useSearchParams();
  const plan = params.get('plan') || 'your plan';
  const windowsUrl = getWindowsDownloadUrl();

  return (
    <main className="mx-auto max-w-3xl px-6 py-16 md:py-24">
      <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[color:var(--color-signal)]">
        You are in
      </p>
      <h1 className="mt-3 font-[family-name:var(--font-display)] text-4xl tracking-tight md:text-5xl">
        Welcome to {APP_NAME}
      </h1>
      <p className="mt-4 max-w-xl text-lg text-[color:var(--color-ink-muted)]">
        Your account is ready for <span className="text-[color:var(--color-ink)]">{plan}</span>.
        Next step: install the desktop app and sign in with the same email.
      </p>

      <ol className="mt-10 space-y-4 text-sm">
        <Step
          n="1"
          title="Download the desktop app"
          body={
            windowsUrl
              ? 'Windows installer is ready. macOS and Linux are coming later.'
              : 'Install Vrok on Windows from the downloads page.'
          }
        />
        <Step n="2" title="Sign in on desktop" body="Use the email and password you just created." />
        <Step
          n="3"
          title="Publish locally"
          body="Connect platforms, add videos, and queue uploads. Paid access is granted after offline payment if needed."
        />
      </ol>

      <div className="mt-12 flex flex-wrap gap-3">
        {windowsUrl ? (
          <a
            {...downloadLinkProps(windowsUrl)}
            className="rounded-md bg-[color:var(--color-signal)] px-6 py-3 text-sm font-semibold text-[#06221f]"
          >
            Download for Windows
          </a>
        ) : (
          <Link
            href="/downloads?from=signup"
            className="rounded-md bg-[color:var(--color-signal)] px-6 py-3 text-sm font-semibold text-[#06221f]"
          >
            Download the app
          </Link>
        )}
        <Link
          href={windowsUrl ? '/downloads?from=signup' : '/account'}
          className="rounded-md border border-[color:var(--color-line)] px-6 py-3 text-sm text-[color:var(--color-ink)]"
        >
          {windowsUrl ? 'All platforms' : 'View account'}
        </Link>
        {windowsUrl ? (
          <Link
            href="/account"
            className="rounded-md border border-[color:var(--color-line)] px-6 py-3 text-sm text-[color:var(--color-ink)]"
          >
            View account
          </Link>
        ) : null}
      </div>
    </main>
  );
}

function Step({ n, title, body }: { n: string; title: string; body: string }) {
  return (
    <li className="flex gap-4 rounded-xl border border-[color:var(--color-line)] bg-[color:var(--color-panel)] p-4">
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[color:var(--color-signal)]/15 text-sm font-semibold text-[color:var(--color-signal)]">
        {n}
      </span>
      <div>
        <p className="font-medium">{title}</p>
        <p className="mt-1 text-[color:var(--color-ink-muted)]">{body}</p>
      </div>
    </li>
  );
}
