'use client';
/**
 * HeroMotion — the first screen, poster style: a giant "PORTFOLIO" word in the brand's
 * blue-violet behind the portrait, the name on the left, figures on the right.
 * FR-108, FR-109, FR-110, ADR-41, ADR-46, ADR-49
 *
 * Title: per-letter cascade; letters of a word never wrap apart.
 * The rest fades up after the title settles. Respects prefers-reduced-motion.
 */

import { Fragment } from 'react';
import Image from 'next/image';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowDown, MapPin } from 'lucide-react';
import GitHubIcon from '@/components/icons/GitHubIcon';
import LinkedInIcon from '@/components/icons/LinkedInIcon';
import GmailIcon from '@/components/icons/GmailIcon';
import WhatsAppIcon from '@/components/icons/WhatsAppIcon';

export interface HeroStat {
  value: string;
  label: string;
}

export interface HeroMotionProps {
  title: string;
  tagline: string;
  name: string;
  email: string;
  githubUrl: string;
  linkedinUrl: string;
  /** Chat link for the WhatsApp button beside the email one. */
  whatsappUrl?: string;
  /** Poster word behind the portrait, e.g. "PORTAFOLIO". */
  backdropWord?: string;
  portraitSrc?: string;
  /** Optional light-theme portrait; without it the dark one shows in both themes. */
  portraitLightSrc?: string;
  greeting?: string;
  role?: string;
  kicker?: string;
  ctaLabel?: string;
  location?: string;
  availability?: string;
  motto?: string;
  stats?: HeroStat[];
}

const LETTER_STAGGER = 0.04;
const LETTER_DURATION = 0.5;
const TAGLINE_DELAY = 0.9;
const SOCIAL_DELAY = 1.1;

const titleContainerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: LETTER_STAGGER } },
};

const letterVariants = {
  hidden: { y: -60, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: LETTER_DURATION, ease: [0.2, 0.65, 0.3, 0.95] as const },
  },
};

export default function HeroMotion({
  title,
  tagline,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  name: _name,
  email,
  githubUrl,
  linkedinUrl,
  whatsappUrl,
  backdropWord,
  portraitSrc,
  portraitLightSrc,
  greeting,
  role,
  kicker,
  ctaLabel,
  location,
  availability,
  motto,
  stats = [],
}: HeroMotionProps) {
  const shouldReduce = useReducedMotion();

  function makeVariants(delay: number) {
    if (shouldReduce) {
      return { initial: { opacity: 1, y: 0 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0 } };
    }
    return { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.5, delay } };
  }

  const titleWords = title.split(' ');

  return (
    <section className="jd-hero">
      {backdropWord && (
        <p className="jd-hero-backdrop" aria-hidden="true">{backdropWord}</p>
      )}
      {portraitSrc && (
        // Two portraits, one per theme; CSS shows the one that matches (see .jd-portrait-*).
        <div className={`jd-hero-portrait${portraitLightSrc ? ' has-light' : ''}`} aria-hidden="true">
          <Image className="jd-portrait-dark" src={portraitSrc} alt="" fill priority sizes="(max-width: 1023px) 90vw, 46vw" style={{ objectFit: 'contain', objectPosition: 'bottom' }} />
          {portraitLightSrc && (
            <Image className="jd-portrait-light" src={portraitLightSrc} alt="" fill priority sizes="(max-width: 1023px) 90vw, 46vw" style={{ objectFit: 'contain', objectPosition: 'bottom' }} />
          )}
        </div>
      )}

      <div className="jd-hero-left">
        {kicker && <p className="jd-hero-kicker">{kicker}</p>}
        {greeting && <p className="jd-hero-greeting">{greeting}</p>}
        <motion.h1
          className="jd-hero-name"
          variants={shouldReduce ? undefined : titleContainerVariants}
          initial={shouldReduce ? undefined : 'hidden'}
          animate={shouldReduce ? undefined : 'visible'}
          aria-label={title}
        >
          {titleWords.map((word, w) => (
            // Each word stays on one line; the plain space between words is where it may wrap.
            <Fragment key={`${word}-${w}`}>
              {w > 0 && ' '}
              <span style={{ display: 'inline-block', whiteSpace: 'nowrap' }} aria-hidden="true">
                {word.split('').map((char, i) => (
                  <motion.span key={`${char}-${i}`} variants={shouldReduce ? undefined : letterVariants} style={{ display: 'inline-block' }}>
                    {char}
                  </motion.span>
                ))}
              </span>
            </Fragment>
          ))}
          <span className="jd-hero-dot" aria-hidden="true">.</span>
        </motion.h1>

        <motion.div {...makeVariants(TAGLINE_DELAY)} className="jd-hero-copy">
          {role && <p className="jd-hero-role">{role}</p>}
          <p className="jd-hero-tagline">{tagline}</p>
        </motion.div>

        <motion.div {...makeVariants(SOCIAL_DELAY)} className="jd-hero-actions">
          {ctaLabel && (
            <a href="#work" className="jd-hero-cta">
              {ctaLabel}
              <ArrowDown size={16} strokeWidth={2.2} aria-hidden="true" />
            </a>
          )}
          <div className="flex items-center gap-2">
            <a href={githubUrl} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="jd-social">
              <GitHubIcon size={20} ariaLabel="GitHub" className="jd-social-github" />
            </a>
            <a href={linkedinUrl} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="jd-social">
              <LinkedInIcon size={20} ariaLabel="LinkedIn" className="jd-social-linkedin" />
            </a>
            <a href={`mailto:${email}`} aria-label="Email" className="jd-social">
              <GmailIcon size={20} ariaLabel="Email" />
            </a>
            {whatsappUrl && (
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="jd-social">
                <WhatsAppIcon size={20} className="jd-social-whatsapp" />
              </a>
            )}
          </div>
          {location && (
            <p className="jd-hero-location"><MapPin size={14} aria-hidden="true" />{location}</p>
          )}
        </motion.div>
      </div>

      {(availability || motto || stats.length > 0) && (
        <aside className="jd-hero-right">
          {availability && (
            <p className="jd-hero-available"><span aria-hidden="true" />{availability}</p>
          )}
          {motto && <p className="jd-hero-motto">{motto}</p>}
          {stats.length > 0 && (
            <dl className="jd-hero-stats">
              {stats.map((s) => (
                <div key={s.label}>
                  <dt>{s.label}</dt>
                  <dd>{s.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </aside>
      )}
    </section>
  );
}
