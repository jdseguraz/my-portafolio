'use client';

/**
 * Project detail, laid out like a Figma file: the cover sits as a frame on a dotted canvas
 * (click it to open the viewer), the description runs beside an inspector panel with the
 * stack and its brand marks, and the gallery opens in the same full-screen viewer.
 *
 * Exactly three <section>s (header, description, gallery) — the gallery one only when there
 * are images; the inspector is an <aside> and its titles are h3, so the gallery heading stays
 * the page's only h2.
 */
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import Image from 'next/image';
import { motion, useReducedMotion } from 'motion/react';
import { ChevronLeft, ChevronRight, ExternalLink, Maximize2, X } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import GitHubIcon from '@/components/icons/GitHubIcon';
import TechMark from '@/components/TechMark';
import { splitTags } from '@/lib/tech/stack';

interface DetailLabels {
  stack: string;
  tags: string;
  links: string;
  images: string;
  expand: string;
  close: string;
  prev: string;
  next: string;
}

const DEFAULT_LABELS: DetailLabels = {
  stack: 'Stack',
  tags: 'Tags',
  links: 'Links',
  images: 'Images',
  expand: 'View full size',
  close: 'Close',
  prev: 'Previous image',
  next: 'Next image',
};

interface ProjectDetailMotionProps {
  title: string;
  subtitle: string;
  tags: string[];
  descriptionNode: ReactNode;
  galleryUrls: string[];
  backLinkLabel: string;
  galleryHeading: string;
  coverUrl?: string | null;
  liveUrl?: string | null;
  liveLinkLabel?: string;
  repoUrl?: string | null;
  repoLinkLabel?: string;
  labels?: Partial<DetailLabels>;
}


/** Full-screen image viewer: arrows or ←/→ to move, Esc or the close button to leave. */
function Viewer({
  urls, index, title, labels, onClose, onMove,
}: {
  urls: string[]; index: number; title: string; labels: DetailLabels;
  onClose: () => void; onMove: (i: number) => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const many = urls.length > 1;
  const move = useCallback((d: number) => onMove((index + d + urls.length) % urls.length), [index, urls.length, onMove]);

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
      opener?.focus?.();
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (many && e.key === 'ArrowRight') move(1);
      else if (many && e.key === 'ArrowLeft') move(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [many, move, onClose]);

  return (
    <div className="jd-viewer" role="dialog" aria-modal="true" aria-label={title} onClick={onClose}>
      <div className="jd-viewer-bar" onClick={(e) => e.stopPropagation()}>
        <p>{title}{many && <span>{`${index + 1} / ${urls.length}`}</span>}</p>
        <button ref={closeRef} type="button" onClick={onClose} aria-label={labels.close}><X size={18} /></button>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element -- full-size view of an image already optimised on the page */}
      <img className="jd-viewer-img" src={urls[index]} alt={`${title} — ${index + 1}`} onClick={(e) => e.stopPropagation()} />
      {many && (
        <>
          <button type="button" className="jd-viewer-nav prev" aria-label={labels.prev} onClick={(e) => { e.stopPropagation(); move(-1); }}><ChevronLeft size={22} /></button>
          <button type="button" className="jd-viewer-nav next" aria-label={labels.next} onClick={(e) => { e.stopPropagation(); move(1); }}><ChevronRight size={22} /></button>
        </>
      )}
    </div>
  );
}

