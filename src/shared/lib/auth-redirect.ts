import { useContext, useEffect } from 'react';
import { useRouter } from 'next/router';

import AuthContext from '@/shared/contexts/auth.context';

/** Pages a signed-in user should never be sent back to. */
const AUTH_PAGES = ['/login', '/register', '/forgot-password', '/reset-password'];

/**
 * Where to go after signing in. Only same-site paths are allowed ("//evil.com"
 * and "/\evil.com" are rejected, which closes an open redirect), and never an
 * auth page itself — that is how Google sign-in used to land back on /login.
 */
export function safeNext(raw: unknown, fallback = '/'): string {
  if (typeof raw !== 'string' || !raw.startsWith('/') || raw.startsWith('//') || raw.startsWith('/\\')) {
    return fallback;
  }
  const path = raw.split(/[?#]/)[0];
  return AUTH_PAGES.some((p) => path === p || path.startsWith(`${p}/`)) ? fallback : raw;
}

/**
 * Login/register are for signed-out visitors: once a session exists (password
 * or Google), leave for `next`. Users who still need to pick an account type
 * are left alone — NextAuthBridge sends them to /complete-profile.
 */
export function useRedirectIfSignedIn(next: string): void {
  const router = useRouter();
  const { isAuthenticated, user } = useContext(AuthContext);
  useEffect(() => {
    if (!isAuthenticated || !user) return;
    if (!user.isCustomer && !user.isSupplier) return;
    router.replace(next);
  }, [isAuthenticated, user, next, router]);
}
