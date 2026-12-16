'use client';

/**
 * Certificates: a small strip (issuer logo, course, date and hours; a card opens the diploma
 * full size). Data in src/content/certificates.ts.
 */
import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { X } from 'lucide-react';
import { ISSUERS, type Certificate } from '@/content/certificates';

interface CertificatesSectionProps {
  certificates: Certificate[];
  locale: string;
  labels: {
    title: string; intro: string; hours: string; open: string; close: string;
  };
}

function Viewer({ cert, label, onClose }: { cert: Certificate; label: string; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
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
    <div className="jd-viewer" role="dialog" aria-modal="true" aria-label={cert.title} onClick={onClose}>
      <div className="jd-viewer-bar" onClick={(e) => e.stopPropagation()}>
        <p>{cert.title}<span>{ISSUERS[cert.issuer].name}</span></p>
        <button ref={closeRef} type="button" onClick={onClose} aria-label={label}><X size={18} /></button>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element -- the full-size diploma, already a web-sized JPG */}
      <img className="jd-viewer-img" src={cert.image} alt={cert.title} onClick={(e) => e.stopPropagation()} />
    </div>
  );
}

export default function CertificatesSection({ certificates, locale, labels }: CertificatesSectionProps) {
  const [open, setOpen] = useState<Certificate | null>(null);
  const close = useCallback(() => setOpen(null), []);
  if (certificates.length === 0) return null;
  const date = new Intl.DateTimeFormat(locale, { month: 'short', year: 'numeric' });

  return (
    <section className="jd-certs" id="certificates" aria-labelledby="certs-title">
      <h2 id="certs-title" className="jd-title">{labels.title}</h2>

      {/* Context: these are a sample; most of the knowledge is self-taught and from real work. */}
      <p className="jd-certs-intro">
        {labels.intro}
      </p>
      <ul className="jd-certs-list">
        {certificates.map((c) => (
          <li key={c.slug}>
            <button type="button" className="jd-cert" onClick={() => setOpen(c)} aria-label={`${labels.open}: ${c.title}`}>
              <span className="jd-cert-thumb">
                <Image src={c.image} alt="" fill sizes="(max-width: 640px) 80vw, 280px" style={{ objectFit: 'cover', objectPosition: 'top' }} />
              </span>
              <span className="jd-cert-body">
                <span className="jd-cert-issuer">
                  <Image src={ISSUERS[c.issuer].logo} alt={ISSUERS[c.issuer].name} width={60} height={18} style={{ width: 'auto', height: 16 }} />
                </span>
                <span className="jd-cert-title">{c.title}</span>
                <span className="jd-cert-meta">
                  {date.format(new Date(`${c.date}T12:00:00`))} · {c.hours} {labels.hours}
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>
      {open && <Viewer cert={open} label={labels.close} onClose={close} />}
    </section>
  );
}
