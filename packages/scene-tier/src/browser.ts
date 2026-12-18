/**
 * The tier in a live page: the WebGL probe that runs right before a 3D chunk
 * would load, persistence of the measurement and of the visitor's choice, and
 * the two ways a running scene steps down (its GPU context is lost, or the
 * visitor turns on reduced motion or reduced data).
 *
 * The probe can only DEMOTE. The <head> bootstrap decides from cheap signals and
 * writes nothing; a tier is stored only once it has been measured
 * (`probed: true`) or chosen (`user: true`), so an unmeasured guess never
 * masquerades as a probe result on the next visit.
 *
 * A page that cannot inline the bootstrap still gets the same answer: when
 * `<html>` carries no tier yet (`source: 'markup'`), `settleTier()` resolves it
 * from the same precedence first (override > stored > signals). The bootstrap
 * only adds that the CSS knows the tier from the first frame.
 */
import {
  DEFAULT_STORAGE_KEY,
  SOFTWARE_RENDERER_RE,
  TIER_VERSION,
  capabilityTier,
  classifyTier,
  lowerTier,
  parseStoredTier,
  readCheapSignals,
  resolveTier,
} from './core.js';
import type { Tier } from './core.js';

export type TierSource =
  | 'override'
  | 'user'
  | 'stored'
  | 'signals'
  | 'probe'
  | 'error'
  | 'markup'
  | 'lost'
  | 'preference';

export interface TierState {
  readonly tier: Tier;
  readonly source: TierSource;
}

export interface WebglProbe {
  /** A WebGL2 context could be created. */
  readonly webgl2: boolean;
  /** The only context available is software-rasterized. */
  readonly softwareRenderer: boolean;
  /** Unmasked renderer string when the browser exposes it; null otherwise. */
  readonly renderer: string | null;
}

export interface TierOptions {
  /** localStorage key for the measured or chosen tier. Default `madfam.scene_tier.v1`. */
  readonly storageKey?: string;
  readonly now?: number;
}

/** Fired on `window` whenever the tier on <html> changes; `detail` is the `TierState`. */
export const TIER_CHANGE_EVENT = 'madfam:scene-tier-change';

function root(): HTMLElement | null {
  return typeof document !== 'undefined' ? document.documentElement : null;
}

function safeGet(key: string): string | null {
  try {
    return globalThis.localStorage?.getItem(key) ?? null;
  } catch {
    return null;
  }
}

function safeSet(key: string, value: string | null): void {
  try {
    if (value === null) globalThis.localStorage?.removeItem(key);
    else globalThis.localStorage?.setItem(key, value);
  } catch {
    /* private mode / quota — the tier still works for this page load */
  }
}

/** The tier the page is rendering now, as the bootstrap (or a later step) left it. */
export function currentTier(): TierState {
  const el = root();
  const tier = el?.getAttribute('data-tier');
  const source = (el?.getAttribute('data-tier-source') as TierSource | null) ?? 'markup';
  if (tier === 'still' || tier === 'lite' || tier === 'full') return { tier, source };
  return { tier: 'still', source: 'markup' };
}

function applyTier(tier: Tier, source: TierSource): TierState {
  const el = root();
  if (el) {
    el.setAttribute('data-tier', tier);
    el.setAttribute('data-tier-source', source);
  }
  const state: TierState = { tier, source };
  try {
    globalThis.dispatchEvent?.(new CustomEvent(TIER_CHANGE_EVENT, { detail: state }));
  } catch {
    /* no CustomEvent (very old engine): nothing subscribes there anyway */
  }
  return state;
}

/**
 * Create a WebGL2 context the way a scene will, and release it.
 *
 * `failIfMajorPerformanceCaveat: true` is the honest question: it refuses to hand
 * back a context that would run on a CPU rasterizer. If that refuses and a plain
 * request succeeds, the machine has WebGL but no GPU behind it: a `still`
 * device, whatever its core count says.
 */
export function probeWebgl(doc: Document | undefined = typeof document !== 'undefined' ? document : undefined): WebglProbe {
  if (!doc) return { webgl2: false, softwareRenderer: false, renderer: null };
  let canvas: HTMLCanvasElement;
  try {
    canvas = doc.createElement('canvas');
  } catch {
    return { webgl2: false, softwareRenderer: false, renderer: null };
  }
  const tryContext = (caveat: boolean): WebGL2RenderingContext | null => {
    try {
      const gl = canvas.getContext('webgl2', { failIfMajorPerformanceCaveat: caveat, powerPreference: 'default' });
      return gl && typeof (gl as WebGL2RenderingContext).getParameter === 'function' ? (gl as WebGL2RenderingContext) : null;
    } catch {
      return null;
    }
  };

  let gl = tryContext(true);
  let softwareRenderer = false;
  if (!gl) {
    gl = tryContext(false);
    if (!gl) return { webgl2: false, softwareRenderer: false, renderer: null };
    softwareRenderer = true;
  }

  let renderer: string | null = null;
  try {
    const info = gl.getExtension('WEBGL_debug_renderer_info');
    if (info) {
      const value: unknown = gl.getParameter(info.UNMASKED_RENDERER_WEBGL);
      renderer = typeof value === 'string' ? value : null;
    }
  } catch {
    renderer = null;
  }
  if (renderer && SOFTWARE_RENDERER_RE.test(renderer)) softwareRenderer = true;

  try {
    gl.getExtension('WEBGL_lose_context')?.loseContext();
  } catch {
    /* best effort: the canvas is unreferenced after this anyway */
  }
  return { webgl2: true, softwareRenderer, renderer };
}

