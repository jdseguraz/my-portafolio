/**
 * Logo — Server Component
 * FR-122, ADR-47
 *
 * Renders the name as a home link, in the hero's condensed poster face.
 * ariaLabel is passed from the parent (PublicHeader) which fetches the translation.
 */
import { Link } from '@/i18n/navigation';

interface LogoProps {
  ariaLabel: string;
}

export default function Logo({ ariaLabel }: LogoProps) {
  return (
    <Link
      href="/"
      aria-label={ariaLabel}
      className="jd-logo"
    >
      David Segura
    </Link>
  );
}
