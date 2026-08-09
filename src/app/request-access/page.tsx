'use client';

import { Suspense, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

/** Prefer the unified signup + plan flow. */
export default function RequestAccessRedirectPage() {
  return (
    <Suspense fallback={<main className="mx-auto max-w-xl px-6 py-16">Redirecting…</main>}>
      <Redirect />
    </Suspense>
  );
}

function Redirect() {
  const router = useRouter();
  const params = useSearchParams();

  useEffect(() => {
    const q = params.toString();
    router.replace(q ? `/signup?${q}` : '/signup');
  }, [router, params]);

  return (
    <main className="mx-auto max-w-xl px-6 py-16 text-[color:var(--color-ink-muted)]">
      Taking you to sign up…
    </main>
  );
}
