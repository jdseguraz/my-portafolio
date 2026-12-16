/**
 * "What I do": the services, each with a button that opens WhatsApp with a quote request
 * already written, then the AI development skills behind them.
 * While the offers are hidden (serviceOffersVisible), only the AI block shows and its
 * title becomes the section heading.
 * Server Component; content in src/content/services.ts.
 */
import TechMark from '@/components/TechMark';
import WhatsAppIcon from '@/components/icons/WhatsAppIcon';
import { aiSkills, services, serviceOffersVisible } from '@/content/services';
import { whatsappUrl } from '@/lib/contact/quote';

interface ServicesSectionProps {
  locale: 'es' | 'en';
  /** WhatsApp number, digits only with country code. */
  whatsapp: string;
  labels: { title: string; intro: string; cta: string; aiTitle: string; aiText: string };
  /** Show the numbered offers with quote buttons. Defaults to serviceOffersVisible. */
  showOffers?: boolean;
}

export default function ServicesSection({
  locale, whatsapp, labels, showOffers = serviceOffersVisible,
}: ServicesSectionProps) {
  return (
    <section className="jd-services" id="services" aria-labelledby="services-title">
      {showOffers && (
        <>
          <h2 id="services-title" className="jd-title">{labels.title}</h2>
          <p className="jd-section-note">{labels.intro}</p>

          <ul className="jd-services-grid">
            {services.map((s, i) => (
              <li key={s.key} className="jd-service">
                <span className="jd-service-num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <span className="jd-service-tag">{s.tag[locale]}</span>
                <h3>{s.title[locale]}</h3>
                <p>{s.description[locale]}</p>
                <ul className="jd-service-items">
                  {s.items[locale].map((item) => <li key={item}>{item}</li>)}
                </ul>
                <a
                  className="jd-service-cta"
                  href={whatsappUrl(whatsapp, s.message[locale])}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${labels.cta}: ${s.title[locale]}`}
                >
                  <WhatsAppIcon size={16} />
                  {labels.cta}
                </a>
              </li>
            ))}
          </ul>
        </>
      )}

      <div className="jd-ai">
        <div className="jd-ai-head">
          {showOffers
            ? <h3>{labels.aiTitle}</h3>
            : <h2 id="services-title">{labels.aiTitle}</h2>}
          <p>{labels.aiText}</p>
        </div>
        <ul className="jd-ai-skills">
          {aiSkills.map((skill) => (
            <li key={skill.name.en}>
              <TechMark name={skill.icon ?? skill.name.en} color={skill.color} letters={skill.mark} size={30} />
              <span>
                <strong>{skill.name[locale]}</strong>
                <small>{skill.note[locale]}</small>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
