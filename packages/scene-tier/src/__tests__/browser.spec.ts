/** The live-page half, against happy-dom with a scripted WebGL2 answer. */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import {
  TIER_CHANGE_EVENT,
  currentTier,
  demoteTier,
  onTierChange,
  probeWebgl,
  setUserTier,
  settleTier,
  userChoseTier,
  watchPreferences,
} from '../browser.js';
import { DEFAULT_STORAGE_KEY, TIER_VERSION } from '../core.js';

type Answer = 'gpu' | 'software' | 'none';

/** What `getContext('webgl2', …)` returns: a GPU context, one only without the caveat, or none. */
function scriptWebgl(answer: Answer, renderer: string | null = null): void {
  const fakeGl = {
    getParameter: () => renderer,
    getExtension: (name: string) =>
      name === 'WEBGL_lose_context'
        ? { loseContext: () => undefined }
        : name === 'WEBGL_debug_renderer_info' && renderer !== null
          ? { UNMASKED_RENDERER_WEBGL: 0x9246 }
          : null,
  };
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockImplementation(((_kind: string, attributes?: { failIfMajorPerformanceCaveat?: boolean }) => {
    if (answer === 'gpu') return fakeGl;
    if (answer === 'software') return attributes?.failIfMajorPerformanceCaveat ? null : fakeGl;
    return null;
  }) as unknown as HTMLCanvasElement['getContext']);
}

/** Scripted media queries, with a way to fire a change. */
function scriptMedia(matches: Record<string, boolean>): (query: string, value: boolean) => void {
  const listeners = new Map<string, Array<(event: { matches: boolean }) => void>>();
  vi.spyOn(window, 'matchMedia').mockImplementation(((query: string) => ({
    matches: matches[query] === true,
    media: query,
    addEventListener: (_type: string, fn: (event: { matches: boolean }) => void) => listeners.set(query, [...(listeners.get(query) ?? []), fn]),
    removeEventListener: (_type: string, fn: (event: { matches: boolean }) => void) =>
      listeners.set(query, (listeners.get(query) ?? []).filter((other) => other !== fn)),
  })) as unknown as typeof window.matchMedia);
  return (query, value) => {
    for (const fn of listeners.get(query) ?? []) fn({ matches: value });
  };
}

const html = (): HTMLElement => document.documentElement;
const set = (tier: string, source: string): void => {
  html().setAttribute('data-tier', tier);
  html().setAttribute('data-tier-source', source);
};
const stored = (): Record<string, unknown> => JSON.parse(localStorage.getItem(DEFAULT_STORAGE_KEY) ?? 'null') as Record<string, unknown>;

beforeEach(() => {
  localStorage.clear();
  html().removeAttribute('data-tier');
  html().removeAttribute('data-tier-source');
  vi.spyOn(navigator, 'hardwareConcurrency', 'get').mockReturnValue(8);
  vi.spyOn(navigator, 'userAgent', 'get').mockReturnValue('Mozilla/5.0 (X11; Linux x86_64) Chrome/128.0 Safari/537.36');
  scriptMedia({});
});
afterEach(() => {
  vi.restoreAllMocks();
});

describe('currentTier', () => {
  it('reads the markup default as still when no bootstrap ran', () => {
    expect(currentTier()).toEqual({ tier: 'still', source: 'markup' });
  });
});

describe('probeWebgl', () => {
  it('reports a GPU context', () => {
    scriptWebgl('gpu', 'ANGLE (Apple, Apple M1, OpenGL 4.1)');
    expect(probeWebgl()).toEqual({ webgl2: true, softwareRenderer: false, renderer: 'ANGLE (Apple, Apple M1, OpenGL 4.1)' });
  });
  it('calls a context that exists only without the performance caveat software', () => {
    scriptWebgl('software');
    expect(probeWebgl()).toMatchObject({ webgl2: true, softwareRenderer: true });
  });
  it('recognises a software renderer by name where the browser tells it', () => {
    scriptWebgl('gpu', 'Google SwiftShader');
    expect(probeWebgl().softwareRenderer).toBe(true);
  });
  it('reports no WebGL2 without throwing', () => {
    scriptWebgl('none');
    expect(probeWebgl()).toEqual({ webgl2: false, softwareRenderer: false, renderer: null });
  });
});

