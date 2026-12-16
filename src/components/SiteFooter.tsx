/**
 * Site footer: who, where to look, how to reach out — plus the structured data
 * (schema.org Person + WebSite, as JSON-LD) that search engines read.
 * Server Component.
 */
import { getLocale, getTranslations } from 'next-intl/server';
import { profile, siteUrl } from '@/lib/profile';
import { whatsappUrl } from '@/lib/contact/quote';
import { serviceOffersVisible } from '@/content/services';
import GitHubIcon from '@/components/icons/GitHubIcon';
import LinkedInIcon from '@/components/icons/LinkedInIcon';
import GmailIcon from '@/components/icons/GmailIcon';
import WhatsAppIcon from '@/components/icons/WhatsAppIcon';

/** schema.org graph describing the person behind the site and the site itself. */
export function buildStructuredData(locale: string, description: string, jobTitle: string) {
  const url = `${siteUrl}/${locale}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': `${siteUrl}/#person`,
        name: profile.name,
        url,
        email: `mailto:${profile.email}`,
        jobTitle,
        description,
        address: { '@type': 'PostalAddress', addressCountry: 'CO' },
        sameAs: [profile.githubUrl, profile.linkedinUrl],
      },
      {
        '@type': 'WebSite',
        '@id': `${siteUrl}/#website`,
        url,
        name: profile.name,
        description,
        inLanguage: locale,
        publisher: { '@id': `${siteUrl}/#person` },
      },
    ],
  };
}

export default async function SiteFooter() {
  const t = await getTranslations('footer');
  const tMeta = await getTranslations('meta');
  const locale = await getLocale();
  const year = new Date().getFullYear();
  const jsonLd = buildStructuredData(locale, tMeta('description'), t('role'));

  const socials = [
    { href: profile.githubUrl, label: 'GitHub', icon: <GitHubIcon size={18} ariaLabel="" className="jd-social-github" /> },
    { href: profile.linkedinUrl, label: 'LinkedIn', icon: <LinkedInIcon size={18} ariaLabel="" className="jd-social-linkedin" /> },
    { href: `mailto:${profile.email}`, label: 'Email', icon: <GmailIcon size={18} /> },
    { href: whatsappUrl(profile.whatsapp), label: 'WhatsApp', icon: <WhatsAppIcon size={18} className="jd-footer-wa" /> },
  ];

  return (
    <footer className="jd-footer">
      <div className="jd-footer-inner">
        <div className="jd-footer-brand">
          <p className="jd-footer-name">{profile.name}</p>
          <p>{t('role')} · {t('location')}</p>
          <p className="jd-footer-tagline">{t('tagline')}</p>
        </div>

        <nav aria-label={t('navLabel')} className="jd-footer-nav">
          <a href={`/${locale}#work`}>{t('work')}</a>
          {serviceOffersVisible && <a href={`/${locale}#services`}>{t('contact')}</a>}
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
        </nav>

        <ul className="jd-footer-social" aria-label={t('socialLabel')}>
          {socials.map((s) => (
            <li key={s.label}>
              <a
                className="jd-social"
                href={s.href}
                aria-label={s.label}
                title={s.label}
                {...(s.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer me' } : {})}
              >
                {s.icon}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <p className="jd-footer-copy">
        © {year} {profile.name}. {t('rights')}
      </p>
      <script
        type="application/ld+json"
        // Static data from this file and the messages; `<` is escaped so it cannot close the tag.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
    </footer>
  );
}
