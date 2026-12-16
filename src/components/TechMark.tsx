/**
 * Brand mark for a technology: its Simple Icons shape when one is on file, otherwise a
 * monogram tile in the brand colour. Server- and client-safe.
 */
import { TECH_ICONS } from '@/lib/tech/icons';

interface TechMarkProps {
  name: string;
  color: string;
  size?: number;
  /** Letters for the monogram tile; defaults to the first two of the name. */
  letters?: string;
}

export default function TechMark({ name, color, size = 20, letters: given }: TechMarkProps) {
  const svg = TECH_ICONS[name];
  const box = { width: size, height: size } as const;
  if (svg) return <span className="jd-tech-icon" style={box} aria-hidden="true" dangerouslySetInnerHTML={{ __html: svg }} />;
  const letters = given ?? name.replace(/[^A-Za-z0-9]/g, '').slice(0, 2);
  return (
    <span className="jd-tech-mono" style={{ ...box, '--tech': color, fontSize: size * 0.46 } as React.CSSProperties} aria-hidden="true">
      {letters}
    </span>
  );
}
