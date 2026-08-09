'use client';

import { useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Suspense } from 'react';

/** Old /register URL → new /signup (keeps planId query). */
export default function RegisterRedirectPage() {
  return (
    <Suspense fallback={null}>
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
    <main className="mx-auto max-w-md px-6 py-16 text-[color:var(--color-ink-muted)]">
      Redirecting to sign up…
    </main>
  );
}
