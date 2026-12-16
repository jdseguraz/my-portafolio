/**
 * Next 16 proxy (renamed from middleware.ts per proxy.md line 11).
 * Delegates every public path to next-intl for locale detection and prefixing.
 */
import createIntlMiddleware from 'next-intl/middleware';
import { routing } from '@/i18n/routing';

export const proxy = createIntlMiddleware(routing);

export const config = {
  matcher: [
    // Root: explicit entry so next-intl can redirect `/` → `/{detected-locale}`.
    // The generic pattern below SHOULD cover it, but Next 16's path-to-regexp can
    // miss the root path in practice — keep `/` explicit for resilience.
    '/',
    // Public paths handled by next-intl. Excludes api/_next/static assets.
    '/((?!api|_next|.*\\..*).*)',
  ],
};
