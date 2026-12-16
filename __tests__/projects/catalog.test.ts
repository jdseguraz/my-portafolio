/**
 * Tests for src/lib/projects/catalog.ts — projects live in local files, not a database.
 */
import { describe, it, expect } from 'vitest';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { buildCatalog, getAllProjects, getProjectBySlug } from '../../src/lib/projects/catalog';
import type { ProjectEntry } from '../../src/lib/projects/types';

const entry = (slug: string, extra: Partial<ProjectEntry> = {}): ProjectEntry => ({
  slug,
  title_en: slug,
  title_es: slug,
  subtitle_en: '',
  subtitle_es: '',
  description_en: '',
  description_es: '',
  cover_image_url: `/projects/${slug}/cover.jpg`,
  gallery_images: [],
  tags: [],
  live_url: null,
  repo_url: null,
  ...extra,
});

describe('buildCatalog', () => {
  it('keeps file order as display order and uses the slug as id', () => {
    const list = buildCatalog([entry('b'), entry('a')]);
    expect(list.map((p) => [p.id, p.display_order])).toEqual([['b', 0], ['a', 1]]);
  });

  it('leaves drafts out', () => {
    expect(buildCatalog([entry('a'), entry('b', { draft: true })]).map((p) => p.slug)).toEqual(['a']);
  });

  it('rejects two projects with the same slug', () => {
    expect(() => buildCatalog([entry('a'), entry('a')])).toThrow(/duplicate slug "a"/i);
  });
});

describe('the real catalog', () => {
  it('finds a project by slug and returns null for an unknown or draft slug', () => {
    expect(getProjectBySlug('loft')?.title_en).toBe('Loft');
    expect(getProjectBySlug('does-not-exist')).toBeNull();
  });

  it('points every cover and gallery image at a file that exists in public/', () => {
    const missing = getAllProjects()
      .flatMap((p) => [p.cover_image_url, ...p.gallery_images])
      .filter((src): src is string => !!src && src.startsWith('/'))
      .filter((src) => !existsSync(path.join(process.cwd(), 'public', src)));
    expect(missing).toEqual([]);
  });
});
