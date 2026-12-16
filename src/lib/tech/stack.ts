/**
 * Technology strip data: turns free-form project tags into one list of
 * technologies, counted across projects. Pure — importable from any tree.
 *
 * A tag counts as a technology only when it matches an entry below, so
 * descriptive tags ("Freelance", "B2B", "Landing") never reach the strip.
 */

interface TechDef {
  name: string;
  /** Brand colour, used for the icon or the monogram tile. */
  color: string;
  /** Lower-cased tag forms that mean this technology (version suffixes are stripped first). */
  aliases: string[];
}

const TECH: TechDef[] = [
  { name: 'React', color: '#61dafb', aliases: ['react', 'reactjs', 'react.js'] },
  { name: 'Next.js', color: '#ffffff', aliases: ['next.js', 'nextjs', 'next'] },
  { name: 'TypeScript', color: '#3178c6', aliases: ['typescript', 'ts'] },
  { name: 'JavaScript', color: '#f7df1e', aliases: ['javascript', 'js'] },
  { name: 'Tailwind CSS', color: '#06b6d4', aliases: ['tailwind', 'tailwindcss', 'tailwind css'] },
  { name: 'Vite', color: '#9135ff', aliases: ['vite'] },
  { name: 'Three.js', color: '#ffffff', aliases: ['three.js', 'threejs', 'three'] },
  { name: 'GSAP', color: '#0ae448', aliases: ['gsap'] },
  { name: 'Framer Motion', color: '#0055ff', aliases: ['framer motion', 'motion'] },
  { name: 'Vue.js', color: '#4fc08d', aliases: ['vue', 'vue.js', 'vuejs', 'vue 3'] },
  { name: 'Nuxt', color: '#00dc82', aliases: ['nuxt', 'nuxt.js', 'nuxtjs'] },
  { name: 'Inertia', color: '#9553e9', aliases: ['inertia', 'inertia.js'] },
  { name: 'Laravel', color: '#ff2d20', aliases: ['laravel'] },
  { name: 'PHP', color: '#777bb4', aliases: ['php'] },
  { name: 'Node.js', color: '#5fa04e', aliases: ['node', 'node.js', 'nodejs'] },
  { name: 'GraphQL', color: '#e10098', aliases: ['graphql'] },
  { name: 'Apollo', color: '#8b5cf6', aliases: ['apollo', 'apollo client'] },
  { name: 'Redux', color: '#764abc', aliases: ['redux', 'redux toolkit'] },
  { name: 'Supabase', color: '#3fcf8e', aliases: ['supabase'] },
  { name: 'PostgreSQL', color: '#4169e1', aliases: ['postgres', 'postgresql', 'postgres rls'] },
  { name: 'MySQL', color: '#4479a1', aliases: ['mysql'] },
  { name: 'SQL', color: '#94a3b8', aliases: ['sql'] },
  { name: 'Drizzle', color: '#c5f74f', aliases: ['drizzle', 'drizzle orm'] },
  { name: 'Flutter', color: '#02569b', aliases: ['flutter', 'flutter web'] },
  { name: 'Dart', color: '#0175c2', aliases: ['dart'] },
  { name: 'TensorFlow.js', color: '#ff6f00', aliases: ['tensorflow', 'tensorflow.js', 'tfjs'] },
  { name: 'Highcharts', color: '#8087e8', aliases: ['highcharts'] },
  { name: 'AG Grid', color: '#f4a62a', aliases: ['ag grid'] },
  { name: 'dnd-kit', color: '#94a3b8', aliases: ['dnd-kit', '@dnd-kit'] },
  { name: 'Mapbox', color: '#4264fb', aliases: ['mapbox', 'mapbox gl', 'mapbox-gl'] },
  { name: 'MapLibre', color: '#396cb2', aliases: ['maplibre', 'maplibre gl', 'maplibre-gl'] },
  { name: 'Anthropic', color: '#d97757', aliases: ['anthropic', 'claude', 'anthropic sdk'] },
  { name: 'ElevenLabs', color: '#a1a1aa', aliases: ['elevenlabs'] },
  { name: 'Jest', color: '#c21325', aliases: ['jest'] },
  { name: 'HTML', color: '#e34f26', aliases: ['html', 'html5'] },
  { name: 'CSS', color: '#663399', aliases: ['css', 'css3'] },
];

const BY_ALIAS = new Map<string, TechDef>(
  TECH.flatMap((t) => t.aliases.map((a) => [a, t] as const)),
);

/** "Next.js 16", "React 19", "Tailwind v4" → "next.js", "react", "tailwind". */
function stripVersion(tag: string): string {
  return tag
    .trim()
    .toLowerCase()
    .replace(/\s+v?\d+(\.\d+)*$/, '');
}

/** Canonical technology name for a tag, or null when the tag is not a technology. */
export function normalizeTech(tag: string): string | null {
  return BY_ALIAS.get(stripVersion(tag))?.name ?? null;
}

/** Brand colour of a canonical technology name, or null when it is not a known technology. */
export function techColor(name: string): string | null {
  return TECH.find((t) => t.name === name)?.color ?? null;
}

export interface TechItem {
  name: string;
  color: string;
  /** Number of projects that use it. */
  count: number;
}

/** Every technology used across the projects, once each, most used first, then by name. */
export function collectTechStack(projects: ReadonlyArray<{ tags: string[] }>): TechItem[] {
  const counts = new Map<string, number>();
  for (const project of projects) {
    const seen = new Set(project.tags.map(normalizeTech).filter((n): n is string => n !== null));
    for (const name of seen) counts.set(name, (counts.get(name) ?? 0) + 1);
  }
  return [...counts]
    .map(([name, count]) => ({ name, count, color: TECH.find((t) => t.name === name)!.color }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
}

/** Splits project tags into known technologies (deduplicated, with colour) and plain descriptive tags. */
export function splitTags(tags: string[]): { stack: { name: string; color: string }[]; other: string[] } {
  const stack: { name: string; color: string }[] = [];
  const other: string[] = [];
  for (const tag of tags) {
    const name = normalizeTech(tag);
    if (name && !stack.some((s) => s.name === name)) stack.push({ name, color: techColor(name)! });
    else if (!name) other.push(tag);
  }
  return { stack, other };
}
