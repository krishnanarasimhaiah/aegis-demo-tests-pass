import { describe, expect, it } from 'vitest';

describe('pass suite', () => {
  it('adds numbers correctly', () => {
    expect(2 + 2).toBe(4);
  });

  it('string contains token', () => {
    expect('aegis-demo').toContain('demo');
  });
});
