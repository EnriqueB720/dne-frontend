/**
 * Turns an API error into text in the user's language. The backend puts a
 * stable code in `extensions.originalError.code` (dne-backend
 * src/shared/errors/coded-error.ts); each code has an `errors.<CODE>` entry
 * in both dictionaries. Unknown codes fall back to `errors.generic`, never
 * to the raw (English) backend message.
 */
type Translate = (key: string, vars?: Record<string, string | number>) => string;

export const KNOWN_ERROR_CODES = [
  'EMAIL_TAKEN',
  'PHONE_TAKEN',
  'PHONE_INVALID',
  'COMPANY_TAKEN',
  'INVALID_CREDENTIALS',
  'SOCIAL_LOGIN_ONLY',
  'PRICE_INVALID',
  'PRICE_TOO_HIGH',
  'CURRENCY_INVALID',
  'SKILLS_NEED_PROFILE',
  'SKILLS_EMPTY',
  'AI_UNAVAILABLE',
] as const;

/** First error code in an Apollo v3/v4 error, a GraphQL response, or a thrown error. */
export function apiErrorCode(err: unknown): string | null {
  const e = err as any;
  const list: any[] = e?.errors ?? e?.graphQLErrors ?? e?.cause?.errors ?? [];
  for (const g of list) {
    const code = g?.extensions?.originalError?.code;
    if (typeof code === 'string') return code;
  }
  return null;
}

export function apiErrorMessage(err: unknown, t: Translate): string {
  const code = apiErrorCode(err);
  return code && (KNOWN_ERROR_CODES as readonly string[]).includes(code)
    ? t(`errors.${code}`)
    : t('errors.generic');
}
