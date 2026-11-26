import { describe, expect, it } from 'vitest';
import { createOpaquePassportSlug } from './passport-sharing';

describe('createOpaquePassportSlug', () => {
  it('creates a 256-bit lowercase hex identifier without a username', () => {
    const slug = createOpaquePassportSlug();

    expect(slug).toMatch(/^[0-9a-f]{64}$/);
    expect(slug).not.toContain('Darcy');
    expect(slug).not.toContain('Jake_Trucker');
  });

  it('does not reuse the previous identifier when rotating a link', () => {
    expect(createOpaquePassportSlug()).not.toBe(createOpaquePassportSlug());
  });
});
