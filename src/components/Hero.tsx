/**
 * Hero — Server Component data wrapper.
 * FR-108, FR-109, ADR-46, ADR-47
 *
 * Reads translations server-side via getTranslations('hero').
 * Imports profile constants from src/lib/profile.ts.
 * Passes resolved serializable props to HeroMotion (Client Component).
 */

import { getTranslations } from 'next-intl/server';
import { profile } from '@/lib/profile';
import HeroMotion from '@/components/HeroMotion';
import { getAllProjects } from '@/lib/projects/catalog';
import { collectTechStack } from '@/lib/tech/stack';
import { yearsSince } from '@/lib/experience';
import { whatsappUrl } from '@/lib/contact/quote';

export default async function Hero() {
  const t = await getTranslations('hero');

  // Figures come from the catalog itself, so they stay true as projects are added.
  const projects = getAllProjects();
  const stats = [
    { value: `${yearsSince(profile.careerStart)}+`, label: t('stats.years') },
    { value: String(projects.length), label: t('stats.projects') },
    { value: String(collectTechStack(projects).length), label: t('stats.techs') },
    { value: String(projects.filter((p) => p.live_url).length), label: t('stats.live') },
  ];

  return (
    <HeroMotion
      title={t('title')}
      tagline={t('tagline')}
      name={profile.name}
      email={profile.email}
      githubUrl={profile.githubUrl}
      linkedinUrl={profile.linkedinUrl}
      whatsappUrl={whatsappUrl(profile.whatsapp, t('whatsappGreeting'))}
      backdropWord={t('backdrop')}
      portraitSrc={profile.portrait}
      portraitLightSrc={profile.portraitLight}
      greeting={t('greeting')}
      role={t('role')}
      kicker={t('kicker')}
      ctaLabel={t('cta')}
      location={t('location')}
      availability={t('availability')}
      motto={t('motto')}
      stats={stats}
    />
  );
}
