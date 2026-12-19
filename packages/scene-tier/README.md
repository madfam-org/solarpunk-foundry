# @madfam/scene-tier

> **Boundary checkpoint (2026-12-18):** public package surface.
> Public-safe API and usage detail only; no private topology, node identities,
> credentials or cost data.
> Policy: [`docs/PUBLIC_REPO_BOUNDARY.md`](../../docs/PUBLIC_REPO_BOUNDARY.md)

One answer, for every MADFAM surface that draws a 3D scene, to one question:
**what may this device be shown?** Before this package each surface asked it
its own way. A read of fourteen repositories' `main` branches on 2026-12-18
found five different checks, and several surfaces with none.

| Tier | What the surface shows |
|---|---|
| `still` | The drawn page: posters, CSS and SVG. **Zero 3D bytes are fetched.** |
| `lite` | One light scene: device pixel ratio at most 1, no post-processing, light models, fewer segments. |
| `full` | The immersive scene. |

The rules come from Yantra4D's landing (`apps/landing/src/lib/tier-core.js`, read
on yantra4d `main` 32d12807, 2026-12-18), unchanged except where noted below.

## The rules

`still`: the first rule that matches wins.

- WebGL2 is unavailable.
- The only WebGL2 context is software-rasterized. A context created with
  `failIfMajorPerformanceCaveat: true` is refused, but one without it is not;
  or the unmasked renderer names SwiftShader, llvmpipe and the like.
- `prefers-reduced-motion: reduce`.
- `prefers-reduced-data: reduce` or `navigator.connection.saveData`.
- A crawler or a headless user agent.
- `deviceMemory` is **known** and below 2 GB, or `hardwareConcurrency` is
  **known** and below 2.

`lite`:

- A mobile device.
- `hardwareConcurrency` is **known** and below 4.
- `deviceMemory` is **known** and below 4 GB.

`full`: everything else, **including unknowns**. A signal the browser withholds
(`deviceMemory` on Firefox and Safari) never demotes a device. Absent means "we
do not know", not "4 GB".

Precedence, highest first:

1. `?tier=still|lite|full`: QA and support. It is never stored.
2. The visitor's own choice (`setUserTier`). It never expires.
3. A stored measurement, at most 7 days old, under **today's** preferences.
4. The cheap signals.

**Deliberate change from the origin.** A measurement stores the device's
capability only (`capabilityTier`). Reduced motion, reduced data and crawler
status are read live on every load and applied on top. In the origin, a stored
`full` outlived a visitor turning on reduced motion for up to the 7-day TTL. A
reduced-motion visit also stored `still` as if it were the hardware's limit.

## Two steps on every page

1. **Before first paint**, `buildSceneTierBootstrap()` returns a small classic
   script. It sets `data-tier` and `data-tier-source` on `<html>` from the cheap
   signals, so CSS can lay out the right ground from the first frame with no
   layout shift. It never creates a WebGL context. The markup ships
   `data-tier="still"`, so a page with no JavaScript stays on the drawn page by
   construction, and any error fails closed to `still`.
2. **Right before a scene's chunk would load**, `settleTier()` probes WebGL2
   once, and the result can only demote. The probe is stored for a week. Load
   3D only when it returns `lite` or `full`.

A page that cannot inline the script still gets the same answer, because
`settleTier()` resolves the tier itself when `<html>` carries none. The bootstrap
only adds the first-frame CSS.

While a scene runs:

- **Context lost:** call `demoteTier('still', 'lost')` on `webglcontextlost`, then
  put the drawn page back.
- **Preferences turned on:** `watchPreferences()` steps the page down to `still`
  when the visitor turns on reduced motion or reduced data.
- **Listening:** `onTierChange(listener)`, or the `madfam:scene-tier-change`
  event on `window`, tells a scene to stand down.

## Usage

### Next.js (App Router), the root layout

```tsx
import { buildSceneTierBootstrap } from '@madfam/scene-tier';

const TIER_BOOTSTRAP = buildSceneTierBootstrap({ storageKey: 'product.scene_tier.v1' });

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // The bootstrap changes <html>'s attributes before React hydrates.
    <html lang="es" data-tier="still" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: TIER_BOOTSTRAP }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
```

### The scene island

```ts
import { demoteTier, settleTier, watchPreferences } from '@madfam/scene-tier';

const { tier } = settleTier({ storageKey: 'product.scene_tier.v1' });
if (tier !== 'still') {
  const { mountScene } = await import('./scene'); // the 3D chunk, fetched only now
  const scene = mountScene({ lite: tier === 'lite' });
  scene.canvas.addEventListener('webglcontextlost', () => {
    demoteTier('still', 'lost');
    scene.dispose(); // and show the drawn page again
  });
  const stop = watchPreferences();
}
```

### CSS

```css
.poster { display: block; }
:root:not([data-tier='still']) .poster { display: none; }
```

## Presentation scenes and tools

The tiers above are for **presentation**: a scene that has a drawn equivalent,
such as a landing's hero, a storytelling voyage, or a dashboard's optional 3D
view with a 2D twin. There, `still` means the drawn equivalent, and reduced
motion is reason enough for it.

Where **3D is the task**, as in a CAD studio, a digital twin, or a G-code or
point-cloud viewer, withholding the viewport would withhold the product. Such a
tool uses the capability half only:

```ts
import { capabilityTier, probeWebgl, readCheapSignals } from '@madfam/scene-tier';

const probe = probeWebgl();
const capability = capabilityTier({ ...readCheapSignals(window), ...probe });
// 'still': say plainly that this device cannot draw the 3D view (no WebGL2, or a
//          software renderer), and offer the tool's non-3D path if it has one.
// 'lite':  pixel ratio 1, no post-processing, lighter meshes.
// 'full':  everything.
// Reduced motion in a tool stops auto-rotation and animated camera moves; it
// never hides the viewport.
```

## Vendoring (no private npm)

A consumer that cannot reach `npm.madfam.io` vendors the source, the way
`@madfam/ecosystem-banner` is vendored:

```bash
packages/scene-tier/scripts/vendor-scene-tier.sh /path/to/repo/src/vendor/scene-tier
```

`core.js` and `browser.js` are plain ES modules with `.d.ts` beside them, so a page
with no build step imports `./vendor/scene-tier/browser.js` as it is. The
bootstrap text (`buildSceneTierBootstrap`) needs a build or a server, because it
is assembled from `inline.ts`; such a page can skip it, and `settleTier()` will
decide on its own. The script copies the source and writes `SOURCE.json`, which records the package
version, the foundry commit and a SHA-256 for every file. Keep the vendored
files unedited. A consumer test can assert the hashes in `SOURCE.json` so a
local edit fails CI. Re-run the script to update.

## Editing this package

`core.js` and `bootstrap.js` stay plain JavaScript, because they also run inline
in `<head>`: no imports, no optional chaining, no `??`, no template literals,
and only `var` at the top level. After editing either file, run
`pnpm --filter @madfam/scene-tier generate`. The suite fails when the embedded
text (`src/sources.generated.ts`) no longer matches the files.

The default localStorage name is `DEFAULT_STORAGE_SLOT` (`madfam.scene_tier.v1`).
It was `DEFAULT_STORAGE_KEY` until 2026-12-18, renamed because gitleaks'
`generic-api-key` rule read the constant as a credential. A surface's own name, given
as `storageKey`, has no literal in the package.

Relative imports inside the package carry no extension (`./core`, not
`./core.js`), so a vendored copy builds unchanged under Next.js, Vite, Astro and
esbuild without any `extensionAlias` setting.