describe('settleTier', () => {
  it('demotes a signals-decided full to still when there is no WebGL2, and stores the measurement', () => {
    scriptWebgl('none');
    set('full', 'signals');
    expect(settleTier({ now: 1_700_000_000_000 })).toEqual({ tier: 'still', source: 'probe' });
    expect(html().getAttribute('data-tier')).toBe('still');
    expect(stored()).toMatchObject({ version: TIER_VERSION, tier: 'still', probed: true });
  });

  it('keeps full on a GPU desktop', () => {
    scriptWebgl('gpu');
    set('full', 'signals');
    expect(settleTier()).toEqual({ tier: 'full', source: 'signals' });
    expect(stored()).toMatchObject({ tier: 'full', probed: true });
  });

  it('decides on its own on a page with no bootstrap', () => {
    scriptWebgl('gpu');
    expect(settleTier()).toEqual({ tier: 'full', source: 'signals' });
    expect(html().getAttribute('data-tier')).toBe('full');
  });

  it('stores what the hardware can do, not today’s reduced motion', () => {
    scriptWebgl('gpu');
    scriptMedia({ '(prefers-reduced-motion: reduce)': true });
    expect(settleTier().tier).toBe('still');
    expect(stored()).toMatchObject({ tier: 'full', probed: true });
  });

  it('applies today’s reduced motion over an earlier measurement', () => {
    scriptWebgl('gpu');
    localStorage.setItem(DEFAULT_STORAGE_KEY, JSON.stringify({ version: TIER_VERSION, tier: 'full', at: Date.now(), probed: true }));
    scriptMedia({ '(prefers-reduced-motion: reduce)': true });
    expect(settleTier().tier).toBe('still');
  });

  it('leaves an override and a visitor choice untouched, and fails closed after a bootstrap error', () => {
    set('full', 'override');
    expect(settleTier()).toEqual({ tier: 'full', source: 'override' });
    expect(localStorage.getItem(DEFAULT_STORAGE_KEY)).toBeNull();
    set('full', 'user');
    expect(settleTier()).toEqual({ tier: 'full', source: 'user' });
    set('still', 'error');
    expect(settleTier()).toEqual({ tier: 'still', source: 'error' });
  });

  it('uses the surface’s own storage key', () => {
    scriptWebgl('none');
    set('full', 'signals');
    settleTier({ storageKey: 'y4d.landing_tier.v1' });
    expect(localStorage.getItem('y4d.landing_tier.v1')).not.toBeNull();
    expect(localStorage.getItem(DEFAULT_STORAGE_KEY)).toBeNull();
  });
});

describe('stepping down while a scene runs', () => {
  it('demoteTier lowers for this page only and tells listeners', () => {
    set('full', 'signals');
    const seen: string[] = [];
    const stop = onTierChange((state) => seen.push(`${state.tier}:${state.source}`));
    expect(demoteTier('still', 'lost')).toEqual({ tier: 'still', source: 'lost' });
    expect(localStorage.getItem(DEFAULT_STORAGE_KEY)).toBeNull();
    // It never raises.
    expect(demoteTier('full', 'lost').tier).toBe('still');
    stop();
    expect(seen).toEqual(['still:lost']);
  });

  it('a later settle does not undo a step down', () => {
    scriptWebgl('gpu');
    set('full', 'signals');
    demoteTier('still', 'lost');
    expect(settleTier()).toEqual({ tier: 'still', source: 'lost' });
  });

  it('watchPreferences steps down to still when reduced motion turns on', () => {
    const fire = scriptMedia({});
    set('full', 'signals');
    const stop = watchPreferences();
    fire('(prefers-reduced-motion: reduce)', true);
    expect(currentTier()).toEqual({ tier: 'still', source: 'preference' });
    stop();
  });

  it('dispatches the change event on window', () => {
    set('full', 'signals');
    const handler = vi.fn();
    window.addEventListener(TIER_CHANGE_EVENT, handler);
    demoteTier('lite', 'preference');
    window.removeEventListener(TIER_CHANGE_EVENT, handler);
    expect(handler).toHaveBeenCalledTimes(1);
  });
});

describe('the visitor’s choice', () => {
  it('setUserTier stores a non-expiring choice and null clears it', () => {
    setUserTier('still', { now: 1 });
    expect(userChoseTier({ now: Number.MAX_SAFE_INTEGER })).toBe('still');
    setUserTier(null);
    expect(userChoseTier()).toBeNull();
  });
});
