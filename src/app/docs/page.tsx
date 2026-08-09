import Link from 'next/link';

export default function DocsPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="font-[family-name:var(--font-display)] text-4xl tracking-tight">Documentation</h1>
      <p className="mt-3 text-[color:var(--color-ink-muted)]">
        Quick start for Vrok desktop + cloud.
      </p>
      <div className="mt-10 space-y-8 text-sm leading-relaxed text-[color:var(--color-ink-muted)]">
        <section>
          <h2 className="text-lg font-semibold text-[color:var(--color-ink)]">1. Create an account</h2>
          <p className="mt-2">
            Sign up on the website, pick a plan, then download the desktop app.
          </p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-[color:var(--color-ink)]">2. Install & sign in</h2>
          <p className="mt-2">
            Get the Windows installer from the{' '}
            <Link href="/downloads" className="text-[color:var(--color-signal)]">
              Downloads
            </Link>{' '}
            page (or use Download for Windows on the home page). Install, then sign in with the same
            email. Free plan licenses activate automatically.
          </p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-[color:var(--color-ink)]">3. Connect platforms</h2>
          <p className="mt-2">
            Open Accounts and connect YouTube (and others) via OAuth. Configure developer credentials on the API
            server first.
          </p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-[color:var(--color-ink)]">4. Publish</h2>
          <p className="mt-2">
            Add local videos, publish to a connected account, and track the queue. Files never leave your machine
            except when uploading to the platform.
          </p>
        </section>
      </div>
      <p className="mt-10 text-sm">
        <Link href="/faq" className="text-[color:var(--color-signal)]">
          FAQ
        </Link>
        {' · '}
        <Link href="/support" className="text-[color:var(--color-signal)]">
          Support
        </Link>
      </p>
    </main>
  );
}
