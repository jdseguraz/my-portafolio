/**
 * "What I do": the services, then the AI development skills behind them.
 * Server Component; content in src/content/services.ts.
 */
import TechMark from '@/components/TechMark';
import { aiSkills, services } from '@/content/services';

interface ServicesSectionProps {
  locale: 'es' | 'en';
  labels: { title: string; aiTitle: string; aiText: string };
}

export default function ServicesSection({ locale, labels }: ServicesSectionProps) {
  return (
    <section className="jd-services" id="services" aria-labelledby="services-title">
      <h2 id="services-title" className="jd-title">{labels.title}</h2>

      <ul className="jd-services-grid">
        {services.map((s, i) => (
          <li key={s.key} className="jd-service">
            <span className="jd-service-num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
            <h3>{s.title[locale]}</h3>
            <p>{s.description[locale]}</p>
            <ul className="jd-service-items">
              {s.items[locale].map((item) => <li key={item}>{item}</li>)}
            </ul>
          </li>
        ))}
      </ul>

      <div className="jd-ai">
        <div className="jd-ai-head">
          <h3>{labels.aiTitle}</h3>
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
