/**
 * The project catalog: built once from the local content files, no database.
 * Order on the site is the order of src/content/projects/index.ts.
 */
import { projectEntries } from '@/content/projects';
import type { Project, ProjectEntry } from './types';

/** Published projects in file order; throws on a repeated slug so a copy-paste mistake fails the build. */
export function buildCatalog(entries: readonly ProjectEntry[]): Project[] {
  const seen = new Set<string>();
  for (const e of entries) {
    if (seen.has(e.slug)) throw new Error(`Duplicate slug "${e.slug}" in src/content/projects`);
    seen.add(e.slug);
  }
  return entries
    .filter((e) => !e.draft)
    .map((e, i) => ({ ...e, id: e.slug, display_order: i }));
}

const catalog = buildCatalog(projectEntries);

export function getAllProjects(): Project[] {
  return catalog;
}

export function getProjectBySlug(slug: string): Project | null {
  return catalog.find((p) => p.slug === slug) ?? null;
}
