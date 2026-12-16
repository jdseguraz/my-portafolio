/**
 * Public home page — gallery of published projects.
 * FR-103, FR-104, FR-105, FR-106, FR-107, ADR-43, ADR-44, ADR-51
 *
 * Static. Renders the poster hero with the technology strip, the featured ring, the
 * edge-to-edge gallery of all projects (each opens in a modal) and the quote section.
 */
import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { getImageProps } from 'next/image';
import Hero from '@/components/Hero';
import ProjectGallery, { type GalleryProject } from '@/components/ProjectGallery';
import EmptyState from '@/components/EmptyState';
import TechMarquee from '@/components/TechMarquee';
import FeaturedCarousel, { type FeaturedItem } from '@/components/FeaturedCarousel';
import ServicesSection from '@/components/ServicesSection';
import CertificatesSection from '@/components/CertificatesSection';
import { certificates } from '@/content/certificates';
import { getAllProjects } from '@/lib/projects/catalog';
import { getLocalizedField } from '@/lib/i18n/fallback';
import { collectTechStack } from '@/lib/tech/stack';
import { profile } from '@/lib/profile';
import { buildAlternates } from '@/lib/seo/alternates';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

/** Rebuild once a day so date-based figures (years of experience) stay current. */
export const revalidate = 86400;

/** How many projects ride the featured ring (the first ones by display order). */
const FEATURED_COUNT = 8;

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'meta' });
  const title = t('title');
  const description = t('description');

  return {
    title,
    description,
    alternates: buildAlternates('', locale as 'en' | 'es'),
    openGraph: {
      title,
      description,
      type: 'website',
      locale: locale === 'es' ? 'es_ES' : 'en_US',
      url: `/${locale}`,
    },
    twitter: {
      card: 'summary_large_image',
    },
  };
}

export default async function HomePage({ params }: Props) {
  const { locale } = await params;

  // MANDATORY: must be called before any other next-intl API
  setRequestLocale(locale);

  // Projects come from local files (src/content/projects), in their file order.
  const safeProjects = getAllProjects();

  const loc = locale as 'en' | 'es';
  const t = await getTranslations('home');
  const tTech = await getTranslations('tech');
  const techs = collectTechStack(safeProjects);

  // Covers go through the image optimizer so the ring's WebGL textures stay same-origin.
  const featured: FeaturedItem[] = safeProjects
    .filter((p) => p.cover_image_url)
    .slice(0, FEATURED_COUNT)
    .map((p) => ({
      slug: p.slug,
      title: getLocalizedField(p, 'title', loc),
      subtitle: getLocalizedField(p, 'subtitle', loc),
      coverSrc: getImageProps({ src: p.cover_image_url!, alt: '', width: 640, height: 400 }).props.src,
      tags: p.tags,
    }));

  // The modal needs each description as rendered markdown; render it here, on the server,
  // so no markdown parser ships to the browser.
  const tProject = await getTranslations('project');
  const gallery: GalleryProject[] = safeProjects.map((p) => ({
    slug: p.slug,
    title: getLocalizedField(p, 'title', loc),
    subtitle: getLocalizedField(p, 'subtitle', loc),
    coverUrl: p.cover_image_url,
    images: p.gallery_images ?? [],
    tags: p.tags,
    liveUrl: p.live_url,
    repoUrl: p.repo_url,
    description: <ReactMarkdown remarkPlugins={[remarkGfm]}>{getLocalizedField(p, 'description', loc)}</ReactMarkdown>,
  }));

  return (
    <>
      {/* First screen: the poster hero and the technology strip under it. */}
      <div className="jd-fold">
        <Hero />
        <TechMarquee items={techs} label={tTech('label')} />
      </div>

      {featured.length > 0 && (
        <div className="jd-featured-band" id="featured">
          <FeaturedCarousel
            items={featured}
            labels={{ region: t('carousel'), prev: t('prev'), next: t('next'), view: t('view') }}
          />
        </div>
      )}

      <ServicesSection
        locale={loc}
        whatsapp={profile.whatsapp}
        labels={{
          title: t('servicesTitle'), intro: t('servicesIntro'), cta: t('servicesCta'),
          aiTitle: t('aiTitle'), aiText: t('aiText'),
        }}
      />

      <section className="jd-section" id="work" aria-labelledby="all-title">
        <h2 id="all-title" className="jd-title">{t('allTitle')}</h2>
        <p className="jd-section-note">{t('allNote')}</p>
        {safeProjects.length === 0 ? (
          <EmptyState />
        ) : (
          <ProjectGallery
            projects={gallery}
            labels={{
              open: t('view'),
              close: tProject('close'),
              stack: tProject('stack'),
              tags: tProject('tags'),
              visit: tProject('visitSite'),
              source: tProject('viewSource'),
            }}
          />
        )}
      </section>

      <CertificatesSection
        certificates={certificates}
        locale={locale}
        labels={{
          title: t('certsTitle'),
          intro: t('certsIntro'),
          hours: t('certsHours'),
          open: t('certsOpen'),
          close: tProject('close'),
        }}
      />

    </>
  );
}
