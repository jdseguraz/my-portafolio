/**
 * PublicHeader — Server Component
 * FR-122, FR-123, FR-124, ADR-48
 *
 * Renders the global public header: Logo (left), quick section links (centre),
 * LocaleSwitcher + ThemeToggle (right). Sticky, so the links are always at hand.
 * On small screens the links move into a hamburger menu (MobileMenu).
 * Lives inside NextIntlClientProvider in [locale]/layout.tsx so client sub-components
 * (LocaleSwitcher, ThemeToggle) have access to the intl context.
 */
import { getLocale, getTranslations } from 'next-intl/server';
import Logo from '@/components/Logo';
import LocaleSwitcher from '@/components/locale-switcher';
import ThemeToggle from '@/components/theme-toggle';
import MobileMenu from '@/components/MobileMenu';
import { serviceOffersVisible } from '@/content/services';

export default async function PublicHeader() {
  const t = await getTranslations('header');
  const locale = await getLocale();

  return (
    <header className="jd-header">
      <Logo ariaLabel={t('logoAlt')} />
      {/* Quick links to the home sections. Plain anchors: the browser scrolls to the hash
          natively on the home page and navigates there from any other page. */}
      <nav aria-label={t('navLabel')} className="jd-header-nav">
        <a href={`/${locale}#featured`}>{t('featured')}</a>
        <a href={`/${locale}#work`}>{t('projects')}</a>
        {serviceOffersVisible
          ? <a href={`/${locale}#services`} className="jd-header-cta">{t('contact')}</a>
          : <a href={`/${locale}#services`}>{t('services')}</a>}
      </nav>
      <div className="flex items-center gap-2 sm:gap-3">
        <LocaleSwitcher />
        <ThemeToggle />
        <MobileMenu
          links={[
            { href: `/${locale}#featured`, label: t('featured') },
            { href: `/${locale}#services`, label: t('services') },
            { href: `/${locale}#work`, label: t('projects') },
            { href: `/${locale}#certificates`, label: t('certificates') },
          ]}
          cta={serviceOffersVisible ? { href: `/${locale}#services`, label: t('contact') } : undefined}
          labels={{ open: t('menuOpen'), close: t('menuClose'), nav: t('navLabel') }}
        />
      </div>
    </header>
  );
}
