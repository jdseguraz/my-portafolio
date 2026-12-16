/**
 * Tests for src/lib/tech/stack.ts — the technology strip is built from project tags.
 */
import { describe, it, expect } from 'vitest';
import { normalizeTech, collectTechStack } from '../../src/lib/tech/stack';

describe('normalizeTech', () => {
  it('maps versioned and spelled-out variants to one canonical name', () => {
    expect(normalizeTech('Next.js 16')).toBe('Next.js');
    expect(normalizeTech('Next.js 15')).toBe('Next.js');
    expect(normalizeTech('React 19')).toBe('React');
    expect(normalizeTech('TailwindCSS')).toBe('Tailwind CSS');
    expect(normalizeTech('Tailwind v4')).toBe('Tailwind CSS');
    expect(normalizeTech('laravel')).toBe('Laravel');
    expect(normalizeTech('three.js')).toBe('Three.js');
  });

  it('returns null for tags that are not technologies', () => {
    expect(normalizeTech('Freelance')).toBeNull();
    expect(normalizeTech('B2B')).toBeNull();
    expect(normalizeTech('Landing')).toBeNull();
  });
});

describe('collectTechStack', () => {
  it('returns each technology once, most used first, then by name', () => {
    const stack = collectTechStack([
      { tags: ['React 19', 'Next.js 16', 'Freelance'] },
      { tags: ['React', 'Vite'] },
      { tags: ['Next.js 15', 'React'] },
      { tags: ['Three.js'] },
    ]);
    expect(stack.map((t) => t.name)).toEqual(['React', 'Next.js', 'Three.js', 'Vite']);
    expect(stack[0]).toMatchObject({ name: 'React', count: 3 });
  });

  it('counts a technology once per project even when tagged twice', () => {
    const stack = collectTechStack([{ tags: ['React', 'React 19'] }]);
    expect(stack).toEqual([expect.objectContaining({ name: 'React', count: 1 })]);
  });

  it('gives every technology a brand colour', () => {
    const stack = collectTechStack([{ tags: ['Vue.js', 'Supabase'] }]);
    for (const tech of stack) expect(tech.color).toMatch(/^#[0-9a-f]{6}$/i);
  });

  it('returns an empty list when no project has a technology tag', () => {
    expect(collectTechStack([{ tags: ['SEO'] }, { tags: [] }])).toEqual([]);
  });
});
