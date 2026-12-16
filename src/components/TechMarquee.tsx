/**
 * Technology strip — every technology used across the projects, built from their tags
 * (see lib/tech/stack). Two rows drift in opposite directions and never stop.
 *
 * Server Component: the motion is pure CSS (static for reduced motion).
 */
import TechMark from '@/components/TechMark';
import type { TechItem } from '@/lib/tech/stack';

interface TechMarqueeProps {
  items: TechItem[];
  label: string;
}

function Row({ items, reverse }: { items: TechItem[]; reverse?: boolean }) {
  // The list is doubled so the -50% translate loops seamlessly; the copy is hidden from AT.
  return (
    <div className={`jd-tech-row${reverse ? ' reverse' : ''}`}>
      <ul className="jd-tech-track">
        {[...items, ...items].map((item, i) => (
          <li key={`${item.name}-${i}`} aria-hidden={i >= items.length ? true : undefined} title={item.name}>
            <TechMark name={item.name} color={item.color} />
            <span>{item.name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function TechMarquee({ items, label }: TechMarqueeProps) {
  if (items.length === 0) return null;
  const half = Math.ceil(items.length / 2);
  const rows = items.length > 10 ? [items.slice(0, half), items.slice(half)] : [items];

  return (
    <section className="jd-tech" aria-label={label}>
      {rows.map((row, i) => (
        <Row key={i} items={row} reverse={i === 1} />
      ))}
    </section>
  );
}
