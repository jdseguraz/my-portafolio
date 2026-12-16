'use client';

/**
 * All projects as an edge-to-edge gallery: uniform tiles on tablets and up (as many
 * columns as fit), a two-column Pinterest collage on phones. A tile opens the project
 * in a modal — screenshots on the left; title, description, stack and links on the right.
 */
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import Image from 'next/image';
import { ExternalLink, X } from 'lucide-react';
import GitHubIcon from '@/components/icons/GitHubIcon';
import TechMark from '@/components/TechMark';
import { splitTags } from '@/lib/tech/stack';

export interface GalleryProject {
  slug: string;
  title: string;
  subtitle: string;
  coverUrl: string | null;
  images: string[];
  tags: string[];
  liveUrl: string | null;
  repoUrl: string | null;
  /** Description already rendered from markdown on the server. */
  description: ReactNode;
}

export interface GalleryLabels {
  open: string;
  close: string;
  stack: string;
  tags: string;
  visit: string;
  source: string;
}

/** Tile shapes for the phone collage; neighbours get different ones. */
const COLLAGE_RATIOS = ['3/4', '1/1', '4/5', '2/3', '5/4', '3/4', '1/1', '3/5'];


function ProjectModal({ project, labels, onClose }: { project: GalleryProject; labels: GalleryLabels; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const shots = [...(project.coverUrl ? [project.coverUrl] : []), ...project.images];
  const [shot, setShot] = useState(0);
  const { stack, other } = splitTags(project.tags);

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = overflow;
      opener?.focus?.();
    };
  }, [onClose]);

  return (
    <div className="jd-modal-backdrop" onClick={onClose}>
      <div
        className="jd-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby={`modal-${project.slug}`}
        onClick={(e) => e.stopPropagation()}
      >
        <button ref={closeRef} type="button" className="jd-modal-close" onClick={onClose} aria-label={labels.close}>
          <X size={18} />
        </button>

        <div className="jd-modal-media">
          {shots.length > 0 && (
            <div className="jd-modal-shot">
              <Image src={shots[shot]} alt={`${project.title} — ${shot + 1}`} fill sizes="(max-width: 900px) 100vw, 62vw" style={{ objectFit: 'contain' }} />
            </div>
          )}
          {shots.length > 1 && (
            <div className="jd-modal-thumbs">
              {shots.map((src, i) => (
                <button key={src} type="button" aria-label={`${project.title} — ${i + 1}`} aria-pressed={i === shot}
                  className={i === shot ? 'on' : undefined} onClick={() => setShot(i)}>
                  <Image src={src} alt="" width={160} height={100} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="jd-modal-info">
          <h2 id={`modal-${project.slug}`}>{project.title}</h2>
          {project.subtitle && <p className="jd-modal-subtitle">{project.subtitle}</p>}

          {stack.length > 0 && (
            <div className="jd-modal-group">
              <h3>{labels.stack}</h3>
              <ul className="jd-modal-stack">
                {stack.map((t) => (
                  <li key={t.name} title={t.name}>
                    <TechMark name={t.name} color={t.color} size={22} />
                    <span>{t.name}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="jd-modal-desc prose prose-sm dark:prose-invert max-w-none">{project.description}</div>

          {other.length > 0 && (
            <div className="jd-modal-group">
              <h3>{labels.tags}</h3>
              <ul className="jd-chips">{other.map((t) => <li key={t}>{t}</li>)}</ul>
            </div>
          )}

          {(project.liveUrl || project.repoUrl) && (
            <div className="jd-modal-links">
              {project.liveUrl && (
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="jd-modal-btn primary">
                  {labels.visit}<ExternalLink size={14} aria-hidden="true" />
                </a>
              )}
              {project.repoUrl && (
                <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="jd-modal-btn">
                  <GitHubIcon size={16} ariaLabel="" />{labels.source}
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/** Tilt toward the pointer and move the shine with it; cleared when the pointer leaves. */
function tilt(e: React.PointerEvent<HTMLLIElement>) {
  if (e.pointerType !== 'mouse') return;
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width;
  const y = (e.clientY - r.top) / r.height;
  el.style.setProperty('--ry', `${(x - 0.5) * 10}deg`);
  el.style.setProperty('--rx', `${(0.5 - y) * 8}deg`);
  el.style.setProperty('--mx', `${x * 100}%`);
  el.style.setProperty('--my', `${y * 100}%`);
}
function untilt(e: React.PointerEvent<HTMLLIElement>) {
  const el = e.currentTarget;
  ['--rx', '--ry', '--mx', '--my'].forEach((v) => el.style.removeProperty(v));
}

export default function ProjectGallery({ projects, labels }: { projects: GalleryProject[]; labels: GalleryLabels }) {
  const [open, setOpen] = useState<GalleryProject | null>(null);
  const close = useCallback(() => setOpen(null), []);
  const listRef = useRef<HTMLUListElement>(null);

  // Entrance: tiles are placed one after another, top to bottom, as they scroll into view.
  // Each batch that enters together is sorted in reading order and staggered.
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const tiles = Array.from(list.children) as HTMLElement[];
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      tiles.forEach((t) => t.classList.add('in'));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      const batch = entries
        .filter((en) => en.isIntersecting)
        .map((en) => en.target as HTMLElement)
        .sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top || a.getBoundingClientRect().left - b.getBoundingClientRect().left);
      batch.forEach((t, k) => {
        io.unobserve(t);
        t.style.setProperty('--d', `${Math.min(k, 12) * 70}ms`);
        t.classList.add('in');
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    tiles.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, [projects]);

  return (
    <>
      <ul ref={listRef} className="jd-gallery">
        {projects.map((p, i) => (
          <li
            key={p.slug}
            className="jd-tile"
            style={{ '--m-ratio': COLLAGE_RATIOS[i % COLLAGE_RATIOS.length] } as React.CSSProperties}
            onPointerMove={tilt}
            onPointerLeave={untilt}
          >
            <button type="button" onClick={() => setOpen(p)} aria-label={`${labels.open}: ${p.title}`} aria-haspopup="dialog">
              <span className="jd-tile-media">
                {p.coverUrl && (
                  <Image src={p.coverUrl} alt="" fill sizes="(max-width: 639px) 50vw, (max-width: 1279px) 33vw, 25vw" style={{ objectFit: 'cover' }} />
                )}
              </span>
              <span className="jd-tile-caption">
                <span className="jd-tile-title">{p.title}</span>
                {p.subtitle && <span className="jd-tile-sub">{p.subtitle}</span>}
              </span>
            </button>
          </li>
        ))}
      </ul>
      {open && <ProjectModal project={open} labels={labels} onClose={close} />}
    </>
  );
}
