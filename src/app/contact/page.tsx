import Link from 'next/link';

export default function ContactPage() {
  return (
    <main className="mx-auto max-w-xl px-6 py-16">
      <h1 className="font-[family-name:var(--font-display)] text-4xl tracking-tight">Contact</h1>
      <p className="mt-3 text-[color:var(--color-ink-muted)]">
        Sales and support for Vrok.
      </p>
      <dl className="mt-10 space-y-4 text-sm">
        <div>
          <dt className="text-[color:var(--color-ink-muted)]">Sales</dt>
          <dd className="mt-1">
            <a className="text-[color:var(--color-signal)]" href="mailto:sales@socialpublisher.app">
              sales@socialpublisher.app
            </a>
          </dd>
        </div>
        <div>
          <dt className="text-[color:var(--color-ink-muted)]">Support</dt>
          <dd className="mt-1">
            <Link href="/support" className="text-[color:var(--color-signal)]">
              Open a ticket
            </Link>
          </dd>
        </div>
      </dl>
    </main>
  );
}
