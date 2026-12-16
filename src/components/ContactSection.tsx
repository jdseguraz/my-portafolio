'use client';

/**
 * Compact "anything in mind?" block: three quote cards, each with a small code-themed
 * animation, whose button opens WhatsApp with the request already written
 * ("Hi David, I'd like a quote for a website.").
 * Card palette from the Stellar Monitor internship medals: black #0a0c10, violet #a78bfa,
 * cyan #22d3ee. The section itself follows the page theme.
 */
import { useEffect, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import WhatsAppIcon from '@/components/icons/WhatsAppIcon';
import { whatsappUrl } from '@/lib/contact/quote';

type PlanKey = 'site' | 'app' | 'auto';
const PLANS: PlanKey[] = ['site', 'app', 'auto'];

const prefersReduced = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** True while the element is in the viewport, so animations stop off screen. */
function useInView<T extends Element>(ref: React.RefObject<T | null>) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, [ref]);
  return inView;
}

/** Falling glyph columns, Matrix style, in violet with a cyan lead character. */
function MatrixRain() {
  const ref = useRef<HTMLCanvasElement>(null);
  const inView = useInView(ref);

  useEffect(() => {
    const cv = ref.current;
    const ctx = cv?.getContext('2d');
    if (!cv || !ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const W = cv.clientWidth;
    const H = cv.clientHeight;
    cv.width = W * dpr;
    cv.height = H * dpr;
    ctx.scale(dpr, dpr);
    const size = 13;
    const glyphs = '01<>{}[]/=;:$#アカサタナハマヤラワ';
    const cols = Math.ceil(W / size);
    const drops = Array.from({ length: cols }, () => (Math.random() * -H) / size);
    const pick = () => glyphs[Math.floor(Math.random() * glyphs.length)];
    ctx.font = `600 ${size}px ui-monospace, monospace`;

    const frame = () => {
      ctx.fillStyle = 'rgba(10, 12, 16, .1)';
      ctx.fillRect(0, 0, W, H);
      for (let i = 0; i < cols; i++) {
        const y = drops[i] * size;
        ctx.fillStyle = '#cffafe';
        ctx.fillText(pick(), i * size, y);
        ctx.fillStyle = '#a78bfa';
        ctx.fillText(pick(), i * size, y - size);
        drops[i] = y > H && Math.random() > 0.96 ? 0 : drops[i] + 1;
      }
    };

    if (prefersReduced()) {
      for (let k = 0; k < 40; k++) frame();
      return;
    }
    if (!inView) return;
    const id = window.setInterval(frame, 60);
    return () => window.clearInterval(id);
  }, [inView]);

  return <canvas ref={ref} className="plan-art plan-matrix" aria-hidden="true" />;
}

const TERMINAL = [
  { text: '$ npx create-platform', cls: 'cmd' },
  { text: '✓ auth · roles · RLS', cls: 'ok' },
  { text: '✓ dashboard ready', cls: 'ok' },
  { text: '→ deployed to vercel', cls: 'info' },
];
const TERMINAL_CHARS = TERMINAL.reduce((n, l) => n + l.text.length, 0);

/** A tiny terminal that types a build out, line by line, and starts over. */
function TerminalTyping() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  const [chars, setChars] = useState(0);

  useEffect(() => {
    if (prefersReduced()) {
      // Reduced motion: show the finished screen, no typing.
      const id = window.setTimeout(() => setChars(TERMINAL_CHARS));
      return () => window.clearTimeout(id);
    }
    if (!inView) return;
    // Type, hold the finished screen for a moment (the extra 30 ticks), then start over.
    const id = window.setInterval(() => setChars((c) => (c >= TERMINAL_CHARS + 30 ? 0 : c + 1)), 55);
    return () => window.clearInterval(id);
  }, [inView]);

  // How much of each line is typed, and where the caret sits.
  const starts = TERMINAL.map((_, i) => TERMINAL.slice(0, i).reduce((n, l) => n + l.text.length, 0));
  const rest = chars - TERMINAL_CHARS;
  return (
    <div ref={ref} className="plan-art plan-term" aria-hidden="true">
      <div className="plan-term-bar"><i /><i /><i /><span>~/platform</span></div>
      {TERMINAL.map((line, i) => {
        const left = chars - starts[i];
        const shown = Math.max(0, Math.min(line.text.length, left));
        // The caret stays at the end of the last line once everything is typed.
        const typing = (left >= 0 && left < line.text.length) || (i === TERMINAL.length - 1 && rest >= 0);
        if (shown === 0 && !typing) return null;
        return (
          <p key={line.text} className={line.cls}>
            {line.text.slice(0, shown)}
            {typing && <b className="plan-caret" />}
          </p>
        );
      })}
    </div>
  );
}

/** An automation pipeline: data packets run from a trigger through an API and a DB to a message. */
function Pipeline() {
  const nodes = [
    { x: 52, y: 244, label: 'cron' },
    { x: 128, y: 288, label: 'api' },
    { x: 204, y: 244, label: 'db' },
    { x: 276, y: 288, label: 'mail' },
  ];
  const path = 'M52 244 L128 288 L204 244 L276 288';
  return (
    <svg className="plan-art plan-pipe" viewBox="0 0 320 384" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="jd-pipe" x1="0" x2="1"><stop offset="0" stopColor="#a78bfa" /><stop offset="1" stopColor="#22d3ee" /></linearGradient>
      </defs>
      <path d={path} fill="none" stroke="url(#jd-pipe)" strokeOpacity=".3" strokeWidth="2" />
      <path className="pipe-flow" d={path} fill="none" stroke="url(#jd-pipe)" strokeWidth="2" strokeDasharray="6 10" />
      {[0, 1.2, 2.4].map((delay) => (
        <rect key={delay} className="pipe-packet" x="-4" y="-4" width="8" height="8" fill="#22d3ee">
          <animateMotion dur="3.6s" begin={`${delay}s`} repeatCount="indefinite" path={path} />
        </rect>
      ))}
      {nodes.map((n) => (
        <g key={n.label} transform={`translate(${n.x} ${n.y})`}>
          <rect x="-26" y="-14" width="52" height="28" fill="#0a0c10" stroke="#a78bfa" strokeOpacity=".75" />
          <text y="4" textAnchor="middle" fill="#e4e4e7" fontSize="11" fontFamily="ui-monospace, monospace">{n.label}</text>
        </g>
      ))}
    </svg>
  );
}

const ART: Record<PlanKey, () => React.ReactElement> = { site: MatrixRain, app: TerminalTyping, auto: Pipeline };

interface ContactSectionProps {
  whatsapp: string;
}

export default function ContactSection({ whatsapp }: ContactSectionProps) {
  const t = useTranslations('contact');

  return (
    <section className="jd-contact" id="contact" aria-labelledby="contact-title">
      <div className="jd-contact-head">
        <h2 id="contact-title">{t('title')}</h2>
        <p>{t('text')}</p>
      </div>

      <div className="plans">
        {PLANS.map((key) => {
          const Art = ART[key];
          return (
            <article key={key} className={`plan plan-${key}`}>
              <span className="plan-tag">{t(`plans.${key}.tag`)}</span>
              <h3 className="plan-name">{t(`plans.${key}.name`)}</h3>
              <p>{t(`plans.${key}.desc`)}</p>
              <a
                className="plan-cta"
                href={whatsappUrl(whatsapp, t(`plans.${key}.message`))}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon />
                {t('cta')}
              </a>
              <Art />
            </article>
          );
        })}
      </div>
    </section>
  );
}
