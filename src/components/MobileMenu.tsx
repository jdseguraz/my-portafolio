'use client';

/**
 * Hamburger menu for small screens, where the header links are hidden: a button that
 * drops a panel of section links under the sticky header. Closes on a link, Escape or
 * the button again.
 */
import { useEffect, useId, useState } from 'react';
import { Menu, X } from 'lucide-react';

interface MenuLink {
  href: string;
  label: string;
}

interface MobileMenuProps {
  links: MenuLink[];
  /** Highlighted last link; omitted while the quote offers are hidden. */
  cta?: MenuLink;
  labels: { open: string; close: string; nav: string };
}

export default function MobileMenu({ links, cta, labels }: MobileMenuProps) {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <button
        type="button"
        className="jd-menu-toggle"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? labels.close : labels.open}
        onClick={() => setOpen((v) => !v)}
      >
        {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
      </button>
      {open && (
        <nav id={panelId} className="jd-menu-panel" aria-label={labels.nav}>
          {links.map((l) => (
            <a key={l.href + l.label} href={l.href} onClick={close}>{l.label}</a>
          ))}
          {cta && <a href={cta.href} className="jd-menu-cta" onClick={close}>{cta.label}</a>}
        </nav>
      )}
    </>
  );
}
