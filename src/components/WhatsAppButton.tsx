/**
 * Floating WhatsApp button, bottom right on every public page. Opens a chat with a short
 * greeting already written.
 */
import { getTranslations } from 'next-intl/server';
import { profile } from '@/lib/profile';
import { whatsappUrl } from '@/lib/contact/quote';
import WhatsAppIcon from './icons/WhatsAppIcon';

export default async function WhatsAppButton() {
  const t = await getTranslations('whatsapp');
  const label = t('label');
  return (
    <a
      className="jd-wa-float"
      href={whatsappUrl(profile.whatsapp, t('greeting'))}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      title={label}
    >
      <WhatsAppIcon />
      <span className="jd-wa-float-label">{t('cta')}</span>
    </a>
  );
}
