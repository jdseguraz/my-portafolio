/**
 * Guards the hero rules that must hold at every viewport: the theme-matched portrait and
 * the backing plates of the small texts. jsdom cannot evaluate media queries, so this reads
 * globals.css and checks the rules sit at the top level, not inside a desktop-only block.
 */
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const css = readFileSync(join(process.cwd(), 'src/app/globals.css'), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');

/** Declarations of the top-level rule with exactly this selector, or undefined if it only exists nested. */
function topLevel(selector: string): string | undefined {
  let depth = 0;
  for (let i = 0; i < css.length; i++) {
    if (css[i] === '{') depth++;
    else if (css[i] === '}') depth--;
    else if (depth === 0 && css.startsWith(selector, i)) {
      const rest = css.slice(i + selector.length);
      const open = rest.indexOf('{');
      if (rest.slice(0, open).trim() !== '') continue;
      return rest.slice(open + 1, rest.indexOf('}'));
    }
  }
  return undefined;
}

describe('hero styles', () => {
  it('shows the dark-shirt portrait in dark mode and the light one in light mode, on every screen size', () => {
    expect(topLevel('.jd-hero-portrait.has-light .jd-portrait-dark')).toContain('display: none');
    expect(topLevel('.dark .jd-hero-portrait.has-light .jd-portrait-dark')).toContain('display: block');
    expect(topLevel('.dark .jd-hero-portrait.has-light .jd-portrait-light')).toContain('display: none');
  });

  it('keeps the backing plate behind the small hero texts on every screen size', () => {
    expect(topLevel('.jd-hero-kicker, .jd-hero-greeting, .jd-hero-available, .jd-hero-motto')).toContain('background');
  });
});
