/**
 * Tests for the footer's JSON-LD — schema.org Person + WebSite for search engines.
 */
import { describe, it, expect, vi } from 'vitest';

vi.mock('next-intl/server', () => ({ getLocale: vi.fn(), getTranslations: vi.fn() }));

import { buildStructuredData } from '../../src/components/SiteFooter';
import { profile, siteUrl } from '../../src/lib/profile';

describe('buildStructuredData', () => {
  const data = buildStructuredData('es', 'Proyectos de David Segura.', 'Desarrollador de software');
  const person = data['@graph'].find((n) => n['@type'] === 'Person')!;
  const site = data['@graph'].find((n) => n['@type'] === 'WebSite')!;

  it('describes the person with name, role, contact and profiles', () => {
    expect(person).toMatchObject({
      name: profile.name,
      jobTitle: 'Desarrollador de software',
      email: `mailto:${profile.email}`,
      url: `${siteUrl}/es`,
    });
    expect(person.sameAs).toEqual([profile.githubUrl, profile.linkedinUrl]);
  });

  it('describes the site in the page language, published by that person', () => {
    expect(site).toMatchObject({ url: `${siteUrl}/es`, inLanguage: 'es', publisher: { '@id': person['@id'] } });
  });
});