/**
 * Settle the tier before loading 3D. Keeps an override or a chosen or measured
 * record as it is; otherwise probes WebGL, classifies with the full signal set
 * and stores the measured answer. Returns the (possibly demoted) tier.
 *
 * Call it right before a scene's chunk would load, never in <head>. Idempotent
 * and cheap after the first call: a fresh stored record short-circuits.
 */
export function settleTier(options: TierOptions = {}): TierState {
  const key = options.storageKey ?? DEFAULT_STORAGE_KEY;
  const now = options.now ?? Date.now();
  let current = currentTier();
  // The bootstrap failed: stay on the drawn page.
  if (current.source === 'error') return current;
  // No bootstrap ran on this page: decide the ceiling the way it would have.
  if (current.source === 'markup') {
    const resolved = resolveTier({
      search: typeof location !== 'undefined' ? location.search : '',
      storedRaw: safeGet(key),
      now,
      signals: readCheapSignals(globalThis as unknown as Window),
    });
    current = applyTier(resolved.tier, resolved.source);
  }
  if (current.source === 'override' || current.source === 'user') return current;
  // A scene already stepped down on this page; a new probe must not undo that.
  if (current.source === 'lost' || current.source === 'preference' || current.source === 'probe') return current;

  const signals = readCheapSignals(globalThis as unknown as Window);
  const stored = parseStoredTier(safeGet(key), now);
  if (stored && stored.probed) {
    // The device was measured on an earlier visit; today's preferences still apply.
    const tier = lowerTier(current.tier, lowerTier(stored.tier, classifyTier(signals)));
    return applyTier(tier, tier === current.tier ? current.source : 'stored');
  }

  const probe = probeWebgl();
  const measured = { ...signals, webgl2: probe.webgl2, softwareRenderer: probe.softwareRenderer };
  // The bootstrap's answer is the ceiling; the measurement can only lower it.
  const tier = lowerTier(current.tier, classifyTier(measured));
  // Store what the hardware can do, never today's preferences.
  safeSet(key, JSON.stringify({ version: TIER_VERSION, tier: capabilityTier(measured), at: now, probed: true, renderer: probe.renderer }));
  return applyTier(tier, tier === current.tier ? current.source : 'probe');
}

/**
 * A running scene steps down for the rest of this page load: its GPU context was
 * lost (`source: 'lost'`), or the visitor asked for less (`'preference'`). Never
 * raises the tier and is not stored: the next visit measures again.
 */
export function demoteTier(tier: Tier, source: 'lost' | 'preference'): TierState {
  const current = currentTier();
  const lower = lowerTier(current.tier, tier);
  return lower === current.tier && current.source === source ? current : applyTier(lower, source);
}

/**
 * Step the page down to `still` when the visitor turns on reduced motion or
 * reduced data while it is open. Turning them off again does not raise the tier
 * mid-visit; the next page load decides afresh. Returns the unsubscribe.
 */
export function watchPreferences(): () => void {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return () => undefined;
  const queries = ['(prefers-reduced-motion: reduce)', '(prefers-reduced-data: reduce)'].map((query) => window.matchMedia(query));
  const onChange = (event: MediaQueryListEvent): void => {
    if (event.matches) demoteTier('still', 'preference');
  };
  for (const query of queries) query.addEventListener?.('change', onChange);
  return () => {
    for (const query of queries) query.removeEventListener?.('change', onChange);
  };
}

/** Listen for tier changes on this page. Returns the unsubscribe. */
export function onTierChange(listener: (state: TierState) => void): () => void {
  if (typeof window === 'undefined') return () => undefined;
  const handler = (event: Event): void => listener((event as CustomEvent<TierState>).detail);
  window.addEventListener(TIER_CHANGE_EVENT, handler);
  return () => window.removeEventListener(TIER_CHANGE_EVENT, handler);
}

/**
 * The visitor's explicit choice. `null` returns to automatic. A choice never
 * expires and wins over measurements (never over `?tier=`, which is QA's).
 */
export function setUserTier(tier: Tier | null, options: TierOptions = {}): void {
  const key = options.storageKey ?? DEFAULT_STORAGE_KEY;
  if (tier === null) {
    safeSet(key, null);
    return;
  }
  safeSet(key, JSON.stringify({ version: TIER_VERSION, tier, at: options.now ?? Date.now(), user: true }));
}

/** The visitor's choice, when there is one (drives a toggle's label). */
export function userChoseTier(options: TierOptions = {}): Tier | null {
  const stored = parseStoredTier(safeGet(options.storageKey ?? DEFAULT_STORAGE_KEY), options.now ?? Date.now());
  return stored && stored.user ? stored.tier : null;
}
