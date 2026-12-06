# @madfam/ecosystem-banner

> **Boundary checkpoint (2026-09-05, platform ops):** public package surface.
> Public-safe API and usage detail only. Every platform fact here is derived
> from the public-safe projection vendored in `@madfam/core`; no private
> topology, node identity, credential or cost data.
> Policy: [`docs/PUBLIC_REPO_BOUNDARY.md`](../../docs/PUBLIC_REPO_BOUNDARY.md)

A dismissible stock-ticker banner that surfaces the MADFAM platform ecosystem at the bottom of a landing page. All platform names scroll horizontally in a continuous marquee (NYSE-style).

**It never renders inside an app** (standing rule, 2026-12-06): no signed-in screen, no sign-in, registration, password-recovery or onboarding page, and only on the select landing pages whose upsell or cross-sell the per-platform SKU analysis supports. See [Where it may render](#where-it-may-render-standing-rule-2026-12-06).

```
┌──────────────────────────────────────────────────────────────────────────────┐
│  MADFAM ECOSYSTEM /  BUDGETING & WEALTH: Dhanam ↗  AI AGENT OFFICE: Selva ↗ … × │
└──────────────────────────────────────────────────────────────────────────────┘
```

*The keywords above are the registry's own `site.banner_keyword` values, as `src/platforms.ts` derives them.*

## Install

```bash
pnpm add @madfam/ecosystem-banner @madfam/core --registry=https://npm.madfam.io
# or
npm install @madfam/ecosystem-banner @madfam/core --registry=https://npm.madfam.io
```

`@madfam/core` is a **runtime dependency**, not an optional peer: the ticker's
membership is a filter over that package's product registry (see below).

You'll need a valid `~/.npmrc` with a token for `npm.madfam.io` — see the operator registry notes in the private `internal-devops` repository (`access/npm-registry.md`; pointer only, not reachable without organisation access).

## Where it may render (standing rule, 2026-12-06)

- **Never inside an app.** No signed-in screen, and no sign-in, registration,
  password-recovery or onboarding page. A page where a visitor uses the product
  without an account (a search, a reader, a quote wizard, a client portal, a
  demo of the signed-in screens) counts as an app surface too.
- **Only on select landing pages**, as the one upsell or cross-sell the
  per-platform, per-offer SKU analysis supports for that page. Which pages and
  which offers is decided per platform, outside this package.
- **Never in a root layout or an app shell.** A root layout also wraps the
  sign-in page and the signed-in screens, and this component cannot tell a
  landing page from an app screen. The mount decides, default-deny.

Full contract: [`docs/ECOSYSTEM_BANNER.md`](../../docs/ECOSYSTEM_BANNER.md#where-the-banner-may-render-standing-rule-2026-12-06).

## Usage

Mount it on the landing page that carries the offer:

```tsx
// app/page.tsx (Next.js): a landing page, not app/layout.tsx
import { EcosystemBanner } from '@madfam/ecosystem-banner';

export default function LandingPage() {
  return (
    <>
      <Landing />
      <EcosystemBanner />
    </>
  );
}
```

When several landing pages share one layout, mount it behind an explicit list
of landing paths. Every other path, including any added later, renders nothing:

```tsx
// components/EcosystemBannerMount.tsx (Next.js App Router)
'use client';
import { usePathname } from 'next/navigation';
import { EcosystemBanner } from '@madfam/ecosystem-banner';

// The landing pages that carry an ecosystem offer. Never a sign-in,
// registration, onboarding or signed-in path.
const BANNER_LANDING_PATHS = new Set(['/', '/pricing']);

export function EcosystemBannerMount() {
  const pathname = usePathname();
  if (!BANNER_LANDING_PATHS.has(pathname)) return null;
  return <EcosystemBanner />;
}
```

Keep a test in your own CI that pins that list and fails when an app path is
added to it.

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `platforms` | `EcosystemPlatform[]` | `DEFAULT_ECOSYSTEM_PLATFORMS` | Override the platform list. Each entry: `{ keyword, name, url }`. |
| `marqueeDurationSec` | `number` | `platforms.length × 6` | Seconds for one full marquee loop. |
| `label` | `string` | `'MADFAM ECOSYSTEM'` | Override the mono chip label on the left. Hidden on small viewports. |
| `className` | `string` | `''` | Optional className appended to the outer fixed wrapper. |
| `testId` | `string` | `undefined` | Optional `data-testid` for host-app E2E selectors. |
| `forceVisible` | `boolean` | `false` | Force-render even if the user dismissed the current banner version. Useful for previews. |
| `originHost` | `string` | `window.location.hostname` | Host used as `utm_source` on own-site links. |

### Own-site link builder

`ecosystemLink(url, { surface, originHost, ownedDomains })` returns `{ href, rel }` under the policy above, for any MADFAM surface (`'banner' | 'ladder' | 'footer' | 'cta'`). It is exported with `isOwnHost`, `isPublicHost`, `normalizeHost` and `MADFAM_OWNED_DOMAINS`, so a host app can tag its own cross-property links the same way.

### Subset for a specific landing

```tsx
import { EcosystemBanner, DEFAULT_ECOSYSTEM_PLATFORMS } from '@madfam/ecosystem-banner';

const compliancePlatforms = DEFAULT_ECOSYSTEM_PLATFORMS.filter((p) =>
  ['Karafiel', 'Tezca', 'Janua'].includes(p.name)
);

<EcosystemBanner platforms={compliancePlatforms} />;
```

## Behavior

- **Dismissible.** A 44×44 hit-area `×` button on the right writes a `{ v, dismissed_at }` record to `localStorage.madfam_ecosystem_banner` and hides the banner for 30 days. Bumping `BANNER_VERSION` in source resets dismissals so users see new platform lineups.
- **Linked, origin kept (0.3.0).** Each platform name is a real `<a target="_blank">` to its apex domain. A link to a MADFAM-owned host (`MADFAM_OWNED_DOMAINS`, derived from the same projection plus `madfam.io`) carries `rel="noopener"`, so the destination receives the normal Referer, and `utm_source=<page host>&utm_medium=ecosystem&utm_campaign=banner`. Any other host keeps `rel="noopener noreferrer"` and no UTM. No UTM is added on SSR, from a non-public host (localhost, an IP, a preview), on a same-host link, or when the URL already names a `utm_source`. These are query parameters only: no cookie, no storage, no tracker. `title=` exposes the full pair on hover for users who scrolled mid-read.
- **Accessible.** The banner is a `role="complementary"` landmark whose `aria-label` lists every platform in the ticker, so a screen reader gets the full lineup once, in one place, rather than being interrupted by a scrolling region. There is deliberately **no** `aria-live` on the ticker: the content never changes, it only moves. Under `prefers-reduced-motion` the marquee animation is switched off entirely and the track wraps to a static, fully readable list — there is no cross-fade (it was removed in 0.1.3).
- **Mobile-friendly.** Collapses to single-line ≤640px viewports; the brand chip hides on small screens to keep the ticker readable.

## Platform list — derived, not kept here

This package holds **no platform list**. `src/platforms.ts` exports
`DEFAULT_ECOSYSTEM_PLATFORMS` as `getBannerProducts()` from
[`@madfam/core/products`](../core/README.md#downstream-contract), mapped into the
ticker's `{ keyword, name, url }` shape. The product facts live once, in the
projection vendored in `@madfam/core` — one JSON, one committed hash.

The filter (stated and implemented in `@madfam/core`): a routed primary domain
that is **not** one of the product's own infra hosts, AND `lifecycle` `live` or
`beta`, AND not a tombstone, AND `site.showInBanner` — ordered by the registry's
`site.order`. **21 platforms** at the 2026-09-23 projection (registry version 4); version 0.2.0.

To add, remove or rename a platform, change the private product registry and
re-vendor the projection into `@madfam/core`; do not edit this package. Two
checks hold that line: `scripts/check-product-projection.mjs` (Package Quality)
fails if a rendered list reappears here, if `platforms.ts` stops importing the
core filter, or if a literal ticker row is typed in; and `src/__tests__/platforms.spec.ts`
asserts this list matches the guard's independent selection over the vendored
projection, one for one.

Bumping `BANNER_VERSION` in `ecosystem-banner.tsx` re-engages previously-dismissed
users after a lineup change.

History: the list was hand-kept until 2026-09-05, when #46 made it a second
generated file; Wave 2.7 removed that second copy in favour of the shared filter.

## Adopting in a new landing

1. Confirm that the landing page is one the per-platform SKU analysis selects for an ecosystem offer. If it is not, do not mount the banner.
2. `pnpm add @madfam/ecosystem-banner` (with the registry configured)
3. Mount `<EcosystemBanner />` at the bottom of that landing page, or behind a path-gated mount (see [Usage](#usage)). Never in a root layout or an app shell. Keep it outside provider trees if you have any client-side state, since the banner has its own SSR-safe local state
4. If you want a subset of platforms, pass `platforms={...}` (the default list has 21 entries at the 2026-09-23 projection)
5. Add a test to your CI that pins the landing paths and rejects app paths

No CSS to import, no provider to wrap, no theme to extend, and no Tailwind content scanning required.

## Footer contract

Where a landing page carries the banner, mount it once, at the bottom of that
page. **Do not** duplicate ecosystem platform links in the product footer —
footers are product-owned (legal, support, product docs only). Public contract:
`docs/ECOSYSTEM_BANNER.md`.

## Development

```bash
pnpm install
pnpm test       # vitest, 17 tests
pnpm typecheck  # tsc --noEmit
pnpm build      # tsup → dist/
```

## Publishing

Use the `Publish Package` workflow with `package_path=packages/ecosystem-banner` and `dry_run=false`:

```bash
gh workflow run publish-package.yml \
  -f package_path=packages/ecosystem-banner \
  -f dry_run=false
```

The CI workflow uses the `NPM_MADFAM_TOKEN` org Actions secret; rotation and smoke-test procedure lives in the private `internal-devops` repository (`access/npm-registry.md`; pointer only).
