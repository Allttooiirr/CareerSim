import { describe, expect, it } from 'vitest';
import { careers, directions, bySlug } from './data';

describe('CareerSim catalogue', () => {
  it('contains 24 careers across six directions', () => {
    expect(careers).toHaveLength(24);
    expect(directions).toHaveLength(6);
    for (const direction of directions) {
      expect(careers.filter(c => c.domainSlug === direction.slug)).toHaveLength(4);
    }
  });
  it('every career has a unique slug and a usable simulation scenario', () => {
    expect(new Set(careers.map(c => c.slug)).size).toBe(24);
    for (const career of careers) {
      expect(career.scenario.length).toBeGreaterThan(30);
      expect(career.options).toHaveLength(3);
      expect(bySlug(career.slug)).toBe(career);
    }
  });
});
