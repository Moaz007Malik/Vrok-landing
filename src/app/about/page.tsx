export default function AboutPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="font-[family-name:var(--font-display)] text-4xl tracking-tight">About</h1>
      <p className="mt-6 text-lg leading-relaxed text-[color:var(--color-ink-muted)]">
        Vrok is built for teams that already edit offline. The desktop app owns media
        paths and upload workers; the cloud owns identity, licenses, and admin-granted access after
        offline payment.
      </p>
    </main>
  );
}
