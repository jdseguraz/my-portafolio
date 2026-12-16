/**
 * Public root layout — merged root + locale layout.
 * ADR-62, ADR-63, ADR-67, ADR-78
 * This file is the root layout for the (public) route group.
 * It renders <html lang={locale}> (dynamic per locale — resolves ADR-52).
 * It also hosts metadataBase (ADR-67).
 */
import type { Metadata } from 'next';
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import { Anton } from 'next/font/google';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/routing';
import PublicHeader from '@/components/PublicHeader';
import ThemeProvider from '@/components/theme-provider';
import BackgroundAmbient from '@/components/BackgroundAmbient';
import WhatsAppButton from '@/components/WhatsAppButton';
import SiteFooter from '@/components/SiteFooter';
import type { ReactNode } from 'react';
import '../../globals.css';

/** Condensed poster face for the hero's giant backdrop word and the name. */
const display = Anton({ weight: '400', subsets: ['latin'], variable: '--font-display', display: 'swap' });

// Static metadata export — metadataBase is resolved once here for all public routes (ADR-67).
export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'https://jdseguraz.com'),
  title: {
    // Page titles already carry the name ("Loft — David Segura"), so the template adds nothing.
    template: '%s',
    default: 'David Segura — Developer',
  },
};

type Props = {
  children: ReactNode;
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;

  // Validate locale before any next-intl call
  if (!routing.locales.includes(locale as (typeof routing.locales)[number])) {
    notFound();
  }

  // MANDATORY: must be first next-intl call (next-intl SSR contract)
  setRequestLocale(locale);

  const messages = await getMessages();

  return (
    <html lang={locale} suppressHydrationWarning>
      <body className={`${GeistSans.variable} ${GeistMono.variable} ${display.variable} antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <BackgroundAmbient />
          <NextIntlClientProvider messages={messages}>
            <PublicHeader />
            <main>{children}</main>
            <SiteFooter />
            <WhatsAppButton />
          </NextIntlClientProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
