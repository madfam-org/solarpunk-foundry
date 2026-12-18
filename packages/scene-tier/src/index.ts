export {
  BOT_UA_RE,
  DEFAULT_STORAGE_KEY,
  SOFTWARE_RENDERER_RE,
  TIERS,
  TIER_TTL_MS,
  TIER_VERSION,
  capabilityTier,
  classifyTier,
  lowerTier,
  parseStoredTier,
  parseTierOverride,
  readCheapSignals,
  resolveTier,
} from './core.js';
export type { StoredTier, Tier, TierSignals } from './core.js';
export {
  TIER_CHANGE_EVENT,
  currentTier,
  demoteTier,
  onTierChange,
  probeWebgl,
  setUserTier,
  settleTier,
  userChoseTier,
  watchPreferences,
} from './browser.js';
export type { TierOptions, TierSource, TierState, WebglProbe } from './browser.js';
export { buildSceneTierBootstrap, stripComments } from './inline.js';
export type { BootstrapOptions } from './inline.js';
