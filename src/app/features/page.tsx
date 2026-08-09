export default function FeaturesPage() {
  const items = [
    {
      title: 'Local-first videos',
      body: 'Only file paths live in SQLite. Binaries stay on your machine.',
    },
    {
      title: 'Folder watching',
      body: 'Drop exports into a watched folder and enqueue publish jobs automatically.',
    },
    {
      title: 'Multi-platform queue',
      body: 'Pause, resume, and retry uploads across YouTube, Facebook, Instagram, and TikTok.',
    },
    {
      title: 'Manual subscriptions',
      body: 'Request access, pay offline, and an admin grants your license — no Stripe.',
    },
  ];
  return (
    <main className="mx-auto max-w-6xl px-6 py-16">
      <h1 className="font-[family-name:var(--font-display)] text-4xl tracking-tight">Features</h1>
      <p className="mt-3 max-w-2xl text-[color:var(--color-ink-muted)]">
        One composition for creators who already edit offline and need reliable distribution.
      </p>
      <div className="mt-12 grid gap-8 md:grid-cols-2">
        {items.map((item) => (
          <article key={item.title}>
            <h2 className="text-xl font-semibold">{item.title}</h2>
            <p className="mt-2 text-[color:var(--color-ink-muted)]">{item.body}</p>
          </article>
        ))}
      </div>
    </main>
  );
}
