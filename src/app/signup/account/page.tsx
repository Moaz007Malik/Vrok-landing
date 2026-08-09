'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { Field, NavButtons, SignupShell } from '../../../components/SignupShell';
import { useAuth } from '../../../components/AuthProvider';
import { readDraft, writeDraft } from '../../../lib/signup-draft';

export default function SignupAccountPage() {
  const router = useRouter();
  const { ready, signedIn } = useAuth();
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (ready && signedIn) {
      router.replace('/account');
      return;
    }
    const draft = readDraft();
    if (!draft.planId) {
      router.replace('/signup');
      return;
    }
    setFirstName(draft.firstName);
    setLastName(draft.lastName);
    setEmail(draft.email);
    setPassword(draft.password);
  }, [router, ready, signedIn]);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (password.length < 8) {
      setError('Password must be at least 8 characters');
      return;
    }
    if (!/[A-Z]/.test(password) || !/[a-z]/.test(password) || !/[0-9]/.test(password)) {
      setError('Use uppercase, lowercase, and a number');
      return;
    }
    writeDraft({ firstName, lastName, email, password });
    router.push('/signup/workspace');
  }

  return (
    <SignupShell
      step="account"
      title="Create your account"
      subtitle="Use a work email you check regularly — this is how you sign into the desktop app."
    >
      <form onSubmit={onSubmit} className="space-y-4">
        <div className="grid gap-3 sm:grid-cols-2">
          <Field label="First name" value={firstName} onChange={setFirstName} autoComplete="given-name" />
          <Field label="Last name" value={lastName} onChange={setLastName} autoComplete="family-name" />
        </div>
        <Field
          label="Work email"
          type="email"
          value={email}
          onChange={setEmail}
          autoComplete="email"
        />
        <Field
          label="Password"
          type="password"
          value={password}
          onChange={setPassword}
          autoComplete="new-password"
          hint="8+ characters with uppercase, lowercase, and a number."
        />
        {error ? <p className="text-sm text-red-400">{error}</p> : null}
        <NavButtons backHref="/signup" nextLabel="Continue" />
      </form>
    </SignupShell>
  );
}