export default function ProjectDetailMotion({
  title,
  subtitle,
  tags,
  descriptionNode,
  galleryUrls,
  backLinkLabel,
  galleryHeading,
  coverUrl,
  liveUrl,
  liveLinkLabel,
  repoUrl,
  repoLinkLabel,
  labels: labelOverrides,
}: ProjectDetailMotionProps) {
  const shouldReduce = useReducedMotion();
  const labels = { ...DEFAULT_LABELS, ...labelOverrides };
  const gallery = galleryUrls ?? [];
  const { stack, other } = splitTags(tags ?? []);
  // Everything the viewer can show: the cover first, then the gallery.
  const viewable = [...(coverUrl ? [coverUrl] : []), ...gallery];
  const [open, setOpen] = useState<number | null>(null);

  const makeAnimate = (delay: number) =>
    shouldReduce
      ? { initial: { opacity: 1, y: 0 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0 } }
      : { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.5, delay } };

  const galleryVariants = shouldReduce
    ? { initial: { opacity: 1, y: 0 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0 } }
    : {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: '-50px' },
        transition: { duration: 0.5, delay: 0.2 },
      };

  const hasLinks = Boolean((liveUrl && liveLinkLabel) || (repoUrl && repoLinkLabel));

  return (
    <article className="px-4 sm:px-6 py-8 sm:py-12 max-w-6xl mx-auto">
      <motion.section {...makeAnimate(0)} className="mb-8 sm:mb-10">
        <Link href="/" className="text-sm opacity-70 hover:opacity-100 underline" data-testid="nav-link">
          ← {backLinkLabel}
        </Link>
        <div className="mt-6 flex flex-wrap items-end justify-between gap-6">
          <div className="min-w-0">
            <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold text-balance leading-[1.05] tracking-tight">{title}</h1>
            {subtitle && <p className="opacity-70 mt-3 text-lg text-balance">{subtitle}</p>}
          </div>
          {hasLinks && (
            <div className="flex flex-wrap items-center gap-3">
              {liveUrl && liveLinkLabel && (
                <a href={liveUrl} target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-foreground text-background text-sm font-medium hover:opacity-90 transition-opacity">
                  {liveLinkLabel}
                  <ExternalLink size={14} strokeWidth={2} aria-hidden="true" />
                </a>
              )}
              {repoUrl && repoLinkLabel && (
                <a href={repoUrl} target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 border border-foreground/20 text-sm font-medium hover:bg-foreground/5 transition-colors">
                  <GitHubIcon size={16} ariaLabel={repoLinkLabel} />
                  {repoLinkLabel}
                </a>
              )}
            </div>
          )}
        </div>
      </motion.section>

      {coverUrl && (
        <motion.div {...makeAnimate(0.05)} className="jd-canvas">
          <div className="jd-frame-label" aria-hidden="true">
            <span>▢ {title}</span>
            {viewable.length > 1 && <span>{`1 / ${viewable.length}`}</span>}
          </div>
          <button type="button" className="jd-frame" onClick={() => setOpen(0)} aria-label={`${labels.expand}: ${title}`}>
            <Image
              src={coverUrl}
              alt={title}
              width={1600}
              height={1000}
              priority
              sizes="(max-width: 1152px) 100vw, 1100px"
              style={{ width: '100%', height: 'auto' }}
            />
            <span className="jd-frame-hint" aria-hidden="true"><Maximize2 size={14} /> {labels.expand}</span>
          </button>
        </motion.div>
      )}

      <div className="mt-10 sm:mt-14 grid gap-10 lg:grid-cols-[minmax(0,1fr)_300px]">
        <motion.section {...makeAnimate(0.1)} className="min-w-0">
          {descriptionNode}
        </motion.section>

        <aside className="jd-inspector">
          {stack.length > 0 && (
            <div className="jd-inspector-group">
              <h3>{labels.stack}</h3>
              <ul className="jd-stack">
                {stack.map((t) => (
                  <li key={t.name}>
                    <TechMark name={t.name} color={t.color} size={22} />
                    <span>{t.name}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {other.length > 0 && (
            <div className="jd-inspector-group">
              <h3>{labels.tags}</h3>
              <ul className="jd-chips">
                {other.map((tag) => <li key={tag}>{tag}</li>)}
              </ul>
            </div>
          )}
          {hasLinks && (
            <div className="jd-inspector-group">
              <h3>{labels.links}</h3>
              <ul className="jd-links">
                {liveUrl && liveLinkLabel && (
                  <li><a href={liveUrl} target="_blank" rel="noopener noreferrer"><ExternalLink size={14} aria-hidden="true" />{new URL(liveUrl).host}</a></li>
                )}
                {repoUrl && repoLinkLabel && (
                  <li><a href={repoUrl} target="_blank" rel="noopener noreferrer"><GitHubIcon size={14} ariaLabel="" />{repoLinkLabel}</a></li>
                )}
              </ul>
            </div>
          )}
          {viewable.length > 0 && (
            <div className="jd-inspector-group">
              <h3>{labels.images}</h3>
              <p className="jd-inspector-value">{viewable.length}</p>
            </div>
          )}
        </aside>
      </div>

      {gallery.length > 0 && (
        <motion.section {...galleryVariants} className="mt-12 sm:mt-16">
          <h2 className="text-xl sm:text-2xl font-semibold mb-4 sm:mb-6">{galleryHeading}</h2>
          <div className="grid gap-4 sm:gap-6 sm:grid-cols-2">
            {gallery.map((url, i) => (
              <button key={url} type="button" className="jd-frame jd-thumb" onClick={() => setOpen(i + (coverUrl ? 1 : 0))}
                aria-label={`${labels.expand}: ${title} — ${i + 1}`}>
                <Image
                  src={url}
                  alt={`${title} — image ${i + 1}`}
                  width={1200}
                  height={800}
                  style={{ width: '100%', height: 'auto' }}
                  // The first image on screen loads first: the cover when there is one.
                  priority={!coverUrl && i === 0}
                  sizes="(max-width: 640px) 100vw, 560px"
                />
                <span className="jd-frame-hint" aria-hidden="true"><Maximize2 size={14} /></span>
              </button>
            ))}
          </div>
        </motion.section>
      )}

      {open !== null && viewable.length > 0 && (
        <Viewer urls={viewable} index={open} title={title} labels={labels} onClose={() => setOpen(null)} onMove={setOpen} />
      )}
    </article>
  );
}
