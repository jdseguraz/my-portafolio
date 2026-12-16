'use client';

/**
 * Featured projects on a 3D ring (the Warp Carousel ported from the Luna Technologies site).
 * The ring is a decorative canvas; the visually hidden list under it carries the same
 * projects as real links for keyboard and screen-reader users.
 *
 * Cover images go through the Next.js image optimizer, so they are same-origin and the
 * WebGL texture upload never meets a tainted canvas.
 */
import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import { useTheme } from 'next-themes';
import { Link, useRouter } from '@/i18n/navigation';
import type { WarpCarousel } from '@/lib/warp-carousel/warp-carousel';

export interface FeaturedItem {
  slug: string;
  title: string;
  subtitle: string;
  /** Optimized, same-origin cover URL (or null). */
  coverSrc: string | null;
  tags: string[];
}

interface FeaturedCarouselProps {
  items: FeaturedItem[];
  labels: { region: string; prev: string; next: string; view: string };
}

const ACCENT = '#a78bfa';
const ACCENT_2 = '#22d3ee';
const pad = (n: number) => String(n).padStart(2, '0');

/** Stage and card colours per theme; the stage matches the page background so it has no edge. */
const PALETTES = {
  dark: {
    stage: '#0a0a0a', card: '#12151c', frame: '#0a0c10',
    shade: ['rgba(10, 12, 16, .6)', 'rgba(10, 12, 16, .45)', 'rgba(10, 12, 16, .9)'],
    title: '#f4f4f5', text: 'rgba(244, 244, 245, .66)', line: 'rgba(255, 255, 255, .16)',
    pill: 'rgba(244, 244, 245, .28)', pillText: 'rgba(244, 244, 245, .82)', accent: ACCENT,
  },
  light: {
    stage: '#ffffff', card: '#f4f4f5', frame: '#e4e4e7',
    shade: ['rgba(250, 250, 250, .82)', 'rgba(250, 250, 250, .7)', 'rgba(250, 250, 250, .92)'],
    title: '#18181b', text: 'rgba(24, 24, 27, .62)', line: 'rgba(24, 24, 27, .12)',
    pill: 'rgba(24, 24, 27, .22)', pillText: 'rgba(24, 24, 27, .78)', accent: '#7c3aed',
  },
} as const;

function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function drawCover(ctx: CanvasRenderingContext2D, img: HTMLImageElement, x: number, y: number, w: number, h: number) {
  const s = Math.max(w / img.naturalWidth, h / img.naturalHeight);
  const sw = w / s;
  const sh = h / s;
  ctx.drawImage(img, (img.naturalWidth - sw) / 2, (img.naturalHeight - sh) / 2, sw, sh, x, y, w, h);
}

