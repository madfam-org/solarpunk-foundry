/**
 * The tier decision is a table, so it is tested as one. The rows are the
 * origin's (Yantra4D landing, `tier.test.ts`, yantra4d main 32d12807,
 * 2026-12-18); the preference rows are this package's deliberate change.
 */
import { describe, expect, it } from 'vitest';

import {
  TIER_TTL_MS,
  TIER_VERSION,
  capabilityTier,
  classifyTier,
  lowerTier,
  parseStoredTier,
  parseTierOverride,
  readCheapSignals,
  resolveTier,
} from '../core.js';
import type { Tier, TierSignals } from '../core.js';

const base: TierSignals = {
  webgl2: null,
  softwareRenderer: null,
  reducedMotion: false,
  reducedData: false,
  bot: false,
  memoryGb: null,
  cores: null,
  mobile: null,
};

describe('classifyTier: the table', () => {
  const rows: Array<[string, Partial<TierSignals>, Tier]> = [
    ['everything unknown', {}, 'full'],
    ['desktop, 8 cores, 16 GB', { cores: 8, memoryGb: 16, mobile: false }, 'full'],
    ['no WebGL2', { webgl2: false, cores: 16 }, 'still'],
    ['software renderer', { softwareRenderer: true, cores: 16, memoryGb: 32 }, 'still'],
    ['prefers-reduced-motion', { reducedMotion: true }, 'still'],
    ['save-data / reduced-data', { reducedData: true, cores: 8 }, 'still'],
    ['crawler', { bot: true }, 'still'],
    ['memory known < 2 GB', { memoryGb: 1 }, 'still'],
    ['single core', { cores: 1 }, 'still'],
    ['mobile', { mobile: true, cores: 8, memoryGb: 8 }, 'lite'],
    ['cores known < 4', { cores: 2 }, 'lite'],
    ['memory known < 4 GB', { memoryGb: 2 }, 'lite'],
    ['Firefox/Safari: memory withheld, 4 cores', { memoryGb: null, cores: 4, mobile: false }, 'full'],
    ['WebGL2 probed fine on a desktop', { webgl2: true, softwareRenderer: false, cores: 8 }, 'full'],
  ];
  it.each(rows)('%s -> %s', (_label, signals, expected) => {
    expect(classifyTier({ ...base, ...signals })).toBe(expected);
  });

  it('never lets an unknown signal demote', () => {
    expect(classifyTier({ ...base })).toBe('full');
  });

  it('tolerates a missing argument', () => {
    expect(classifyTier(undefined)).toBe('full');
  });
});

describe('capabilityTier: what a measurement may store', () => {
  it('sets preferences and crawler status aside', () => {
    expect(capabilityTier({ ...base, reducedMotion: true, reducedData: true, bot: true, cores: 8 })).toBe('full');
  });
  it('keeps every hardware limit', () => {
    expect(capabilityTier({ ...base, webgl2: false })).toBe('still');
    expect(capabilityTier({ ...base, softwareRenderer: true })).toBe('still');
    expect(capabilityTier({ ...base, mobile: true })).toBe('lite');
    expect(capabilityTier({ ...base, memoryGb: 1 })).toBe('still');
  });
});

describe('lowerTier', () => {
  it('a probe can only demote', () => {
    expect(lowerTier('full', 'lite')).toBe('lite');
    expect(lowerTier('lite', 'full')).toBe('lite');
    expect(lowerTier('still', 'full')).toBe('still');
    expect(lowerTier('full', 'full')).toBe('full');
  });
});

describe('parseTierOverride', () => {
  it('accepts the three tiers, case-insensitively, anywhere in the query', () => {
    expect(parseTierOverride('?tier=still')).toBe('still');
    expect(parseTierOverride('?a=1&tier=Lite')).toBe('lite');
    expect(parseTierOverride('?tier=FULL&b=2')).toBe('full');
  });
  it('ignores anything else rather than coercing it', () => {
    expect(parseTierOverride('?tier=ultra')).toBeNull();
    expect(parseTierOverride('?tier=')).toBeNull();
    expect(parseTierOverride('?tiers=full')).toBeNull();
    expect(parseTierOverride('')).toBeNull();
    expect(parseTierOverride(undefined)).toBeNull();
  });
});

