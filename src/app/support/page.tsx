'use client';

import { useState, type FormEvent } from 'react';
import { TicketRoutes } from '@social-publisher/shared';
import { apiFetch } from '../../lib/api';
import { readSession } from '../../lib/session';

export default function SupportPage() {
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');
    setStatus('');
    const session = readSession();
    if (!session?.token) {
      setError('Sign in to create a ticket');
      return;
    }
    try {
      await apiFetch(TicketRoutes.create, {
        method: 'POST',
        token: session.token,
        body: JSON.stringify({ subject, body, category: 'general', priority: 'medium' }),
      });
      setStatus('Ticket created');
      setSubject('');
      setBody('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed');
    }
  }

  return (
    <main className="mx-auto max-w-xl px-6 py-16">
      <h1 className="font-[family-name:var(--font-display)] text-4xl tracking-tight">Support</h1>
      <form onSubmit={onSubmit} className="mt-8 space-y-4">
        <label className="block text-sm">
          <span className="mb-1.5 block text-[color:var(--color-ink-muted)]">Subject</span>
          <input
            className="w-full rounded-md border border-[color:var(--color-line)] bg-[color:var(--color-panel)] px-3 py-2"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            required
            minLength={3}
          />
        </label>
        <label className="block text-sm">
          <span className="mb-1.5 block text-[color:var(--color-ink-muted)]">Message</span>
          <textarea
            className="min-h-32 w-full rounded-md border border-[color:var(--color-line)] bg-[color:var(--color-panel)] px-3 py-2"
            value={body}
            onChange={(e) => setBody(e.target.value)}
            required
            minLength={10}
          />
        </label>
        {error ? <p className="text-sm text-red-400">{error}</p> : null}
        {status ? <p className="text-sm text-[color:var(--color-signal)]">{status}</p> : null}
        <button
          type="submit"
          className="rounded-md bg-[color:var(--color-signal)] px-4 py-2.5 text-sm font-semibold text-[#06221f]"
        >
          Create ticket
        </button>
      </form>
    </main>
  );
}
