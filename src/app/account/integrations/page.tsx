'use client';

import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { Check, Copy, ExternalLink, KeyRound, Lock, Trash2 } from 'lucide-react';
import { UserRoutes } from '@social-publisher/shared';
import { apiFetch } from '../../../lib/api';
import { useAuth } from '../../../components/AuthProvider';
import { readSession } from '../../../lib/session';
import { Alert, AlertDescription, AlertTitle } from '../../../components/ui/alert';
import { Badge } from '../../../components/ui/badge';
import { Button } from '../../../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../../components/ui/card';
import { Input } from '../../../components/ui/input';
import { Label } from '../../../components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../../components/ui/tabs';

type OAuthAppStatus = {
  platform: string;
  configured: boolean;
  source: 'user' | 'server' | 'none';
  clientIdHint: string | null;
  redirectUri: string;
  updatedAt: string | null;
};

type GuideLink = { label: string; href: string };

const PLATFORMS = [
  {
    id: 'youtube',
    label: 'YouTube',
    consoleUrl: 'https://console.cloud.google.com/apis/credentials',
    help: 'Create an OAuth 2.0 Client ID (Web application). Add the redirect URI below under Authorized redirect URIs. Enable YouTube Data API v3.',
    clientIdLabel: 'Client ID',
    clientSecretLabel: 'Client Secret',
    links: [
      { label: 'Google Cloud Credentials', href: 'https://console.cloud.google.com/apis/credentials' },
      { label: 'Create OAuth client', href: 'https://console.cloud.google.com/apis/credentials/oauthclient' },
      {
        label: 'Enable YouTube Data API',
        href: 'https://console.cloud.google.com/apis/library/youtube.googleapis.com',
      },
      {
        label: 'Google OAuth setup guide',
        href: 'https://developers.google.com/identity/protocols/oauth2/web-server#creatingcred',
      },
    ] satisfies GuideLink[],
  },
  {
    id: 'facebook',
    label: 'Facebook',
    consoleUrl: 'https://developers.facebook.com/apps/',
    help: 'Create a Meta app, add Facebook Login, then copy App ID and App Secret from Settings → Basic.',
    clientIdLabel: 'App ID',
    clientSecretLabel: 'App Secret',
    links: [
      { label: 'Meta Developer Apps', href: 'https://developers.facebook.com/apps/' },
      { label: 'Create an app', href: 'https://developers.facebook.com/apps/creation/' },
      {
        label: 'Facebook Login docs',
        href: 'https://developers.facebook.com/docs/facebook-login/guides/advanced/manual-flow',
      },
    ] satisfies GuideLink[],
  },
  {
    id: 'instagram',
    label: 'Instagram',
    consoleUrl: 'https://developers.facebook.com/apps/',
    help: 'Usually the same Meta app as Facebook. Use App ID / App Secret (or Instagram product credentials) and register the Instagram redirect URI.',
    clientIdLabel: 'App ID / Client ID',
    clientSecretLabel: 'App Secret / Client Secret',
    links: [
      { label: 'Meta Developer Apps', href: 'https://developers.facebook.com/apps/' },
      {
        label: 'Instagram API setup',
        href: 'https://developers.facebook.com/docs/instagram-platform/instagram-api-with-instagram-login/get-started',
      },
    ] satisfies GuideLink[],
  },
  {
    id: 'tiktok',
    label: 'TikTok',
    consoleUrl: 'https://developers.tiktok.com/apps/',
    help: 'Create a Login Kit app, then copy Client Key and Client Secret. Register the redirect URI exactly.',
    clientIdLabel: 'Client Key',
    clientSecretLabel: 'Client Secret',
    links: [
      { label: 'TikTok Developer Apps', href: 'https://developers.tiktok.com/apps/' },
      { label: 'Login Kit docs', href: 'https://developers.tiktok.com/doc/login-kit-web/' },
    ] satisfies GuideLink[],
  },
  {
    id: 'twitter',
    label: 'X (Twitter)',
    consoleUrl: 'https://developer.x.com/en/portal/dashboard',
    help: 'Create a Project + App with OAuth 2.0. Use Confidential client type, enable Read and Write, and add the callback URI below.',
    clientIdLabel: 'Client ID',
    clientSecretLabel: 'Client Secret',
    links: [
      { label: 'X Developer Portal', href: 'https://developer.x.com/en/portal/dashboard' },
      { label: 'OAuth 2.0 docs', href: 'https://docs.x.com/fundamentals/authentication/oauth-2-0/overview' },
      {
        label: 'App settings guide',
        href: 'https://docs.x.com/resources/fundamentals/developer-apps',
      },
    ] satisfies GuideLink[],
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    consoleUrl: 'https://www.linkedin.com/developers/apps',
    help: 'Create a LinkedIn app, request Sign In with LinkedIn + Share on LinkedIn products, then copy Client ID and Client Secret.',
    clientIdLabel: 'Client ID',
    clientSecretLabel: 'Client Secret',
    links: [
      { label: 'LinkedIn Developers', href: 'https://www.linkedin.com/developers/apps' },
      {
        label: 'Share on LinkedIn',
        href: 'https://learn.microsoft.com/en-us/linkedin/consumer/integrations/self-serve/share-on-linkedin',
      },
      {
        label: 'Auth docs',
        href: 'https://learn.microsoft.com/en-us/linkedin/shared/authentication/authorization-code-flow',
      },
    ] satisfies GuideLink[],
  },
  {
    id: 'threads',
    label: 'Threads',
    consoleUrl: 'https://developers.facebook.com/apps/',
    help: 'Use a Meta app with the Threads API product. Copy App ID / App Secret and add the Threads redirect URI.',
    clientIdLabel: 'App ID',
    clientSecretLabel: 'App Secret',
    links: [
      { label: 'Meta Developer Apps', href: 'https://developers.facebook.com/apps/' },
      {
        label: 'Threads API get started',
        href: 'https://developers.facebook.com/docs/threads/get-started',
      },
      {
        label: 'Threads permissions',
        href: 'https://developers.facebook.com/docs/threads/overview',
      },
    ] satisfies GuideLink[],
  },
  {
    id: 'pinterest',
    label: 'Pinterest',
    consoleUrl: 'https://developers.pinterest.com/apps/',
    help: 'Create a Pinterest app, enable Trial or Standard access, then copy App ID and App secret. Add the redirect URI under Redirect URIs.',
    clientIdLabel: 'App ID',
    clientSecretLabel: 'App secret',
    links: [
      { label: 'Pinterest Developers', href: 'https://developers.pinterest.com/apps/' },
      {
        label: 'OAuth & authentication',
        href: 'https://developers.pinterest.com/docs/getting-started/set-up-authentication-and-authorization/',
      },
      {
        label: 'API overview',
        href: 'https://developers.pinterest.com/docs/overview/welcome/',
      },
    ] satisfies GuideLink[],
  },
] as const;

