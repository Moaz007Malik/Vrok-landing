import Link from 'next/link';

const posts = [
  {
    slug: 'local-first-publishing',
    title: 'Why local-first publishing matters',
    excerpt: 'Keep masters on disk. Sync only accounts, licenses, and upload logs.',
    date: '2026-08-01',
  },
  {
    slug: 'manual-billing',
    title: 'How manual subscriptions work',
    excerpt: 'Request a plan, pay offline, and we activate your license from admin.',
    date: '2026-07-20',
  },
];

export default function BlogPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="font-[family-name:var(--font-display)] text-4xl tracking-tight">Blog</h1>
      <p className="mt-3 text-[color:var(--color-ink-muted)]">Product notes and guides.</p>
      <ul className="mt-10 space-y-6">
        {posts.map((p) => (
          <li key={p.slug} className="border-b border-[color:var(--color-line)] pb-6">
            <p className="text-xs text-[color:var(--color-ink-muted)]">{p.date}</p>
            <h2 className="mt-1 text-xl font-semibold">{p.title}</h2>
            <p className="mt-2 text-sm text-[color:var(--color-ink-muted)]">{p.excerpt}</p>
          </li>
        ))}
      </ul>
      <p className="mt-8 text-sm">
        <Link href="/docs" className="text-[color:var(--color-signal)]">
          Read the docs
        </Link>
      </p>
    </main>
  );
}