export default function FeaturedCarousel({ items, labels }: FeaturedCarouselProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const carouselRef = useRef<WarpCarousel | null>(null);
  const [active, setActive] = useState(0);
  const reduced = useReducedMotion() ?? false;
  const router = useRouter();
  const { resolvedTheme } = useTheme();
  const mode = resolvedTheme === 'light' ? 'light' : resolvedTheme === 'dark' ? 'dark' : null;

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || items.length === 0 || !mode) return;
    const pal = PALETTES[mode];
    let disposed = false;

    (async () => {
      const [{ create }, images] = await Promise.all([
        import('@/lib/warp-carousel/warp-carousel'),
        Promise.all(items.map((p) => (p.coverSrc ? loadImage(p.coverSrc) : Promise.resolve(null)))),
      ]);
      if (disposed) return;

      const font = getComputedStyle(document.body).fontFamily || 'sans-serif';

      /** One card, 256 × 320 card units: title, screenshot in a frame, stack, call to action. */
      const paint = (cv: HTMLCanvasElement, i: number, k: number) => {
        const p = items[i];
        const img = images[i];
        const ctx = cv.getContext('2d');
        if (!ctx) return;
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.fillStyle = pal.card;
        ctx.fillRect(0, 0, cv.width, cv.height);
        if (img) {
          // A soft field of the screenshot's own colours behind everything.
          const tiny = document.createElement('canvas');
          tiny.width = 12;
          tiny.height = 15;
          drawCover(tiny.getContext('2d')!, img, 0, 0, 12, 15);
          ctx.imageSmoothingEnabled = true;
          ctx.imageSmoothingQuality = 'high';
          ctx.drawImage(tiny, 0, 0, cv.width, cv.height);
        }
        const shade = ctx.createLinearGradient(0, 0, 0, cv.height);
        shade.addColorStop(0, pal.shade[0]);
        shade.addColorStop(0.5, pal.shade[1]);
        shade.addColorStop(1, pal.shade[2]);
        ctx.fillStyle = shade;
        ctx.fillRect(0, 0, cv.width, cv.height);

        ctx.setTransform(k, 0, 0, k, 0, 0);
        ctx.textBaseline = 'alphabetic';
        // Index chip, top left, in the violet → cyan of the portfolio.
        const chip = ctx.createLinearGradient(16, 0, 52, 0);
        chip.addColorStop(0, ACCENT);
        chip.addColorStop(1, ACCENT_2);
        ctx.fillStyle = chip;
        ctx.font = `600 9px ${font}`;
        ctx.fillText(`${pad(i + 1)} / ${pad(items.length)}`, 16, 26);

        ctx.fillStyle = pal.title;
        let size = 26;
        ctx.font = `700 ${size}px ${font}`;
        while (size > 15 && ctx.measureText(p.title).width > 224) ctx.font = `700 ${--size}px ${font}`;
        ctx.fillText(p.title, 16, 54, 224);
        ctx.fillStyle = pal.text;
        ctx.font = `400 9.5px ${font}`;
        ctx.fillText(p.subtitle, 16, 70, 224);

        const x = 12, y = 82, w = 232, h = 145;
        ctx.save();
        ctx.shadowColor = 'rgba(0, 0, 0, .6)';
        ctx.shadowBlur = 16 * k;
        ctx.shadowOffsetY = 6 * k;
        ctx.beginPath();
        ctx.rect(x, y, w, h);
        ctx.fillStyle = pal.frame;
        ctx.fill();
        ctx.restore();
        if (img) {
          ctx.save();
          ctx.beginPath();
          ctx.rect(x, y, w, h);
          ctx.clip();
          drawCover(ctx, img, x, y, w, h);
          ctx.restore();
        }
        ctx.beginPath();
        ctx.rect(x + 0.5, y + 0.5, w - 1, h - 1);
        ctx.strokeStyle = pal.line;
        ctx.lineWidth = 1;
        ctx.stroke();

        // Stack as small outlined pills.
        ctx.font = `500 8.5px ${font}`;
        let px = 16;
        for (const tag of p.tags.slice(0, 4)) {
          const tw = ctx.measureText(tag).width + 14;
          if (px + tw > 240) break;
          ctx.beginPath();
          ctx.rect(px + 0.5, 240.5, tw, 17);
          ctx.strokeStyle = pal.pill;
          ctx.stroke();
          ctx.fillStyle = pal.pillText;
          ctx.fillText(tag, px + 7, 251.5);
          px += tw + 6;
        }

        ctx.fillStyle = pal.accent;
        ctx.font = `600 10.5px ${font}`;
        ctx.fillText(`${labels.view} ↗`, 16, 298, 200);
      };

      const carousel = create(stage, {
        count: items.length,
        paint,
        background: pal.stage,
        // No lens smear and no glow: the project itself is the focus, shown large.
        warp: 0,
        trail: 0,
        glow: false,
        span: 540,
        autoplay: true,
        interval: 4.5,
        reducedMotion: reduced,
        onChange: (i) => setActive(i),
        onActivate: (i) => router.push(`/projects/${items[i].slug}`),
      });
      carouselRef.current = carousel;
    })();

    // The ring keeps turning under the pointer; it only holds while keyboard focus is on it.
    const hold = () => setTimeout(() => carouselRef.current?.setPaused(stage.contains(document.activeElement)));
    const events = ['focusin', 'focusout'] as const;
    events.forEach((ev) => stage.addEventListener(ev, hold));

    return () => {
      disposed = true;
      events.forEach((ev) => stage.removeEventListener(ev, hold));
      carouselRef.current?.destroy();
      carouselRef.current = null;
    };
  }, [items, labels.view, reduced, router, mode]);

  if (items.length === 0) return null;
  const current = items[active];

  return (
    <div className="jd-featured">
      <div
        ref={stageRef}
        className="jd-warp"
        role="region"
        aria-roledescription="carousel"
        aria-label={labels.region}
        tabIndex={0}
      >
        <button type="button" className="jd-warp-arrow prev" aria-label={labels.prev} onClick={() => carouselRef.current?.prev()}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
        </button>
        <button type="button" className="jd-warp-arrow next" aria-label={labels.next} onClick={() => carouselRef.current?.next()}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
        </button>
      </div>
      <p className="sr-only" aria-live="polite">
        {current ? `${pad(active + 1)} / ${pad(items.length)}: ${current.title}. ${current.subtitle}` : ''}
      </p>
      <ul className="sr-only">
        {items.map((p) => (
          <li key={p.slug}>
            <Link href={`/projects/${p.slug}`}>{`${p.title} — ${labels.view}`}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