describe('parseStoredTier', () => {
  const now = 1_700_000_000_000;
  const record = (extra: Record<string, unknown>): string =>
    JSON.stringify({ version: TIER_VERSION, tier: 'lite', at: now - 1000, ...extra });

  it('returns a fresh measured record', () => {
    expect(parseStoredTier(record({ probed: true }), now)?.tier).toBe('lite');
  });
  it('expires a measured record after the TTL', () => {
    expect(parseStoredTier(record({ probed: true, at: now - TIER_TTL_MS - 1 }), now)).toBeNull();
  });
  it('never expires a visitor choice', () => {
    expect(parseStoredTier(record({ user: true, at: now - 10 * TIER_TTL_MS }), now)?.tier).toBe('lite');
  });
  it('rejects malformed, foreign-version and unknown-tier records', () => {
    expect(parseStoredTier('not json', now)).toBeNull();
    expect(parseStoredTier(record({ version: 99 }), now)).toBeNull();
    expect(parseStoredTier(record({ tier: 'ultra' }), now)).toBeNull();
    expect(parseStoredTier(record({ at: 'yesterday' }), now)).toBeNull();
    expect(parseStoredTier(null, now)).toBeNull();
  });
});

describe('readCheapSignals', () => {
  const win = (nav: Record<string, unknown>, media: Record<string, boolean> = {}): Window =>
    ({ navigator: nav, matchMedia: (q: string) => ({ matches: media[q] === true }) }) as unknown as Window;

  it('reads what the browser exposes and leaves the rest null', () => {
    const s = readCheapSignals(win({ userAgent: 'Mozilla/5.0 (X11; Linux) Firefox/130.0', hardwareConcurrency: 8 }));
    expect(s).toMatchObject({ webgl2: null, softwareRenderer: null, cores: 8, memoryGb: null, mobile: false, bot: false });
  });
  it('flags mobile from userAgentData first, UA second', () => {
    expect(readCheapSignals(win({ userAgentData: { mobile: true }, userAgent: 'Desktop' })).mobile).toBe(true);
    expect(readCheapSignals(win({ userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0)' })).mobile).toBe(true);
  });
  it('flags crawlers and headless agents', () => {
    expect(readCheapSignals(win({ userAgent: 'Mozilla/5.0 (compatible; Googlebot/2.1)' })).bot).toBe(true);
    expect(readCheapSignals(win({ userAgent: 'Mozilla/5.0 HeadlessChrome/128.0' })).bot).toBe(true);
    expect(readCheapSignals(win({ userAgent: 'Mozilla/5.0 Chrome/128.0 Safari/537.36' })).bot).toBe(false);
  });
  it('reads reduced motion, reduced data and Save-Data', () => {
    expect(readCheapSignals(win({}, { '(prefers-reduced-motion: reduce)': true })).reducedMotion).toBe(true);
    expect(readCheapSignals(win({}, { '(prefers-reduced-data: reduce)': true })).reducedData).toBe(true);
    expect(readCheapSignals(win({ connection: { saveData: true } })).reducedData).toBe(true);
  });
  it('survives a window with no matchMedia, and no window at all', () => {
    expect(readCheapSignals({ navigator: {} } as unknown as Window).mobile).toBeNull();
    expect(readCheapSignals(undefined).cores).toBeNull();
  });
});

describe('resolveTier precedence', () => {
  const now = 1_700_000_000_000;
  const measured = (tier: Tier): string => JSON.stringify({ version: TIER_VERSION, tier, at: now - 5, probed: true });
  const chosen = (tier: Tier): string => JSON.stringify({ version: TIER_VERSION, tier, at: 1, user: true });

  it('override beats stored beats signals', () => {
    expect(resolveTier({ search: '?tier=still', storedRaw: measured('lite'), now, signals: base })).toEqual({ tier: 'still', source: 'override' });
    expect(resolveTier({ search: '', storedRaw: measured('lite'), now, signals: base })).toEqual({ tier: 'lite', source: 'stored' });
    expect(resolveTier({ search: '', storedRaw: null, now, signals: base })).toEqual({ tier: 'full', source: 'signals' });
  });
  it('names a visitor choice as such', () => {
    expect(resolveTier({ search: '', storedRaw: chosen('still'), now, signals: base })).toEqual({ tier: 'still', source: 'user' });
  });
  it('applies today’s reduced motion over a stored full measurement', () => {
    const today = { ...base, reducedMotion: true };
    expect(resolveTier({ search: '', storedRaw: measured('full'), now, signals: today })).toEqual({ tier: 'still', source: 'signals' });
  });
  it('lets a stored measurement go no higher than today’s signals', () => {
    expect(resolveTier({ search: '', storedRaw: measured('full'), now, signals: { ...base, cores: 2 } })).toEqual({ tier: 'lite', source: 'signals' });
  });
  it('keeps a visitor’s explicit choice over their system preference', () => {
    expect(resolveTier({ search: '', storedRaw: chosen('full'), now, signals: { ...base, reducedMotion: true } })).toEqual({ tier: 'full', source: 'user' });
  });
});
