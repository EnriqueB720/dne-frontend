import { createContext } from 'react';

import { AuthCredentials, User, SignUpUser } from '@model';

export interface IAuthContext {
  user?: User;
  isLoading: boolean;
  isAuthenticated: boolean;
  /** `error` is the API error (see shared/lib/api-errors.ts) when ok is false. */
  login: (credentials: AuthCredentials) => Promise<{ ok: boolean; error?: unknown }>;
  register: (values: SignUpUser) => Promise<void>;
  logout: () => Promise<void>;
  refreshUserToken: () => Promise<void>;
}

export default createContext<IAuthContext>({
  user: undefined,
  isLoading: false,
  isAuthenticated: false,
  login: () => Promise.resolve({ ok: false }),
  register: () => Promise.resolve(),
  logout: () => Promise.resolve(),
  refreshUserToken: () => Promise.resolve(),
});