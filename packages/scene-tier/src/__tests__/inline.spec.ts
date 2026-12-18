/**
 * Two evaluations of the same source must agree: the ES module (what a scene
 * imports) and the inline <head> bootstrap (what paints first). These build the
 * inline text exactly as a surface ships it and run it against fake globals.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { describe, expect, it } from 'vitest';

import { DEFAULT_STORAGE_KEY, TIER_VERSION, classifyTier, readCheapSignals } from '../core.js';
import { buildSceneTierBootstrap } from '../inline.js';
import { BOOTSTRAP_SOURCE, CORE_SOURCE } from '../sources.generated.js';

interface FakeDom {
  html: Map<string, string>;
  search: string;
  storage: Record<string, string>;
  nav: Record<string, unknown> | null;
  media?: Record<string, boolean>;
  throwOnStorage?: boolean;
}

function run(dom: FakeDom, src = buildSceneTierBootstrap()): { tier?: string; source?: string } {
  const root = { setAttribute: (k: string, v: string) => dom.html.set(k, v) };
  const storage = {
    getItem: (k: string) => {
      if (dom.throwOnStorage) throw new Error('SecurityError');
      return dom.storage[k] ?? null;
    },
  };
  const fakeWindow = {
    location: { search: dom.search },
    localStorage: storage,
    navigator: dom.nav,
    matchMedia: (q: string) => ({ matches: dom.media?.[q] === true }),
  };
  // Classic-script semantics: the stripped core declares the globals the bootstrap reads.
  new Function('window', 'document', 'navigator', 'Date', src)(fakeWindow, { documentElement: root }, dom.nav, Date);
  return { tier: dom.html.get('data-tier'), source: dom.html.get('data-tier-source') };
}

const desktop = { userAgent: 'Mozilla/5.0 Chrome/128', hardwareConcurrency: 8, deviceMemory: 8 };

describe('the embedded sources', () => {
  it('match core.js and bootstrap.js (run scripts/generate-sources.mjs after editing them)', () => {
    // vitest runs in the package directory; under happy-dom `import.meta.url` is not a file URL.
    const read = (name: string): string => readFileSync(join(process.cwd(), 'src', name), 'utf8');
    expect(CORE_SOURCE).toBe(read('core.js'));
    expect(BOOTSTRAP_SOURCE).toBe(read('bootstrap.js'));
  });
});

describe('inline bootstrap parity', () => {
  it('ships no ESM syntax and no comments, small enough for every page’s head', () => {
    const src = buildSceneTierBootstrap();
    expect(src).not.toMatch(/^\s*export\s/m);
    expect(src).not.toMatch(/^\s*import\s/m);
    expect(src).not.toContain('/*');
    expect(src.length).toBeLessThan(5000);
  });

  it('sets the tier from cheap signals', () => {
    expect(run({ html: new Map(), search: '', storage: {}, nav: desktop })).toEqual({ tier: 'full', source: 'signals' });
  });

  it('agrees with the module on a table of devices', () => {
    const devices: Array<[Record<string, unknown>, Record<string, boolean> | undefined]> = [
      [{ userAgent: 'Mozilla/5.0 (iPhone)', hardwareConcurrency: 6 }, undefined],
      [{ userAgent: 'Mozilla/5.0 Chrome/128', hardwareConcurrency: 2 }, undefined],
      [{ userAgent: 'Mozilla/5.0 Chrome/128', deviceMemory: 1 }, undefined],
      [{ userAgent: 'Googlebot/2.1' }, undefined],
      [{ userAgent: 'Mozilla/5.0 Firefox/130' }, { '(prefers-reduced-motion: reduce)': true }],
      [{ userAgent: 'Mozilla/5.0 Firefox/130' }, { '(prefers-reduced-data: reduce)': true }],
      [{ userAgent: 'Mozilla/5.0 Firefox/130' }, undefined],
    ];
    for (const [nav, media] of devices) {
      const expected = classifyTier(
        readCheapSignals({ navigator: nav, matchMedia: (q: string) => ({ matches: media?.[q] === true }) } as unknown as Window),
      );
      expect(run({ html: new Map(), search: '', storage: {}, nav, media }).tier).toBe(expected);
    }
  });

  it('honours ?tier= over a stored record over signals, and today’s reduced motion over a stored full', () => {
    const stored = { [DEFAULT_STORAGE_KEY]: JSON.stringify({ version: TIER_VERSION, tier: 'lite', at: Date.now(), probed: true }) };
    expect(run({ html: new Map(), search: '?tier=still', storage: stored, nav: desktop })).toEqual({ tier: 'still', source: 'override' });
    expect(run({ html: new Map(), search: '', storage: stored, nav: desktop })).toEqual({ tier: 'lite', source: 'stored' });
    const user = { [DEFAULT_STORAGE_KEY]: JSON.stringify({ version: TIER_VERSION, tier: 'still', at: 1, user: true }) };
    expect(run({ html: new Map(), search: '', storage: user, nav: desktop })).toEqual({ tier: 'still', source: 'user' });
    const full = { [DEFAULT_STORAGE_KEY]: JSON.stringify({ version: TIER_VERSION, tier: 'full', at: Date.now(), probed: true }) };
    const calm = { '(prefers-reduced-motion: reduce)': true };
    expect(run({ html: new Map(), search: '', storage: full, nav: desktop, media: calm })).toEqual({ tier: 'still', source: 'signals' });
  });

  it('reads the storage key it was built with', () => {
    const key = 'y4d.landing_tier.v1';
    const stored = { [key]: JSON.stringify({ version: TIER_VERSION, tier: 'lite', at: Date.now(), probed: true }) };
    expect(run({ html: new Map(), search: '', storage: stored, nav: desktop }, buildSceneTierBootstrap({ storageKey: key }))).toEqual({
      tier: 'lite',
      source: 'stored',
    });
    expect(run({ html: new Map(), search: '', storage: stored, nav: desktop }).source).toBe('signals');
  });

  it('refuses a storage key that could break out of the script', () => {
    expect(() => buildSceneTierBootstrap({ storageKey: '</script><script>alert(1)' })).toThrow(/storage key/);
    expect(() => buildSceneTierBootstrap({ storageKey: '' })).toThrow(/storage key/);
  });

  it('decides from signals when storage throws, and fails closed to still on any other error', () => {
    expect(run({ html: new Map(), search: '', storage: {}, nav: desktop, throwOnStorage: true })).toEqual({ tier: 'full', source: 'signals' });
    const html = new Map<string, string>();
    // No location at all: a real exception inside the bootstrap.
    new Function('window', 'document', 'navigator', 'Date', buildSceneTierBootstrap())(
      {},
      { documentElement: { setAttribute: (k: string, v: string) => html.set(k, v) } },
      {},
      Date,
    );
    expect(html.get('data-tier')).toBe('still');
    expect(html.get('data-tier-source')).toBe('error');
  });

  it('can run twice on one page without a redeclaration error', () => {
    const src = buildSceneTierBootstrap();
    const dom: FakeDom = { html: new Map(), search: '', storage: {}, nav: desktop };
    expect(run(dom, `${src}\n${src}`)).toEqual({ tier: 'full', source: 'signals' });
  });
});
