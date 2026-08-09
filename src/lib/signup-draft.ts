export const SIGNUP_DRAFT_KEY = 'sp_signup_draft';

export type SignupDraft = {
  planId: string;
  planName: string;
  priceMonthly: number;
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  company: string;
  useCase: string;
  acceptedTerms: boolean;
  acceptedPrivacy: boolean;
  marketingOptIn: boolean;
};

export const emptyDraft = (): SignupDraft => ({
  planId: '',
  planName: '',
  priceMonthly: 0,
  firstName: '',
  lastName: '',
  email: '',
  password: '',
  company: '',
  useCase: '',
  acceptedTerms: false,
  acceptedPrivacy: false,
  marketingOptIn: false,
});

export function readDraft(): SignupDraft {
  if (typeof window === 'undefined') return emptyDraft();
  try {
    const raw = sessionStorage.getItem(SIGNUP_DRAFT_KEY);
    if (!raw) return emptyDraft();
    return { ...emptyDraft(), ...JSON.parse(raw) };
  } catch {
    return emptyDraft();
  }
}

export function writeDraft(patch: Partial<SignupDraft>): SignupDraft {
  const next = { ...readDraft(), ...patch };
  sessionStorage.setItem(SIGNUP_DRAFT_KEY, JSON.stringify(next));
  return next;
}

export function clearDraft() {
  sessionStorage.removeItem(SIGNUP_DRAFT_KEY);
}

export const SIGNUP_STEPS = [
  { id: 'plan', label: 'Plan', href: '/signup' },
  { id: 'account', label: 'Account', href: '/signup/account' },
  { id: 'workspace', label: 'Workspace', href: '/signup/workspace' },
  { id: 'agreement', label: 'Agreement', href: '/signup/agreement' },
] as const;

export type SignupStepId = (typeof SIGNUP_STEPS)[number]['id'];
