'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  LicenseRoutes,
  PlanRoutes,
  SubscriptionRoutes,
  type AccessRequest,
  type License,
  type Plan,
  type Subscription,
} from '@social-publisher/shared';
import { apiFetch } from '../../lib/api';
import { useAuth } from '../../components/AuthProvider';
import { downloadLinkProps, getWindowsDownloadUrl } from '../../lib/downloads';
import { readSession } from '../../lib/session';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';

export default function AccountPage() {
  const router = useRouter();
  const { ready, signedIn, user, session, signOut } = useAuth();
  const [sub, setSub] = useState<Subscription | null>(null);
  const [license, setLicense] = useState<License | null>(null);
  const [plan, setPlan] = useState<Plan | null>(null);
  const [requests, setRequests] = useState<AccessRequest[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!ready) return;
    if (!signedIn) {
      router.replace('/login');
      return;
    }
    const token = readSession()?.token;
    if (!token) return;

    void (async () => {
      try {
        const [s, l, reqs, plans] = await Promise.all([
          apiFetch<Subscription | null>(SubscriptionRoutes.current, { token }),
          apiFetch<License | null>(LicenseRoutes.current, { token }),
          apiFetch<AccessRequest[]>(SubscriptionRoutes.myRequests, { token }).catch(() => []),
          apiFetch<Plan[]>(PlanRoutes.list).catch(() => []),
        ]);
        setSub(s);
        setLicense(l);
        setRequests(reqs);
        const planId = s?.planId || session?.planId || reqs[0]?.planId;
        setPlan(plans.find((p) => p.id === planId) ?? null);
      } finally {
        setLoading(false);
      }
    })();
  }, [ready, signedIn, router, session?.planId]);

  if (!ready || !signedIn || !user || loading) {
    return <p className="text-[color:var(--color-ink-muted)]">Loading…</p>;
  }

  const pending = requests.find((r) => r.status === 'pending');

  return (
    <div>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="page-title text-4xl">Account</h1>
          <p className="mt-2 text-[color:var(--color-ink-muted)]">{user.email}</p>
        </div>
        <Button asChild>
          <Link href="/account/plan">Change plan</Link>
        </Button>
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        <StatCard
          title="Plan"
          body={
            plan
              ? `${plan.name} · $${plan.priceMonthly}/mo`
              : session?.planName
                ? `${session.planName} (requested)`
                : 'No plan yet'
          }
        />
        <StatCard
          title="Subscription"
          body={
            sub
              ? `${sub.status} · ends ${new Date(sub.currentPeriodEnd).toLocaleDateString()}`
              : pending
                ? `Pending request · ${pending.status}`
                : 'None — request a plan'
          }
        />
        <StatCard title="License" body={license ? `${license.status} · ${license.licenseKey}` : 'No license yet'} />
        <StatCard title="Name" body={user.profile.displayName || '—'} />
      </div>

      <DesktopAppCard />

      <Card className="mt-6 border-[color:var(--color-signal)]/25 bg-[color:var(--color-signal)]/5">
        <CardHeader>
          <CardTitle className="text-base">Connect social networks</CardTitle>
          <CardDescription>
            Add your YouTube / Meta / TikTok OAuth Client ID & Secret here, then Connect from the desktop app.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button asChild variant="secondary">
            <Link href="/account/integrations">Open Integrations</Link>
          </Button>
        </CardContent>
      </Card>

      {pending ? (
        <p className="mt-6 rounded-xl border border-[color:var(--color-line)] bg-[color:var(--color-panel)] p-4 text-sm text-[color:var(--color-ink-muted)]">
          You have a pending access request. We will follow up after offline payment for paid plans.
        </p>
      ) : null}

      <div className="mt-8 flex flex-wrap items-center gap-4 text-sm">
        {getWindowsDownloadUrl() ? (
          <a {...downloadLinkProps(getWindowsDownloadUrl()!)} className="text-[color:var(--color-signal)]">
            Download Windows
          </a>
        ) : (
          <Link href="/downloads" className="text-[color:var(--color-signal)]">
            Downloads
          </Link>
        )}
        <Link href="/invoices">Invoices</Link>
        <Link href="/support">Support</Link>
        <Badge variant="secondary">Signed in</Badge>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={() => {
            signOut();
            router.push('/');
          }}
        >
          Sign out
        </Button>
      </div>
    </div>
  );
}

function StatCard({ title, body }: { title: string; body: string }) {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardDescription className="uppercase tracking-wide">{title}</CardDescription>
        <CardTitle className="break-all text-base font-medium">{body}</CardTitle>
      </CardHeader>
    </Card>
  );
}

function DesktopAppCard() {
  const windowsUrl = getWindowsDownloadUrl();

  return (
    <Card className="mt-6 border-[color:var(--color-signal)]/25 bg-[color:var(--color-signal)]/5">
      <CardHeader>
        <CardTitle className="text-base">Desktop app</CardTitle>
        <CardDescription>
          Install Vrok on your computer to queue local uploads. Sign in with this same account.
          {windowsUrl ? ' Windows installer is ready.' : ''}
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-wrap gap-3">
        {windowsUrl ? (
          <Button asChild>
            <a {...downloadLinkProps(windowsUrl)}>Download for Windows</a>
          </Button>
        ) : (
          <Button asChild>
            <Link href="/downloads">Download app</Link>
          </Button>
        )}
        <Button asChild variant="secondary">
          <Link href="/downloads">All platforms</Link>
        </Button>
        <Button asChild variant="secondary">
          <Link href="/account/integrations">Open Integrations</Link>
        </Button>
      </CardContent>
    </Card>
  );
}