export default function IntegrationsPage() {
  const router = useRouter();
  const { ready, signedIn } = useAuth();
  const [rows, setRows] = useState<OAuthAppStatus[]>([]);
  const [loading, setLoading] = useState(true);
  const [active, setActive] = useState<string>('youtube');
  const [clientId, setClientId] = useState('');
  const [clientSecret, setClientSecret] = useState('');
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const load = useCallback(async () => {
    const token = readSession()?.token;
    if (!token) return;
    const data = await apiFetch<OAuthAppStatus[]>(UserRoutes.oauthApps, { token });
    setRows(data);
  }, []);

  useEffect(() => {
    if (!ready) return;
    if (!signedIn) {
      router.replace(`/login?next=${encodeURIComponent('/account/integrations')}`);
      return;
    }
    void (async () => {
      try {
        await load();
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load');
      } finally {
        setLoading(false);
      }
    })();
  }, [ready, signedIn, router, load]);

  useEffect(() => {
    setClientId('');
    setClientSecret('');
    setMessage('');
    setError('');
  }, [active]);

  const current = rows.find((r) => r.platform === active);
  const meta = PLATFORMS.find((p) => p.id === active)!;

  async function onSave(e: FormEvent) {
    e.preventDefault();
    const token = readSession()?.token;
    if (!token) return;
    setBusy(true);
    setError('');
    setMessage('');
    try {
      await apiFetch(UserRoutes.oauthAppByPlatform(active), {
        method: 'PUT',
        token,
        body: JSON.stringify({ clientId, clientSecret }),
      });
      setClientId('');
      setClientSecret('');
      setMessage('Saved. Credentials are encrypted at rest (AES-256-GCM). Connect from the desktop app.');
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Save failed');
    } finally {
      setBusy(false);
    }
  }

  async function onRemove() {
    const token = readSession()?.token;
    if (!token) return;
    if (!confirm(`Remove your ${meta.label} OAuth app credentials?`)) return;
    setBusy(true);
    setError('');
    try {
      await apiFetch(UserRoutes.oauthAppByPlatform(active), { method: 'DELETE', token });
      setMessage('Removed your credentials for this platform.');
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Remove failed');
    } finally {
      setBusy(false);
    }
  }

  async function copyRedirect() {
    if (!current?.redirectUri) return;
    await navigator.clipboard.writeText(current.redirectUri);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  if (!ready || loading) {
    return <p className="text-[color:var(--color-ink-muted)]">Loading…</p>;
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="page-title text-4xl">Integrations</h1>
        <p className="mt-2 max-w-2xl text-[color:var(--color-ink-muted)]">
          Paste your own OAuth Client ID and Secret for each network. Secrets are encrypted before storage and never
          returned by the API.
        </p>
      </div>

      <Alert variant="info" className="mb-6">
        <Lock className="h-4 w-4 text-[color:var(--color-signal)]" />
        <AlertTitle>Encrypted at rest</AlertTitle>
        <AlertDescription>
          Client secrets and connected-account tokens use AES-256-GCM. Only you can use them via authenticated API
          calls — the UI shows a hint (last 4 characters), never the full secret.
        </AlertDescription>
      </Alert>

      <Tabs value={active} onValueChange={setActive}>
        <TabsList className="flex h-auto w-full flex-wrap justify-start gap-1">
          {PLATFORMS.map((p) => {
            const row = rows.find((r) => r.platform === p.id);
            return (
              <TabsTrigger key={p.id} value={p.id} className="gap-2">
                {p.label}
                {row?.configured ? (
                  <Badge variant="success" className="ml-1">
                    Ready
                  </Badge>
                ) : (
                  <Badge variant="secondary" className="ml-1">
                    Setup
                  </Badge>
                )}
              </TabsTrigger>
            );
          })}
        </TabsList>

        {PLATFORMS.map((p) => (
          <TabsContent key={p.id} value={p.id}>
            <Card>
              <CardHeader>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <KeyRound className="h-5 w-5 text-[color:var(--color-signal)]" />
                      {p.label} OAuth app
                    </CardTitle>
                    <CardDescription className="mt-2 max-w-xl">{p.help}</CardDescription>
                  </div>
                  <StatusBadge source={current?.source ?? 'none'} hint={current?.clientIdHint} />
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="rounded-lg border border-[color:var(--color-line)] bg-[color:var(--color-canvas)] p-4">
                  <p className="text-xs font-medium uppercase tracking-wide text-[color:var(--color-ink-muted)]">
                    Get your {p.clientIdLabel} & {p.clientSecretLabel}
                  </p>
                  <p className="mt-1 text-sm text-[color:var(--color-ink-muted)]">
                    Open the official console, create credentials, then paste them below.
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {p.links.map((link) => (
                      <Button key={link.href} asChild variant="secondary" size="sm">
                        <a href={link.href} target="_blank" rel="noreferrer">
                          <ExternalLink className="h-3.5 w-3.5" />
                          {link.label}
                        </a>
                      </Button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Authorized redirect URI</Label>
                  <div className="flex flex-col gap-2 sm:flex-row">
                    <Input readOnly value={current?.redirectUri ?? ''} className="font-mono text-xs" />
                    <Button type="button" variant="secondary" onClick={() => void copyRedirect()}>
                      {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                      {copied ? 'Copied' : 'Copy'}
                    </Button>
                  </div>
                  <p className="text-xs text-[color:var(--color-ink-muted)]">
                    Must match exactly in{' '}
                    <a
                      href={p.consoleUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[color:var(--color-signal)] underline-offset-2 hover:underline"
                    >
                      the developer console
                    </a>
                    .
                  </p>
                </div>

                <form onSubmit={(e) => void onSave(e)} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor={`${p.id}-client-id`}>{p.clientIdLabel}</Label>
                    <Input
                      id={`${p.id}-client-id`}
                      autoComplete="off"
                      placeholder={
                        current?.clientIdHint ? `Saved as ${current.clientIdHint}` : `Paste ${p.clientIdLabel}`
                      }
                      value={clientId}
                      onChange={(e) => setClientId(e.target.value)}
                      required
                      minLength={8}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor={`${p.id}-client-secret`}>{p.clientSecretLabel}</Label>
                    <Input
                      id={`${p.id}-client-secret`}
                      type="password"
                      autoComplete="new-password"
                      placeholder={`Paste ${p.clientSecretLabel}`}
                      value={clientSecret}
                      onChange={(e) => setClientSecret(e.target.value)}
                      required
                      minLength={8}
                    />
                  </div>

                  {error ? (
                    <Alert variant="destructive">
                      <AlertTitle>Could not save</AlertTitle>
                      <AlertDescription>{error}</AlertDescription>
                    </Alert>
                  ) : null}
                  {message ? (
                    <Alert variant="info">
                      <AlertTitle>Done</AlertTitle>
                      <AlertDescription>{message}</AlertDescription>
                    </Alert>
                  ) : null}

                  <div className="flex flex-wrap gap-2">
                    <Button type="submit" disabled={busy}>
                      {busy ? 'Saving…' : 'Save encrypted credentials'}
                    </Button>
                    {current?.source === 'user' ? (
                      <Button type="button" variant="destructive" disabled={busy} onClick={() => void onRemove()}>
                        <Trash2 className="h-4 w-4" />
                        Remove
                      </Button>
                    ) : null}
                  </div>
                </form>
              </CardContent>
            </Card>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}

function StatusBadge({ source, hint }: { source: string; hint?: string | null }) {
  if (source === 'user') {
    return (
      <Badge variant="success">
        Your credentials{hint ? ` · ${hint}` : ''}
      </Badge>
    );
  }
  if (source === 'server') {
    return <Badge variant="default">Server default</Badge>;
  }
  return <Badge variant="warning">Not configured</Badge>;
}
