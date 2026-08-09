const faqs = [
  {
    q: 'Do you store my videos in the cloud?',
    a: 'No. Desktop keeps file paths only. Cloud receives upload logs and account state.',
  },
  {
    q: 'How do subscriptions work?',
    a: 'Request access, pay offline (bank/PayPal/cash), then an admin grants your plan and license.',
  },
  {
    q: 'Which platforms are supported?',
    a: 'YouTube, Facebook, Instagram, and TikTok via the desktop connect flow.',
  },
];

export default function FaqPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="font-[family-name:var(--font-display)] text-4xl tracking-tight">FAQ</h1>
      <div className="mt-10 space-y-8">
        {faqs.map((f) => (
          <div key={f.q}>
            <h2 className="text-lg font-semibold">{f.q}</h2>
            <p className="mt-2 text-[color:var(--color-ink-muted)]">{f.a}</p>
          </div>
        ))}
      </div>
    </main>
  );
}
