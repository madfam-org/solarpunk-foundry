# Ecosystem banner and footer contract

**Last verified: 2026-10-11** — package name, version and source path checked
against `packages/ecosystem-banner/package.json` on that date.
**Placement rule: 2026-12-06** — owner direction of that date; see
[Where the banner may render](#where-the-banner-may-render-standing-rule-2026-12-06).

Public contract for the shared bottom marquee, which renders on select MADFAM
product landing pages and never inside an app.

## Package

| Field | Value |
|---|---|
| npm package | `@madfam/ecosystem-banner` |
| Source | `packages/ecosystem-banner/` in this repository |
| Version in the source tree | **0.3.0** (2026-10-11; own-site links keep their origin; depends on `@madfam/core` 0.2.0) |
| Publish target | `npm.madfam.io` |

```bash
pnpm add @madfam/ecosystem-banner@0.3.0
```

> **Not published yet (2026-10-11).** 0.2.0 and 0.3.0 exist in this source tree only.
> Publishing is blocked until the private-registry credential rotation (operator
> row O1) is done. The last published banner, 0.1.4 (2026-07-17), still carries
> the July hand-kept list — consumers pinned to it show that list, not the
> registry. `0.1.4` in this tree was re-used after that publish for different
> content, which is why the derived list ships as 0.2.0.

> **License field mismatch — resolved 2026-09-04.** This package declared
> `"license": "UNLICENSED"` while the repository `LICENSE` is MIT and every
> other `@madfam/*` package declares `MIT`. It now declares `MIT`, per the
> shared-packages tier in [`LICENSING_STRATEGY.md`](./LICENSING_STRATEGY.md).

See [`packages/ecosystem-banner/README.md`](../packages/ecosystem-banner/README.md)
for the mount API, `testId`, and vendor-script behaviour.

## Where the banner may render (standing rule, 2026-12-06)

Owner direction of 2026-12-06, a standing rule for every MADFAM product:

- **Never inside an app.** The banner does not render on any signed-in screen,
  nor on a sign-in, registration, password-recovery or onboarding page. A page
  where a visitor uses the product itself without an account (a search, a
  reader, a quote wizard, a client portal, a demo that imitates the signed-in
  screens) is treated as an app surface too, until that reading is ruled on.
- **Only on select landing pages**, and only as a direct upsell or cross-sell
  that the per-platform, per-offer SKU analysis supports. Which landing pages
  qualify, and which offer each one carries, is decided per platform outside
  this repository. This contract does not list them.
- **Default-deny.** A page that is not on its product's explicit list of banner
  landing pages renders no banner. That includes every page added later.

Holding the rule in a consumer:

- **Never mount the banner in a root layout or an app shell.** A root layout
  also wraps the sign-in page and the signed-in screens, and the component
  cannot tell a landing page from an app screen. Only the mount can.
- Mount it **on the landing page itself**, or behind a mount that checks the
  current path against an explicit list of that product's landing paths and
  renders nothing for any other path. Both forms are shown in
  [`packages/ecosystem-banner/README.md`](../packages/ecosystem-banner/README.md#usage).
- Keep a test in the consumer's own CI that pins that list, fails when a path
  that looks like an app surface (sign-in, registration, account, dashboard,
  settings, admin, onboarding, portal) is on it, and allows exactly one
  importer of the banner component.

Where a landing page carries the banner, mount it **once**. Do **not** duplicate
platform links elsewhere in the footer.

**Open (2026-12-06).** Today's component is a ticker of the whole platform list.
The rule asks for one upsell or cross-sell per landing page; turning the ticker
into a single worded offer is design work that has not been done.

## Footer (product-owned)

Product footers contain only product-specific content:

- Product name, tagline, legal links
- Product support and documentation links
- Copyright

**Exclude** from product footers: Janua, Enclii, Dhanam, Selva and other
ecosystem platform links. They appear only in the banner, and only on the
landing pages that carry one.

## Link hygiene

Two constraints that apply to anything the banner links to:

- **Never link a retired hostname.** `agents-*.madfam.io`, `selva.madfam.io`,
  `metrics.enclii.dev` and `dashboard.madfam.io` are retired or were never
  MADFAM routes. `auth.selva.town` must never be routed at all. See
  [`ECOSYSTEM_STATUS.md`](./archive/ECOSYSTEM_STATUS.md#retired-never-route-and-not-live).
- **Never link `innovacionesmadfam.dev`.** That domain was never acquired
  (owner confirmation recorded 2026-07-09). The canonical company domain is
  `madfam.io`.

## Platform list membership — derived, not hand-kept

`DEFAULT_ECOSYSTEM_PLATFORMS` is **derived at import time**: it is
`getBannerProducts()` from `@madfam/core/products`, mapped into the ticker's
`{ keyword, name, url }` shape by `packages/ecosystem-banner/src/platforms.ts`.
The banner package carries no product facts of its own — no hand list, and since
Wave 2.7 no generated second copy either. There is one vendored projection
(`packages/core/src/products/projection.public.json`) with one committed hash,
and one filter, in `@madfam/core`, that this package and every downstream repo
apply rather than re-implement.

Package Quality holds that shape from two directions:
`scripts/check-product-projection.mjs` fails if `platforms.generated.ts`
reappears, if `platforms.ts` stops importing the core filter, or if a literal
ticker row is typed into it; and the banner package's own
`src/__tests__/platforms.spec.ts` asserts the derived list matches the guard's
independent selection over the vendored JSON — two implementations of the filter,
one source, compared every run.

**The filter.** A product is in the ticker when all of these hold:

- it has a **public product surface** — a routed `domains.primary` — and that
  domain is **not** one of its own `domains.infra_hosts` (this is why Janua links
  `janua.dev` rather than an auth endpoint);
- its `lifecycle` is `live` or `beta`;
- it is not a tombstone;
- `site.show_in_banner` is true.

Order is the registry's `site.order`. "Public surface" is deliberately *not*
`repo.visibility`: Dhanam and Forgesight are private repositories with live
public products, and filtering on the repository would have deleted them.

**21 platforms at the 2026-09-23 projection (registry version 4).** Changes since the
2026-09-05 projection: `fortuna` returns (lifecycle live again) and `routecraft` is
added (now in the registry); Nauta links `nauta.quest` and Forgesight
`forgesight.app`.

The 2026-09-05 change against the hand-kept list this repo carried until then (the
list #46 first generated, and 2.7 turned into a derivation):

| Change | Slugs |
|---|---|
| Added (7) | `avala`, `voxa`, `acervo`, `kalya`, `nauta`, `fashion-cabinet`, `factlas` |
| Removed (1) | `routecraft` — it has no entry in the product registry at all, so nothing selects it; recorded as O25 |
| Unchanged (12) | `enclii`, `janua`, `selva`, `forgesight`, `dhanam`, `rondelio`, `karafiel`, `tezca`, `yantra4d`, `cotiza`, `pravara-mes`, `phynd-crm` |

A selected product with no `site.banner_keyword` is a **hard failure** of the
check, never a silently dropped row: the seven added products had no keyword
until the registry gained one on 2026-09-05, and the only safe answers are "add
it to the registry" or "fail" — never "invent a keyword in a public repo". A
shorter ticker that renders cleanly is indistinguishable from a correct one.

**Probe, 2026-09-23 (HEAD, following no redirects).** The 21 primary domains
answered: 20 × `200`, 1 × `307` (`dhan.am`, its locale redirect). The two
problems the 2026-09-05 probe found — `cto.madfam.io` answering 404 for Nauta and
`forgesight.quest` unverified — were fixed in the registry, not in this list: the
registry now names Nauta's public front door `nauta.quest` and Forgesight's apex
`forgesight.app` (`forgesight.quest` is a retired, parked domain).

## Rollout status

Phase 1 and Phase 2 landings were remediated in **June 2026**. The full
per-landing matrix is private:
`internal-devops/ecosystem/ecosystem-banner-footer-audit-2026-06-15.md`
(dated 2026-06-15).

**Superseded 2026-12-06.** The June rollout aimed for every product landing to
mount the banner. The placement rule above replaces that aim: the banner leaves
every app surface, and a landing page keeps it only where the SKU analysis
supports an offer. The per-product rollout of the rule is recorded privately:
`internal-devops/decisions/2026-12-06-ecosystem-banner-out-of-app-surfaces-rollout.md`
(pointer only, not reachable without organisation access).

**Not verified from this repository.** No live page was opened for this
document. Whether a deployed product still renders the banner on an app surface,
or has drifted back to duplicating platform links in its footer, is not
established here. **What would settle it:** a per-product check of the deployed
pages against each product's own landing list, with its date.

## Related

- [`PORT_ALLOCATION.md`](./PORT_ALLOCATION.md)
- [`PUBLIC_REPO_BOUNDARY.md`](./PUBLIC_REPO_BOUNDARY.md)
- [`ECOSYSTEM_STATUS.md`](./archive/ECOSYSTEM_STATUS.md)
