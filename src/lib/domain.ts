export const DOMAIN = (process.env.EXPO_PUBLIC_ALLOWED_DOMAIN || 'hbplus.fit').toLowerCase();

// Exact match after "@", so evil-hbplus.fit and hbplus.fit.evil.com are rejected.
export const isAllowed = (email?: string | null) =>
  !!email && email.toLowerCase().split('@')[1] === DOMAIN;
