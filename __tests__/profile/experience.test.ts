/**
 * Tests for src/lib/experience.ts — years of experience counted from the
 * career start date, so the hero figure grows on its own.
 */
import { describe, it, expect } from 'vitest';
import { yearsSince } from '../../src/lib/experience';

describe('yearsSince', () => {
  it('counts whole years from the start date', () => {
    expect(yearsSince('2022-12-01', new Date('2026-12-15T12:00:00'))).toBe(4);
  });

  it('does not count a year until its anniversary', () => {
    expect(yearsSince('2022-12-01', new Date('2026-11-30T12:00:00'))).toBe(3);
    expect(yearsSince('2022-12-01', new Date('2026-12-01T12:00:00'))).toBe(4);
  });

  it('keeps growing as time passes', () => {
    expect(yearsSince('2022-12-01', new Date('2029-01-10T12:00:00'))).toBe(6);
  });

  it('never goes below zero', () => {
    expect(yearsSince('2030-01-01', new Date('2026-12-15T12:00:00'))).toBe(0);
  });
});
