# 🌞 MADFAM: The Solarpunk Foundry

### *Technology that gives back more than it takes.*

*The foundry's motto: from bits to atoms.*

> **Last updated:** 2026-12-24 — three places only: the tagline under the title, which is now the ruled one;
> the note on ceq and brand books in §IV.7; nothing else was re-verified.
> **Previous edition:** 2026-11-26 — one row only: the `@madfam/ecosystem-banner` version in §VIII.
> **Previous edition:** 2026-09-23 — coherence re-anchor. Org counts were restated from a live
> GitHub enumeration run that day, and every host whose status this edition changes (Nauta,
> Forgesight, Fashion Cabinet, Tlacuilo, Telesia, Angelia, Fortuna's API, `penny.onl`,
> `aureo.studio`) was probed that day with a plain HTTPS GET. Every other route claim still
> inherits the 2026-08-24 anchor below and says so.
> **Verification anchors** — every status claim below inherits one of these dates, and each section says which:
> - **Repo names, visibility, and roles:** `internal-devops/ecosystem/repo-registry.md` (*Last Updated 2026-09-12*; per-row verification 2026-08-24). **Org counts:** live GitHub enumeration of **2026-09-23**, which matches that registry exactly. Restated in §II.7.
> - **Production routes and domains:** `internal-devops/ecosystem/domain-map.md` (*Last Updated 2026-09-12*); its last **full live HTTP probe of every routed domain** ran 2026-08-24. Hosts re-probed on 2026-09-23 say so inline.
> - **Funnel / commercial status:** the 2026-07-16 internal launch-readiness audit, **plus the dated events that superseded parts of it** — first completed live charge 2026-08-02 (§VI) — and the 2026-08-14 internal sovereign-pivot audit.
> - **Cross-repo conventions:** dates stated per convention in §IV.
>
> This document contains no independent probes of its own; route claims inherit the 2026-08-24 live-probe verification of the private domain map. Where a claim is *documented but unverified*, or *aspirational*, it says so.

- **Organization:** Innovaciones MADFAM S.A.S. de C.V. (Cuernavaca, Morelos, MX)
- **Canonical domain:** [madfam.io](https://madfam.io)
- **GitHub:** [`madfam-org`](https://github.com/madfam-org)
- **Status board:** [status.madfam.io](https://status.madfam.io) — the only surface that reports live up/down state. This repo does not.

---

## 0. What this repo is, and is not

### This repo IS — Lane B, the public ecosystem contract hub

`solarpunk-foundry` is the designated **public ecosystem contract repo** for MADFAM
(`internal-devops/docs/repo-boundary-contract.md`, last updated 2026-09-04). It holds:

- the **canonical ecosystem map** at a platform-public level (§II);
- the **cross-repo conventions** a platform implements, or else does not participate (§IV);
- the **`@madfam/*` shared packages** (`packages/`, §VIII);
- **local dogfooding scaffolds** (`ops/`, §VII);
- **sanitized architecture narrative** and redacted pointers into the private repo.

### This repo is NOT the operational source of truth

The operational source of truth is the **private `internal-devops` repo**. It is the only
allowed home for node identity, IPs, hardware and capacity figures, cost ledgers, secret
paths, incident internals, break-glass procedures, and the authoritative domain map and
repo registry. That repo exists because a 2026-03-13 audit found sensitive operational
data spread across 18 public repositories.

Concretely: this repo can tell you *that* ingress is a single Cloudflare Tunnel with zero
exposed node ports. It cannot tell you the tunnel's name or ID, the node hostnames, or what
any of it costs — and it must not.

### How the lanes divide

| Lane | Repo | Holds |
|---|---|---|
| **A — private operational source** | `internal-devops` | node identity, IPs, hardware/capacity, costs, secret paths and retrieval, incident evidence, break-glass runbooks, authoritative domain map + repo registry |
| **B — public ecosystem contract** | `solarpunk-foundry` (this repo) | ecosystem map at platform-public level, architecture narrative, shared contract surfaces, sanitized references, redacted pointers into Lane A |
| **C — public service repos** | e.g. `enclii` | service-specific implementation guidance, public-safe runbook structure, local/API workflows |
| **D — private service repos** | e.g. `tulana` | internal business logic, pricing evidence, customer-adjacent detail |

Policy: `internal-devops/docs/repo-boundary-contract.md`. Public-repo enforcement checklist:
[`docs/PUBLIC_REPO_BOUNDARY.md`](docs/PUBLIC_REPO_BOUNDARY.md).

### What a newcomer should read, in order

1. **§0–§II here** — what this repo is, and the platform map.
2. **§IV here** — the ten cross-repo conventions. If you are building a service, these are
   the ones that will reject your work if you break them.
3. [`ECOSYSTEM.md`](ECOSYSTEM.md) — the standalone, agent-oriented ecosystem map + Enclii CLI reference.
4. [`docs/architecture/SYMBIOSIS.md`](docs/architecture/SYMBIOSIS.md) — the Substrate · Trellis · Membrane platform-relationship contract.
5. [`docs/PORT_ALLOCATION.md`](docs/PORT_ALLOCATION.md) — the port scheme, and an honest account of how little of it is followed. Read this before assuming any port number in any doc.
6. [`MADFAM.md`](MADFAM.md) — the fuller per-platform master reference.
7. `packages/*/README.md` — the concrete shared surfaces.

Agents: start at [`AGENTS.md`](AGENTS.md), which is canonical for LLM agents in this repo.
[`CLAUDE.md`](CLAUDE.md) is a compatibility redirect only.

---

## 🌍 I. Vision

> **"Sovereignty is not just about owning your server; it's about owning your supply chain, your money, and your mind."**

MADFAM is a **vertically-integrated venture studio** operating at the seam between the
digital (software) and the physical (fabrication, finance, and compliance), with a
**LATAM-first, Mexico-rooted** posture.

### The problem — the "rented" existence

A founder is a tenant in their own business: renting design tools, cloud, audience, payment
rails, and compliance infrastructure. A change in API pricing, a platform ban, a SAT reform,
or a venture cycle can end a business.

### The MADFAM answer — the sovereign loop

A closed-loop ecosystem where each tool supports the others. Every layer can be swapped for
a competitor without toppling the rest — but because every layer is ours, the economics
compound inside the loop. The tools run our own operations first ("Primavera Mandate", §III)
and only then face outward.

*This section is positioning, not a status claim. For where the ecosystem actually stands, see §VI.*

---

## ⚙️ II. Platform map

> **Sources and dates.** Repo names, visibility and roles follow
> `internal-devops/ecosystem/repo-registry.md` (*Last Updated 2026-09-12*). Domains follow
> `internal-devops/ecosystem/domain-map.md` (*Last Updated 2026-09-12*; last full live HTTP
> probe of every routed domain 2026-08-24); rows re-probed on 2026-09-23 say so inline.
>
> **Visibility.** 🔒 marks a repo that is **private** — its `github.com/madfam-org/...` link
> will 404 without org access. Visibility re-checked against the GitHub API on 2026-09-23.
>
> "Live" below means *the route answered at its last recorded probe on the date given* — not
> that it is answering now, and not that the product behind it is feature-complete.

**3D chart (built 2026-10-08):** [`docs/archipelago/index.html`](docs/archipelago/index.html) draws every product in the vendored public projection as an island, in four seas by public category; open the file in a browser, and rebuild it with `node scripts/build-archipelago.mjs`.

### 🪨 Layer 1 — Soil (infrastructure)

| Platform | Repo | Role | Domains (last verified 2026-07-01) |
|---|---|---|---|
| **Enclii** | `enclii` | Sovereign PaaS — Switchyard API (Go), Switchyard UI, Dispatch admin, Roundhouse builders, Status pages. Build, deploy, domain provisioning, NetworkPolicy generation, lifecycle events. | `enclii.dev`, `api.`, `app.`, `admin.`, `status.`, `docs.`, plus `npm.madfam.io` and `status.madfam.io` |
| **Janua** | `janua` | Identity and SSO. OIDC + RS256 JWT via JWKS. Single-issuer per deployment (see §IV.1). | `auth.madfam.io`, `janua.dev`, `docs.janua.dev` |
| **solarpunk-foundry** | `solarpunk-foundry` | This repo. Ecosystem contract hub, `@madfam/*` packages, port registry, dogfooding scaffolds. Ships no application deployable. | — |

### 🌿 Layer 2 — Roots (sensing and input)

| Platform | Repo | Role | Domains |
|---|---|---|---|
| **Fortuna** 🔒 | `fortuna` | Problem intelligence / zeitgeist analysis — discovers and validates market gaps from multilingual signals. | `fortuna.tube`, `api.fortuna.tube` |
| **Forgesight** 🔒 | `forgesight` | Manufacturing pricing intelligence; feeds Cotiza. | `forgesight.app`, `app.`, `api.`, `admin.` — apex 200 on 2026-09-23. Moved off `forgesight.quest` 2026-08-21 → 2026-08-30; **`forgesight.quest` is retired** (a registrar parking page on 2026-09-23, no redirect) — never link it. |
| **Tlacuilo** | `tlacuilo` | Ecosystem document intelligence / OCR service (AGPL-3.0-only): OCR, layout, typed extraction and validation. Owns extractions, never documents. Consumed in-cluster by Dhanam and Karafiel. Created 2026-09-05. | `tlacuilo.madfam.io` (landing; 200 on 2026-09-23). The API is in-cluster only. |
| **BlueprintTube** 🔒 | `blueprint-harvester` | 3D-model indexer and printability analyzer. | `blueprint.tube`, `api.`, `app.`, `admin.` (`app.`/`admin.` recorded live 2026-07-09) |
| **BloomScroll** | `bloom-scroll` | "Slow web" content aggregator. | `almanac.solar` |
| **madfam-crawler** 🔒 | `madfam-crawler` | Internal scraping-as-a-service (Crawl4AI + ScrapegraphAI). Feeds Tezca's fiscal monitoring and others. | — |

### 🪵 Layer 3 — Stem (core standards and verification)

| Platform | Repo | Role | Domains |
|---|---|---|---|
| **geom-core** | `geom-core` | C++17 geometry-analysis library exposed to WASM + Python. Apache-2.0 per its LICENSE. Used by Yantra4D (and Fashion Cabinet via `hyperobjects-spec`). A library, not a service — no deployed domain. | — *(none; `geom-core.dev` was never registered)* |
| **Avala** 🔒 | `avala` | Learning-verification engine (Mexico EC/CONOCER + DC-3). **Repo flipped private on 2026-07-16.** | `avala.studio` (landing), `app.avala.studio`, `admin.avala.studio`, `api.avala.studio` — landing/app split repointed 2026-07-18; `admin.` recorded live since 2026-07 |
| **routecraft** 🔒 | `routecraft` | Trip-engine SaaS. Today's payment-event emitter (§IV.4), which the ratified target moves to Dhanam. | `routecraft.app` |

### 🍎 Layer 4 — Fruit (user platforms)

| Platform | Repo | Role | Domains |
|---|---|---|---|
| **Forj** 🔒 | `forj` | Decentralized fabrication storefronts. | `forj.design` |
| **Cotiza** | `digifab-quoting` | Quoting engine connecting design → factory. Product name is Cotiza; repo name is `digifab-quoting`. | `cotiza.studio`, `api.cotiza.studio` |
| **Dhanam** 🔒 | `dhanam` | Budgeting, wealth tracking, and the **ecosystem billing ledger**. Hosts `MadfamEventsController` at `POST /v1/billing/madfam-events`. **Repo flipped private between 2026-07-16 and 2026-07-25.** An AGPLv3 open core was published separately as `dhanam-core` (public, created 2026-07-20). | `dhan.am`, `app.dhan.am`, `api.dhan.am`, `admin.dhan.am` |
| **Coforma Studio** | `coforma-studio` | Customer advisory boards as a growth engine. | `coforma.studio` |
| **Karafiel** 🔒 | `karafiel` | Operational compliance — CFDI, NOM-151, e.firma, SAT-adjacent. Single authority for CFDI/SAT/tax filings. Absorbed the archived `legal-ops` document generation as `legalgen`. | `karafiel.mx`, `app.`, `api.`, `admin.` |
| **Tezca** | `tezca` | Mexican law oracle — authoritative source of law, changelog, and compliance rules. Informational; feeds Karafiel. | `tezca.mx`, `api.tezca.mx`, `admin.tezca.mx` |
| **Yantra4D** | `yantra4d` | Parametric-design platform plus its commons of OpenSCAD/CadQuery projects. | `yantra4d.com`, `app.`, `api.`, `admin.` |
| **Fashion Cabinet** 🔒 | `fashion-cabinet` | Parametric fashion commons — made-to-measure, seam-verified garment patterns exploded for fabrication (the catalog has grown past the original FC-100 scope); soft-goods sibling of Yantra4D. Pattern cartridges live in the public `soft-hyperobjects` commons (§VI). Repo private during incubation. | **`fashioncabi.net`** (canonical apex, ruled 2026-08-22) + `www.`; `fc.madfam.io` stays served as a non-redirect alias. Both 200 on 2026-09-23. |
| **Kalya** 🔒 | `kalya` | Booking/scheduling engine ("the scheduling instrument"). Repo private during incubation. | `kalya.app`, `kalya.madfam.io` — **live** (probed 2026-08-24) |
| **Acervo** 🔒 | `acervo` | Records engine — professional records, immutable versions, derived reports, egress-first. Repo private during incubation. | `acervo.madfam.io` — **live** (probed 2026-08-24) |
| **Pravara MES** | `pravara-mes` | Manufacturing-execution system — fabrication-node routing and dispatch for physical jobs. | `mes.madfam.io`, `mes-api.madfam.io` |
| **Rondelio** 🔒 | `rondelio` | Tabletop / TCG game-intelligence cloud. | `rondel.io`, `www.`, `api.`, `play.`, plus `studio.`, `admin.` (operator-gated), `sim.` — all seven re-probed 2026-07-09 |
| **Voxa** | `voxa` | AAC (augmentative and alternative communication) platform, Apache-2.0. Controlled commercial launch. | `voxa.madfam.io` — **live** (probed 200, 2026-08-24 — this settles the hostname earlier editions carried as documented-but-unverified) |
| **Telesia** 🔒 | `telesia` | Convergence platform for the gaming completionist (quest log, time-to-beat, achievements, second screen). **Incubating:** first deploy serving since 2026-09-12 (landing, health, API bearer gate) — no product capability yet. Created 2026-09-12. | `telesia.quest` (+ `www.`, `app.`, `api.`) — landing 200 on 2026-09-23. |
| **Galvana** | — *(no repo; `electrochem-sim` holds the simulator core, recorded stale since 2025-11)* | Roadmap only. Phygital electrochemistry simulation. | — |

### 🤝 Layer 5 — Glue (cross-platform federation)

| Platform | Repo | Role | Domains |
|---|---|---|---|
| **PhyndCRM** | `phynd-crm` | CRM — consent, campaigns, attribution. Hosts `POST /api/webhooks/routecraft` and `/api/v1/probe/{leads,attribution}`. | **`phynd.app` is registered and live** (probed 2026-08-24 — earlier editions said it was unregistered; that is settled). `crm.madfam.io` also still answers. |
| **Nauta** 🔒 | `nauta` | Fractional-CTO operating system — staff cockpit plus white-labeled client workspaces served on per-client hosts. The delivery layer through which client engagements exercise the rest of the ecosystem. | Public front door **`nauta.quest`** (+ `www.`); auth-gated staff cockpit **`app.nauta.quest`** (since the 2026-08-30 cutover) — both 200 on 2026-09-23. Client workspaces are auth-gated on client-owned hosts. `cto.madfam.io` is **retired** (404) — never cite it. |
| **Angelia** 🔒 | `angelia` | Messaging platform. Its **Courier** is the only path for third-party messaging (email, chat, SMS, push to people outside the platform) from any MADFAM service — owner ruling, 2026-09-05. **Multi-tenant** per angelia ADR-0011 (ratified 2026-09-21/22, superseding the single-tenant ADR-0009): cluster-per-tenant for external clients, a shared control plane + Courier for MADFAM's own estate. | `angelia.run`, `api.angelia.run` — both 200 on 2026-09-23. |
| **Selva** | `selva-office` | AI workforce / office simulator; agent orchestration. Owns the ecosystem's LLM inference chokepoint (§IV.3, LLM inference). **The GitHub repo is still named `selva-office`; the rename to `selva` remains pending (re-checked 2026-08-24).** | `selva.town` + `api.`, `app.`, `admin.`, `ws.`, `gw.`, `www.` — all re-probed live 2026-08-24. Plus `inference.selva.town` for the inference gateway (`/health` 200, re-probed 2026-08-24). |

> **Standing route warnings** (`domain-map.md`, verified 2026-07-01):
> - `agents-*.madfam.io` and `selva.madfam.io` are **retired** — no tunnel ingress rules, they return 502. Do not resurrect them.
> - `auth.selva.town` must **never** be routed. Janua is single-issuer per deployment (the issuer is derived from `JANUA_CUSTOM_DOMAIN`, not the request `Host`), so serving Janua there would emit `issuer=auth.madfam.io` and break OIDC validation. Selva SSO uses `auth.madfam.io` (selva-office#195).
> - `metrics.enclii.dev` is a **retired alias** with no DNS or tunnel route. Metrics endpoints are private: metrics are read through Grafana, which requires a login (2026-10-04).
> - `innovacionesmadfam.dev` was **never owned** (owner confirmation 2026-07-09). Do not reference it — including any `security@` address on it. The company domain is `madfam.io`.
> - `madfam.academy` and `madfam.info` are **expired**.

### Adjacent / supporting — public

`madfam-site` ([madfam.io](https://madfam.io); `cms.madfam.io` answers 404 since 2026-08-24) · `primavera3d`
([primavera3d.pro](https://primavera3d.pro), our in-house factory portfolio) · `ceq`
([ceq.lol](https://ceq.lol), ComfyUI wrapper) · `nuit-one` ([nuit.one](https://nuit.one))
· `subtext` (`subtext.live`) · `accionables-madlab` ([madlab.quest](https://madlab.quest))
· `server-auction-tracker` ([sniper.madfam.io](https://sniper.madfam.io), Hetzner auction
intelligence) · `selva-sandbox` · `kinship` (E2E-encrypted community logistics) ·
`panopticon-mx` (Mexican state-structure atlas; Tezca integration path) ·
`electrochem-sim` (**recorded stale since 2025-11**) · `dhanam-core` (AGPLv3 open core
extracted from Dhanam, created 2026-07-20) · `coupler` (MADFAM Agent Tool Plane — delegated
SaaS tools, MCP, sandbox, triggers; AGPL-3.0; registry records Phase 2 and very active) ·
`eido` (live — see the note below)
· `meridian` (see below) · the hyperobjects commons — `solid-hyperobjects`,
`soft-hyperobjects` and the `hyperobjects-spec` keystone (§VI) · `.github` (org profile).
`tlacuilo` is in the Layer 2 table above.

### Adjacent / supporting — private 🔒

`factlas` (geospatial facts, `factl.as` / `factlas.com`) · `gh-backups` ·
`proton-bridge-pipeline` · `symbiosis-hcm` (Mexican payroll — ISR, IMSS, INFONAVIT, ISN —
plus employees, time-off and recruiting; human-facing surfaces live since 2026-08-04. ONA,
wellbeing and Shapley compensation are empty package stubs, not shipped features) ·
`lexidrop` (domain-acquisition intelligence; created 2026-08-25, live at `ld.madfam.io`) ·
`madfam-js` (shared JavaScript packages built outside this repo, including
`@madfam/janua-next`; created 2026-09-01) ·
`tulana` (internal pricing
intelligence; deployed, Janua-gated) · `converge-dash` (executive metrics layer; rollout
blocked) · `turnbased-engine` + `stratum-tcg` + `arcanic-rosetta` + `madfam-baraja` (the
games cluster) · `zavlo`
(financial-ops engine; Karafiel integration path) · `periplo` (route-collector app; **DNS
still NXDOMAIN — not live**, re-confirmed 2026-08-24) · `migration-platform` (website-migration platform; first
adapter migrates Wix sites onto Enclii) · `marca` (short-links / QR; onboarding in flight,
not yet live) ·
`avala-content` (authored course content, kept separate from the Avala platform) ·
`telesia` and `angelia` are in the tables above ·
`client-site-starter` + `enclii-onboard-kit` (client-delivery tooling).

**Client-engagement repos are deliberately not mapped here.** A small number of private
repos hold client-owned IP under contract; they are counted in §II.7's totals but excluded
from this public map by policy (`internal-devops/docs/repo-boundary-contract.md`).

### Deployment-status corrections this edition (probed 2026-08-24)

- **`meridian`** (public, AGPL-3.0) — global migration law and logistics: pathway rules
  engine, ICAO 9303 travel-document validation, cross-border presence/tax day counting,
  document legalisation routing. **Partially live**: `meridian.madfam.io` (landing),
  `meridian-app.` and `meridian-admin.` all serve real content; **`meridian-api.` answers
  502** — the backend is not up. Earlier editions said "not deployed, no DNS" — that is no
  longer true. Unchanged and still decisive: **no pathway has been counsel-reviewed**, which
  blocks all advice-class output by design. Hostnames are deliberately flat, not nested,
  because Cloudflare universal SSL covers `*.madfam.io` but not `*.*.madfam.io`.
- **`eido`** — **live.** `eido.cam` serves the product ("Capture Reality. Command Form.")
  and `api.eido.cam/health` returns 200 (probed 2026-08-24). This settles the contradiction
  earlier editions carried between same-day internal records: the go-live records were right.
- **`periplo`** — still **not live**: repo private and populated, and the platform's Argo
  application exists, but `periplo.madfam.io` is NXDOMAIN (re-confirmed 2026-08-24) — the
  route was never provisioned.

### Integration-path repos

Intended to fold into an existing platform rather than exist standalone: `zavlo` → Karafiel,
`panopticon-mx` → Tezca. **Completed:** `social-sentiment-monitor` → Fortuna
(**archived 2026-05-03**, absorbed per RFC 0016 — Perception Index and anomaly detector
ported to Fortuna, IG/YT/TT collectors moved to `madfam-crawler`). `penny` was listed as a
`selva-office` integration path; the repo is **archived** as of the 2026-07-25 live check.

### Retired — never present these as current

- **Products:** PENNY (absorbed by Selva), SPARK, and **Sim4D** (retired 2026-08-30; the
  `sim4d` repo was archived by 2026-08-07 and parametric design lives in Yantra4D).
- **Hosts:** `penny.onl` (retired with **no redirect** — owner ruling 2026-09-23; a registrar
  parking page on 2026-09-23), `forgesight.quest` (Forgesight moved to `forgesight.app`),
  `cto.madfam.io` and `nauta.madfam.io` (retired Nauta cockpit hosts, 404 — the cockpit is
  `app.nauta.quest`), `sim4d.io` (brand protection only).

### II.7 Repo counts — as of 2026-09-23

**122 repos**, of which 3 are forks (`gridfinity_extended_openscad`, `claudecodeui`,
`Auto-Claude`). Excluding forks: **119 repos = 45 private + 74 public**, with **44 archived**:
the 8 archived before September (aureo-labs, ecosystem-banner, legal-ops, penny, sim4d,
slide-holder, social-sentiment-monitor, yapp-box) plus the **36 hyperobjects-commons
satellites archived 2026-09-05** (§VI), and the archived `claudecodeui` fork on top.

Source: a live GitHub enumeration run on **2026-09-23**. It matches
`internal-devops/ecosystem/repo-registry.md` (counts last updated 2026-09-12) exactly.

Reconciliation against this document's previous count (2026-08-29: 116 total; 113 non-fork =
44 private + 69 public; 8 archived): **+6 non-fork repos** — public `.github` (2026-09-01),
`solid-hyperobjects` and `soft-hyperobjects` (2026-09-04) and `tlacuilo` (2026-09-05);
private `madfam-js` (2026-09-01) and `telesia` (2026-09-12). `hyperobjects-spec` moved from
private to public (it was private at the 2026-08-24 enumeration). **+36 archived**: the
commons satellites.

This public doc keeps **counts and public-safe roles only**. The authoritative per-repo
registry lives in `internal-devops/ecosystem/repo-registry.md` (Last Updated 2026-09-12).

---

## 🔄 III. The Primavera Mandate (dogfooding)

> **"We trust it because we survive on it."**

We build tools to run our own operations first, then face outward once they have survived
contact with us.

| Operational need | MADFAM tool |
|---|---|
| Finance and runway | **Dhanam** |
| Strategy validation | **Fortuna** |
| Factory quoting | **Cotiza** (Primavera3D quotes through it) |
| Hiring / verification | **Avala** |
| Compliance | **Karafiel** + **Tezca** |
| Customer discovery | **Coforma Studio** + **PhyndCRM** |
| Revenue attribution | payment emitter → **Dhanam** ledger + **PhyndCRM** conversions (§IV.4) |

*This is the mandate, i.e. intent. It is not a claim that each row is currently exercised in
production; §VI records where the commercial loop actually stands.*

---

## 🔌 IV. Cross-repo conventions

These are the load-bearing contracts. A platform implements them the same way or it does not
participate. Each carries the date of the newest source that establishes it.

### 1. Identity — Janua OIDC, RS256 via JWKS

Every authenticated service verifies Janua JWTs against the JWKS at
`https://auth.madfam.io/.well-known/jwks.json`. **RS256 only — HS256 is fail-closed** since
the 2026-04-23 ecosystem audit (findings H3/H4, which found symmetric-secret verification in
live service code). No service implements custom auth, password login, or session management.

Available claims: `sub`, `email`, `roles`, `org_id`, and `rfc` (fiscal services only).

Janua is **single-issuer per deployment**: the issuer is derived from `JANUA_CUSTOM_DOMAIN`,
not the request `Host`. A second Janua hostname cannot be served without breaking OIDC
validation — this is why `auth.selva.town` must never be routed.

**The HS256 ban covers every path that verifies a Janua token** (owner ruling, 2026-09-23).
An application's *own* session cookie, if it has one, is signed with a secret that belongs to
that application alone — never the Janua client secret.

**One env contract for Janua clients** (owner ruling, 2026-09-23). The schema of record is
`@madfam/env`'s `januaOidcSchema`: `AUTH_JANUA_ISSUER`, `AUTH_JANUA_CLIENT_ID`,
`AUTH_JANUA_CLIENT_SECRET` (server-only). MADFAM Next.js apps use **`@madfam/janua-next`**
(edge silent-refresh middleware, session-cookie model, magic-link interstitial, logout seam)
fed from those variables; the **Auth.js `janua` OIDC provider** is the documented alternative
(Nauta uses it). Wiring for both: [`docs/JANUA_INTEGRATION.md`](docs/JANUA_INTEGRATION.md).

*Convention source: 2026-04-23 audit + `internal-devops/ECOSYSTEM.md`.*
**Conformance is not uniform.** The 2026-07-16 launch-readiness audit rates the
janua-SSO-matrix edge YELLOW, not green. Per-surface enforcement is tracked privately; the
matrix that recorded it is noted in `internal-devops` as a session artifact not committed to
the repo, so per-surface SSO status is currently **unestablished**. Committing that matrix
and citing it by path would settle it.

### 2. Billing and entitlements — Dhanam

Credit metering, entitlements, invoices and the billing ledger flow through Dhanam
(`madfam-org/dhanam`). Other services read via API and keep **no local mirror**.

*Convention source: `internal-devops/ecosystem/repo-registry.md` + this repo's ECOSYSTEM.md, 2026-07-04.*

### 3. LLM inference — Selva `/v1`, no direct provider calls from service code

Every LLM-consuming service points its OpenAI SDK `base_url` at Selva's OpenAI-compatible
`/v1` surface. Service code must not talk directly to OpenAI, Anthropic, or any other
provider.

**The endpoint moved on 2026-07-07.** RFC 0034 P2 extracted the `/v1` proxy out of
`nexus-api` into its own deployable, `selva-inference-gateway`, at
**`https://inference.selva.town`**. The `nexus-api` `/v1` mount was removed (selva-office#217).
Live-verified that day: `inference.selva.town/health` → 200; unauthenticated
`/v1/chat/completions` → 401; `api.selva.town/v1` → 404. The gateway `/health` was re-probed
200 on **2026-08-24**. Any doc that still names `nexus-api` or `selva.town/v1` as the
inference endpoint is describing a surface that no longer exists.

Provider credentials (Anthropic, OpenAI, DeepInfra, Together, Fireworks, SiliconFlow,
Moonshot) are intended to live **only** on Selva.

**Known deviations, dated.** This is the contract, not a verified fleet state. The
2026-07-09 phynd-crm platform audit found its reddit-bot builds its client from
`OPENAI_BASE_URL` with no fallback guard, so an unset value **fails open to
`api.openai.com`** with a local `OPENAI_API_KEY` — recorded as an ecosystem violation, with
the fix (repoint to the gateway, make the base URL fail-closed) ranked #3 on that audit's
remediation list. A 2026-07-19 activation runbook also writes an `openai_api_key` into
Fortuna's own secret. Deviations are tracked privately.

### 4. Payment attribution — signed fan-out

```
PhyndCRM lead → Selva drafter (LLM) → email (Resend) → PSP webhook →
    payment.succeeded emitted, signed, in parallel to:
        ├─ Dhanam   POST /v1/billing/madfam-events    → BillingEvent row
        └─ PhyndCRM POST /api/webhooks/routecraft     → conversions row + source-agent credit
```

Signature: `x-madfam-signature: t=<unix-seconds>,v1=<hex-hmac-sha256>` over
`"${ts}.${raw-body}"`, per-target secret, 5-minute replay window. Both receivers are
idempotent by the emitter's `event_id`.

**As built vs ratified target.** The emitter above is `routecraft`
(`@routecraft/payments::emitPaymentSucceeded`). The **decision of record**
(`internal-devops/decisions/2026-05-04-payment-emission-soc.md`, reaffirmed by the 2026-07-08
execution plan) is different: *Dhanam becomes the sole payment emitter; routecraft becomes a
payment consumer and attribution emitter.* None of that migration had landed as of 2026-07-08.

**Not flowing as of 2026-07-08.** That execution plan, verified against routecraft at HEAD,
records: only the Conekta webhook emits (the Stripe path emits nothing), the `attribution`
sub-object is never populated, there is no `payment.refunded`, and the emitter target
secrets are absent from production manifests — so the fan-out is *a silent no-op today*.
The 2026-07-16 audit independently scores this edge RED: "Fan-out targets wrong route +
secret + header → first sale leaves zero trace."

A revenue-loop-probe CronJob is **specified** to exercise this chain hourly and page on
failure. As of the 2026-07-16 audit the probe was **off** and alert delivery had been dead
for ≥31 days; re-enabling it is a tracked operator blocker.

**Dated clarification (2026-08-24).** The first completed live charge (2026-08-02, §VI) did
**not** flow through this routecraft fan-out: it ran Dhanam's own PSP webhook path —
Stripe MX → Dhanam webhook processor → `billing_events` + entitlement → Karafiel CFDI —
i.e. the direction the ratified target points. The fan-out's as-built status is as recorded
above; no newer verification of it exists in this document's sources.

### 5. CORS — explicit allowlist per service, wildcards banned

Every service ships an explicit origin allowlist. Wildcards are banned. The rule traces to
the 2026-04-23 audit (findings H2/H5/H6). The newest service implements it literally:
`meridian`'s API requires `CORS_ALLOWED_ORIGINS` and refuses to start without it rather than
defaulting to something permissive, and deliberately omits its own marketing host from the list.

### 6. Deployment — Enclii is the control plane for every deploy

Enclii (web, API, or CLI) is the **mandatory** control plane for routine production
operations: provisioning, deployment, observability, domains, secrets, provider operations,
scaling, rollback, remediation.

Raw `kubectl`, `helm`, SSH, provider CLIs/APIs, `docker exec` and direct container access are
permitted **only** for (a) platform bootstrap or (b) documented break-glass when Enclii is
unavailable or lacks an implemented adapter. Any such use must record the actor, the reason,
the target service and environment, the commands executed, the result, and a follow-up
Enclii adapter-gap note or incident link. Recording the adapter gap is mandatory, not optional.

Enforcement of this doctrine is **documentary, not technical** — a banner convention plus a
docs-linting script in `internal-devops`. There is no admission-time or CLI-time block on
raw `kubectl`.

Deploy flow (`internal-devops/ecosystem/deployment-conventions.md`): push to `main` → CI
builds the image → GHCR → image signed with cosign keyless → `kustomize edit set image` pins
the digest → CI commits that back to the app repo → **ArgoCD pulls and syncs**. Nothing
pushes to the cluster. Since 2026-08-21 a container-image **CVE scan gate (Trivy) blocks CI**
in the core platform repos (verified present in `enclii` and `janua` workflows at HEAD,
2026-08-24; recorded fleet-wide in the private remediation log). ArgoCD self-heal is on, so a live `kubectl patch` will be reverted;
permanent config changes must be committed.

Onboarding is zero-touch by contract (RFC 0014): adding a service must **not** require
editing the `enclii`, `janua` or `dhanam` repos. All deploy config lives in the app repo.
If an onboarding cannot be done without a platform-repo edit, that is a platform gap to file,
not to route around.

### 7. Data boundaries — own once, query everywhere

| Dataset | Owner | Everyone else |
|---|---|---|
| Identity / sessions / roles | Janua | federate, never duplicate |
| Bank transactions, wealth, **billing ledger** | Dhanam | API read; no local mirror |
| Mexican law, changelog, compliance rules | Tezca | query `/api/v1/laws`; no local fork |
| CFDI / SAT / tax filings | Karafiel | single authority |
| MADFAM-operated fabrication nodes: dispatch, execution, product passports | Pravara MES | route jobs through Pravara; never dispatch to a MADFAM machine directly |
| Partner-marketplace fabrication nodes (listing) | Forj | consume Forgesight |
| Fabrication quoting + pricing | Cotiza | request quotes from Cotiza; never price locally |
| Manufacturing execution telemetry | Pravara MES | feeds PhyndCRM federation |
| 3D geometry kernel | geom-core | used by Yantra4D (and Fashion Cabinet via `hyperobjects-spec`) |
| Fashion-domain data: parametric pattern blocks + garments (FC-100), grading, fabric cards (physical + digital twin), construction techniques, tech packs | Fashion Cabinet | query the API; hard-goods solids federate to Yantra4D, never re-implemented |
| Client brand assets: brand books, palettes, typography, logo variants, guidelines (multi-tenant DAM) | ceq | consume the `/v1/brand-kits/{id}/tokens` export; vendor into the app, never fork the source-of-truth |

> **Fabrication nodes are registered by purpose** (owner decision 2026-10-03). Pravara MES
> registers the fabrication machines MADFAM operates, for routing, the job lifecycle,
> telemetry and product passports. Forj keeps a separate list of partner nodes for its
> marketplace. Quoting and pricing belong to Cotiza: Pravara MES does not price, and a job
> for a MADFAM-operated machine is dispatched only through Pravara MES.

> **Brand DAM ↔ generation ↔ consumption — the three-way split.** ceq is both the
> **system-of-record** for a client's *source* brand book (the curated, tenant-scoped
> `Client`/`BrandKit`/`BrandAsset` model on R2, tenant-from-token à la acervo — designated
> here 2026-09-02) **and** the *generation* pillar that renders derivative work from it
> (`/v1/render/*`). Consumers do NOT read ceq at runtime: they pull the resolved
> `/v1/brand-kits/{id}/tokens` document and **vendor** it locally (per the deprecation of a
> central `@madfam/ui` in favour of per-app tokens — see `@madfam/core` note below). A
> consuming application aligns its local CSS tokens, identity constants and logo files
> against that export; it never imports ceq. The DAM stores the truth once; each product
> keeps its own clean-exit copy.
>
> **MADFAM's own brands are the exception (2026-12-24).** Their record is MADFAM's own
> registry, where each brand's look is a pinned reading of that product's design file.
> ceq's kits for MADFAM's tenant are a copy generated from it, never edited by hand. For a
> client's brand book ceq stays the system of record, as above.

### 8. Messaging — third-party messages go through Angelia Courier only

*Owner rulings 2026-09-05 (Courier-only messaging; Enclii customer notification webhooks) and
2026-09-23 (two carve-outs).*

Every message a MADFAM service sends to a person or system **outside** the platform — email,
chat, SMS, push, webhooks to third-party messaging APIs — is sent **through Angelia's
Courier**, never by the service calling a provider (Resend, Telegram, WhatsApp, Slack, …)
directly. Courier is tenant-scoped (angelia ADR-0011, 2026-09-21/22), so the sender identity,
the ledger and the provider credentials live in one place. Provider credentials reach Courier
through Enclii secrets intake and External Secrets; they never live in a calling service.

- **Enclii customer notification webhooks** move onto Courier as well, once the Courier side
  of that path is provisioned (an operator step; tracked privately).
- **Carve-outs (ruled 2026-09-23):** (1) Janua's *customer-configured* alert notifier — the
  customer owns that destination and its credentials; (2) Selva's agent tools, which act on a
  user's behalf inside an agent run. Nothing else is exempt.
- **Sender identity** follows the address: a tenant's own verified address, else the product's
  `noreply@<product-domain>`, else the platform sender `MADFAM <hola@madfam.io>` (owner ruling,
  2026-09-23). A tenant display name is used only with that tenant's verified address.

*State, not just rule:* several services still send directly as of the 2026-09-23 estate
sweep; the reroutes are tracked privately. Treat this as the contract, not a verified fleet
state.

### 9. Account switching — hold many sessions, front one

*Owner directive 2026-09-21; client-portal scope ruled 2026-09-23.*

Every MADFAM platform with a signed-in UI supports **multi-account switching on the Enclii
model**: the browser can hold sessions for several Janua accounts, and exactly one is in front.
Porting it is client-only — two buttons and an optional `prompt` on the Janua authorize URL:

| Control | Authorize request | Effect |
|---|---|---|
| «Cambiar de cuenta» (switch account) | `prompt=select_account` | Janua shows its account chooser over the sessions it already holds |
| «Entrar como otra persona» (sign in as someone else) | `prompt=login` | Forces a fresh credential prompt and adds that account |
| Sign out | RP-initiated logout at Janua's end-session endpoint | Ends the fronted session at Janua, not only the local cookie |

- **Staff consoles** (for example the Nauta cockpit and the Enclii consoles) get all three.
- **Client portals** get only «Entrar como otra persona» and sign-out — no account chooser,
  so one client's portal never lists another person's accounts.
- **Client deployments MADFAM operates** follow their contract where it sets a different
  rule.

Live references: `admin.enclii.dev` and `app.enclii.dev` (switching live since 2026-09-21).
The Janua side needs no change — `prompt` handling shipped in janua on 2026-09-21.

### 10. Agent surface — an MCP equivalent per service API

*Direction set 2026-09-22 (ecosystem priority P1); the Janua pilot merged and was promoted to
production on 2026-09-22. This is a pilot, not yet a universal convention — most services have
no MCP surface as of 2026-09-23.*

Every service's API gets a **Model Context Protocol (MCP) equivalent** so any MCP-speaking agent
can use it without a hand-rolled HTTP client. The principles:

1. **Generated from the service's own API schema** (its OpenAPI document), with one purpose-
   named, typed tool per endpoint — never a generic `call(method, path, body)`. A service whose
   API is not OpenAPI-described (for example tRPC) adds an OpenAPI adapter first.
2. **One estate generator**, not one per service; where it lives is decided when the second
   service adopts it.
3. **Same authorization boundary.** An MCP tool authenticates and authorizes exactly as the
   HTTP endpoint does — the pilot calls the service's own HTTP endpoint — so it can never be a
   back door around a gate.
4. **Drift-guarded.** A per-service coverage test fails when a declared endpoint has neither a
   tool nor a written exemption.
5. **Read-only tools first.** Destructive and credentialed operations keep their operator gates;
   an agent prepares, an operator fires.

Pilot: Janua's transactional-email surface as generated MCP tools (janua, 2026-09-22).

### Other public-safe contract surfaces

- **Cross-service event bus.** Services exchange lifecycle events over a shared bus (domain
  streams, per-service consumer groups, dead-letter queues). The event-schema registry is
  governed privately; the event *shapes* used by public code live in `@madfam/types`.
- **Payment-method vocabulary.** Dhanam and Karafiel share a versioned payment-method /
  settlement-rail vocabulary and its SAT `c_FormaPago` mapping. Canonical copy governed in
  `internal-devops`; each consuming repo vendors a byte-identical copy enforced by contract tests.

---

## 🏰 V. Repo and licensing strategy

> *"Give away the roads, toll the destinations."*

The strategy is: infrastructure and standards open so the ecosystem has something real to
adopt; the market-gap intelligence and revenue engines closed.

The table below reports what the LICENSE file in each working tree actually says,
re-checked 2026-08-24. Where it and
[`docs/LICENSING_STRATEGY.md`](docs/LICENSING_STRATEGY.md) disagree, the LICENSE
file wins, per that document's own rule:

| Repo | LICENSE file says |
|---|---|
| `enclii`, `janua` | AGPL-3.0 (`enclii` additionally carries `COMMERCIAL_LICENSE.md` — dual-licensed) |
| `geom-core` | Apache-2.0 *(LICENSE, `package.json` and `pyproject.toml` all agree; the README badge was corrected to Apache 2.0 on 2026-07-03, so the older MIT-badge contradiction is closed)* |
| `bloom-scroll` (and the retired, archived `sim4d`) | MPL-2.0 |
| `avala`, `forgesight`, `dhanam`, `karafiel`, `tezca`, `phynd-crm`, `selva-office`, `yantra4d`, `fashion-cabinet` | AGPL-3.0 |
| `digifab-quoting` (Cotiza), `coforma-studio` | Proprietary, all rights reserved |
| `voxa` | Apache-2.0 |
| `coupler` | AGPL-3.0 |
| `meridian`, `dhanam-core` | AGPL-3.0 *(per registry / repo record)* |
| `solarpunk-foundry` (this repo) | MIT |

The Yantra4D Commons class is CERN-OHL-W-2.0. The 2026-07-04 org-wide audit found roughly
ten active repos with **no LICENSE file at all**, `custom-msh`'s LICENSE file is a saved HTML
404 page, and `ultimate-box` / `multiboard` / `keyv2` / `stemfie` / `julia-vase` carry
license contradictions. Licensing compliance across the org is **an open gap**, not a
finished matrix.

---

## 🗺️ VI. Where the ecosystem actually stands

> **This section is dated and deliberately unflattering.** The last whole-funnel assessment
> is still the **2026-07-16 internal launch-readiness audit** (verdict NO-GO, six of eight
> funnel hops RED). But its central fact has since been **overtaken by a dated event**:
>
> **On 2026-08-02 the funnel completed end to end for the first time.** A real, live-mode
> card charge on Dhanam (a product subscription) produced a real SAT-stamped CFDI through
> Karafiel, `billing_events` rows from a clean zero baseline, and the entitlement behind it —
> verified by the internal post-charge verifier and recorded permanently in
> `internal-devops/runbooks/` (2026-08-03 evidence record). `billing_events = 0` is no
> longer true. One completed charge is a threshold, not traction — but it is the threshold
> this section spent months reporting as unmet.

Status, with the honest date on each:

- **Commercial loop.** First live charge + CFDI + entitlement completed 2026-08-02 (above).
  A **fractional-CTO services line (Nauta)** is operating: public front door `nauta.quest`,
  auth-gated staff cockpit `app.nauta.quest` and auth-gated client workspaces (front door and
  cockpit probed 200 on 2026-09-23). The 2026-07-16 audit's sixteen blockers
  are tracked privately; this document does not claim how many remain closed.
- **Routes.** Every platform route in §II was re-probed on **2026-08-24** for the private
  domain map refresh. Live and answering: the full Enclii/Janua/Dhanam/Tezca/Yantra4D/
  Forgesight/Karafiel/Avala/Rondelio/Selva/BlueprintTube/Cotiza/Coforma/Pravara/Fortuna-web
  families, plus Fashion Cabinet, Kalya, Acervo, Nauta, Voxa, eido, and 3 of 4 meridian
  surfaces. **Found down that day:** `api.fortuna.tube` (502 on 2026-08-24; **healthy
  2026-09-23**), `meridian-api` (502), and the madfam-site CMS host (404) — recorded as gaps
  in the private map, not papered over. Forgesight has since moved to `forgesight.app`
  (§II).
- **Foundation depth.** The 2026-08-14 internal sovereign-pivot audit direction: the house
  topology (bare-metal k3s, single Cloudflare Tunnel) extends toward **single-tenant,
  client-owned clusters** for client-sovereign deployments; the provisioning template is the
  tracked gap. Fleet-wide CVE gating (Trivy) landed 2026-08-21 (§IV.6).
- **Intelligence depth.** Route-live is not content-healthy: the 2026-07-16 BloomScroll
  remediation (OWID connector broken; 5 of 6 content types real) still stands as the newest
  depth check recorded here. Fortuna's API answered 502 on 2026-08-24; it was healthy again
  on 2026-09-23 (`/health` 200).
- **Engines.** `geom-core`'s mesh-analysis core is real, but neither the npm nor the PyPI
  artefact is published yet and its CI cannot build them, so nothing consumes it today.
  **Sim4D is retired** (repo archived by 2026-08-07; retired 2026-08-30) — parametric
  design consolidated into Yantra4D. **Commons topology (since 2026-09-05):** two public
  commons repos — `solid-hyperobjects` (every Yantra4D cartridge, with the satellites' full
  history absorbed; CERN-OHL-W-2.0) and `soft-hyperobjects` (Fashion Cabinet's pattern
  cartridges) — plus the public `hyperobjects-spec` conformance keystone. The **36 former
  satellite repos were archived on 2026-09-05**; each README carries a redirect banner.
- **Frontier.** Galvana still has no repo; `electrochem-sim` recorded stale since 2025-11.
- **Horizontal integration.** Selva cutover complete (2026-07-01); inference gateway live
  (`/health` 200 re-probed 2026-08-24). The routecraft payment-attribution fan-out remains
  as recorded in §IV.4 — the 2026-08-02 charge ran Dhanam's own PSP path instead, which is
  the ratified direction.

Strategic detail — catalog audits, competitor benchmarking, launch-wedge selection, rotation
schedules, the blocker ledger — lives in the private `internal-devops` repo.

---

## 🛠️ VII. Running the ecosystem locally

*Verified against the enclii CLI source and this repo's compose files on 2026-07-25.*

### Preferred path — the Enclii local CLI

```bash
enclii local up         # starts shared infra, then Janua + Enclii
enclii local infra      # shared infra only: PostgreSQL, Redis, MinIO, MailHog
enclii local status
enclii local logs [service]
enclii local down
```

Two corrections to earlier editions of this doc, both checked in
`enclii/packages/cli/internal/cmd/local.go`:

- `enclii local up` with **no arguments starts Janua and Enclii only**, not "all services".
  Pass service names to start more.
- `enclii local infra` starts **PostgreSQL, Redis, MinIO and MailHog**. It does **not**
  include Verdaccio — a claim that appeared in an earlier version of `AGENTS.md`.

The CLI drives `solarpunk-foundry/ops/local/docker-compose.shared.yml` on the Docker network
`madfam-shared-network`. That is the canonical local stack.

### Fallback — the legacy `madfam` script

```bash
cd ~/labspace
./madfam start   # core: janua, forgesight, digifab-quoting, madfam-site
./madfam full    # 8 declared services (see caveat)
./madfam status
./madfam logs janua
./madfam stop    # --clean to wipe volumes
```

`./madfam` is a symlink to `solarpunk-foundry/ops/bin/madfam.sh`. **`full` declares 8
services** (the script's four service arrays, 2026-09-23): `janua`, `forgesight`,
`digifab-quoting`, `madfam-site`, `primavera3d`, `dhanam`, `fortuna`, `electrochem-sim`. The
retired `sim4d` and the nonexistent `madfam` repo were removed on 2026-09-23.
`electrochem-sim` has no checkout under `~/labspace`, so `full` cannot start it.

### Shared infrastructure (from `ops/local/docker-compose.shared.yml`)

| Service | Host port |
|---|---|
| PostgreSQL | 5432 |
| Redis | 6379 |
| MinIO | 9000 (API) / 9001 (console) |
| MailHog | 1025 (SMTP) / 8025 (UI) |

Databases created by `ops/local/init-databases.sql`: `janua_dev`, `enclii_dev`,
`forgesight_dev`, `fortuna_dev`, `cotiza_dev`, `avala_dev`, `dhanam_dev`, `forj_dev`
(`sim4d_dev` removed 2026-09-23). The older `ops/db/init-shared-dbs.sql` (`*_db`-suffixed
names) was deleted on 2026-09-23 with the other HISTORICAL `ops/` trees (`ops/docker`,
`ops/env`, `ops/k8s`, `ops/scripts`); if an older doc quotes a `*_db` name, it is stale.

### Known-broken local scaffolding (do not trust it yet)

The **root `docker-compose.yml`** is not currently usable and is not the canonical path:
its `janua` service targets a `development` stage that does not exist in
`janua/apps/api/Dockerfile` (which defines only `builder` and `runner`, both Python), and
its `enclii-api` service points at `enclii/Dockerfile`, which does not exist — Enclii's
Dockerfiles are per app under `enclii/apps/*/Dockerfile`. It also declares the network
`madfam-network`, while the canonical stack uses `madfam-shared-network`. Use `enclii local
up`. *(Checked 2026-07-25.)*

### Ports

The ecosystem-wide 4xxx/5xxx port scheme is **aspirational**. Do not read a port out of any
document and assume it is what a service listens on — read
[`docs/PORT_ALLOCATION.md`](docs/PORT_ALLOCATION.md), which is honest about how few services
follow the scheme, and then check the owning repo's `enclii.yaml`.

In production, hostname routing makes container ports invisible to callers — but they are
**not** irrelevant: the Enclii control plane generates NetworkPolicies from `enclii.yaml`'s
`network.services[].port` and applies them via the K8s API. If that declared number does not
intersect the pod's actual `containerPort`, the CNI drops the traffic silently, and it
presents as a rendering or timeout bug rather than a network one.

---

## 📦 VIII. Shared packages (`@madfam/*`)

**Seventeen** packages under `packages/`, plus **one tombstone**. `ls packages | wc -l` returns
**18**: the seventeen below and retired `ui/`. Versions re-read 2026-09-23; `@madfam/product-telemetry`
added 2026-11-12 and `@madfam/scene-tier` 2026-12-18 (both unpublished). **Registry of record
(owner ruling 2026-09-23):** `@madfam/core` publishes to the **public npmjs registry**; the
rest publish to the private `npm.madfam.io` Verdaccio registry. Each package's
`publishConfig.registry` decides, and `.github/workflows/publish-package.yml` follows it.

| Package | Version | Purpose |
|---|---|---|
| `@madfam/core` | 0.2.0 | Brand, locales, currencies, event taxonomy, product registry, legal constants — decisions, not implementations. The product half is **generated** from the vendored registry projection (`packages/core/src/products/projection.public.json`, 2026-09-23), guarded by `scripts/check-product-projection.mjs` |
| `@madfam/analytics` | 0.1.1 | PostHog instrumentation + event-schema enforcement |
| `@madfam/auth-resilience` | 0.1.0 | Circuit breaker + retry for Janua calls |
| `@madfam/sentry` | 0.1.0 | Standardised Sentry init + context enrichment |
| `@madfam/logging` | 0.1.0 | Structured pino logger config |
| `@madfam/env` | 0.1.0 | Zod-validated env loading |
| `@madfam/constants` | 0.1.0 | Compile-time-safe shared enums |
| `@madfam/error-boundary` | 0.1.0 | Next.js route boundary components |
| `@madfam/types` | 0.1.0 | Cross-repo shared types (events, webhook schemas, attribution) |
| `@madfam/telemetry` | 0.1.0 | Shared OpenTelemetry tracing + W3C trace-context propagation |
| `@madfam/product-telemetry` | 0.1.0 | Privacy-first product telemetry: the `telemetry.event/v1` contract, browser client, same-origin route handler and gate handler. Not `@madfam/telemetry` (tracing) |
| `@madfam/webhook-attribution` | 0.1.0 | Signed payment-attribution HMAC sign/verify + idempotency — the §IV.4 contract, packaged |
| `@madfam/ecosystem-banner` | 0.3.0 | Dismissible ecosystem ticker for product landings ([`docs/ECOSYSTEM_BANNER.md`](docs/ECOSYSTEM_BANNER.md)). 0.3.0 is the source version (re-read 2026-11-26); it was not published as of the doc's 2026-10-11 check, and product landings still pin 0.1.x (Dhanam 0.1.3, Tezca 0.1.4) |
| `@madfam/scene-tier` | 0.1.0 | Which experience a device gets for a 3D scene (`still` / `lite` / `full`): an inline `<head>` bootstrap plus a demote-only WebGL2 probe, from Yantra4D's landing tier. Unpublished; vendorable without private npm |
| `@madfam/tsconfig` | 0.1.0 | Shared TypeScript baseline (`base`, `library`, `react-library`, `next`, `node`, `vite`) — every package here extends it |
| `@madfam/eslint-config` | 0.1.0 | Shared ESLint baseline (eslintrc shape, ESLint 8) — the root and every package extend it |
| `@madfam/prettier-config` | 0.1.0 | Shared Prettier baseline; the root `package.json` points `prettier` at it |

**Retired (2026-09-05, Wave 4.5):** `@madfam/ui` is a **tombstone** — `packages/ui/` keeps a
README and a `private: true` manifest recording the retirement, and no source, build or
publish path. It is not counted above. The UI system moved to the per-app "incubator" model
(`@dhanam/ui`); `scripts/publish-ui.sh` and `scripts/link-ecosystem.sh` moved to
[`scripts/archive/`](scripts/archive/README.md). Full record:
[`packages/ui/README.md`](packages/ui/README.md).

**Registry reality, 2026-09-23:** nothing from this repo has been published since
2026-07-17. On public npmjs, `@madfam/core` has `1.0.0` and `0.1.0` (both 2025-11-26), which
predate the generated registry — the 0.2.0 in this tree is the first version that carries
it. Banner `0.1.4` was published to `npm.madfam.io` on 2026-07-17 with the old hand-kept list.
**No publish happens until the private-registry credential rotation (operator row O1) is
done**; deprecating the old npmjs `@madfam/core` versions is also an operator action.
`packages/core/dist/` is build output and is no longer tracked in git (2026-09-23);
`prepublishOnly` builds it. Whether the other packages are present on `npm.madfam.io` is
unverified from this repo (the registry needs authentication to read).

**Scope map — `@madfam/*` packages built outside this repo** (manifests read 2026-09-23):

| Package | Source repo | Registry |
|---|---|---|
| `@madfam/janua-next` (0.3.0), `@madfam/forms-progress`, `@madfam/pendientes`, `@madfam/resultado` | `madfam-js` 🔒 | `npm.madfam.io` |
| `@madfam/pmf-widget` | `tulana` 🔒 | `npm.madfam.io` |
| `@madfam/migration-core`, `-loaders`, `-parity`, `-sources` | `migration-platform` 🔒 | `npm.madfam.io` |
| `@madfam/enclii-sdk` | `enclii` | none declared |
| `@madfam/geom-core` | `geom-core` | none declared; not published (§VI) |

This repo is the home of the seventeen packages above, not of the whole `@madfam` scope.

`@madfam/webhook-attribution` exists precisely so the §IV.4 signing contract is not
reimplemented per repo. As of the 2026-07-08 verification, **no repo had adopted it**;
Dhanam and routecraft each carry their own byte-identical implementation.

The three config packages (`@madfam/tsconfig`, `@madfam/eslint-config`,
`@madfam/prettier-config`) are **publishable-shaped and not published** as of 2026-09-05:
versioned, `private: false`, `files` and `publishConfig` set, each with a README. The foundry
adopts them itself first — every package extends the shared tsconfig and ESLint config, the
root points `prettier` at the shared Prettier config, and
`scripts/check-shared-configs.mjs` fails Package Quality if one stops. The CI contract a
consuming repo must run is [`templates/ci/README.md`](templates/ci/README.md)
§ "Consumer CI contract".

Publishing: `pnpm publish:all` → `scripts/publish-all-sdks.sh` publishes the per-platform
client SDKs from other repos, not this repo's `@madfam/*` set. The CI path is
`.github/workflows/publish-package.yml` (`workflow_dispatch`, with a `dry_run` input).
`scripts/publish-ui.sh` was retired with `@madfam/ui` on 2026-09-05.

---

## 🔒 IX. What this repo does NOT contain

This repo is public. It deliberately does not hold:

- Node hostnames, public IPs, hardware models or capacity figures, provider account numbers, costs, SSH targets, or the Cloudflare tunnel identifier → private `internal-devops`
- Actual secrets, API keys or Vault tokens, or Vault paths with retrieval detail → ExternalSecrets + Vault; literal secrets live nowhere
- Strategic, competitive or pricing intelligence → `internal-devops/ecosystem/`
- Ecosystem audits carrying revenue, customer or cost data → `internal-devops/audits/`
- Per-session remediation plans, cutover runbooks, rotation schedules, incident evidence trails → `internal-devops/runbooks/` and `internal-devops/incidents/`
- Raw break-glass `kubectl` / SSH procedures → `internal-devops`

If you have operator access, start at `internal-devops/README.md`. Otherwise, contact
`admin@madfam.io`. (Do **not** use any `@innovacionesmadfam.dev` address — that domain was
never owned; owner confirmation 2026-07-09.)

> **Exposure status, updated 2026-09-05.** The `infrastructure/` scrub that was "in flight"
> in the 2026-08-24 edition **landed on 2026-07-25**: the tree now carries historical banners
> and a removal ledger documenting what was deleted and why (including the tunnel identifier
> and admin roster), and a 2026-08-24 sweep of the working tree found no live credentials,
> internal IPs, or client identifiers. The scanner caveat that stood in the previous edition
> is **closed**: since 2026-09-04 `scripts/public-hygiene-check.sh` reads every tracked text
> file, carries a public-IPv4 class, and checks node identity — hostnames, node IPs and
> hardware SKUs — against a private pattern file supplied via `MADFAM_HYGIENE_PATTERNS`
> (§IX below). The hosting **provider name** was ruled public on 2026-09-05 and is not one of
> those private patterns; node hostnames, IP literals and server SKUs remain forbidden here.
> One caveat still stands: removing material from HEAD does **not** undo git history —
> **identifier rotation is an operator action and remains owed**, tracked in `internal-devops`.

---

## 🤝 X. Contributing

1. **One PR per concern.** Branch off `main`, target `main`. Never commit to `main` directly.
2. **Conventional commits** (`feat:`, `fix:`, `chore:`, `docs:`, …).
3. **No custom auth** — use Janua (§IV.1).
4. **No literal secrets** — ever.
5. **No data duplication** — query the §IV.7 owner.
6. **No undated status claims.** If you assert that something works, name the source and the
   date it was verified, and distinguish *verified* / *documented but unverified* /
   *aspirational*. [`docs/PORT_ALLOCATION.md`](docs/PORT_ALLOCATION.md) is the model.
7. **Update [`docs/PORT_ALLOCATION.md`](docs/PORT_ALLOCATION.md)** if your service claims a port.
8. **No marketing language.** No superlatives, no invented metrics, no adoption numbers.

CI on this repo runs documentation lint, package quality, a production-readiness ratchet,
public-hygiene scanning and repository hygiene (`.github/workflows/`). Since 2026-09-04 the
public-hygiene scanner reads **every tracked text file** (not just `.md` / `.mdx` / `.txt`),
flags public IPv4 literals, and checks node identity against a private pattern file passed
through `MADFAM_HYGIENE_PATTERNS`. That file lives outside this repo, so when it is not
readable the class is skipped and the run ends with `classes_skipped=1` — read that line, and
treat a green run with a skipped class as unchecked, not clean. Passing CI is still not proof
a change is boundary-clean; human review against §IX is the control that matters. Coverage
detail: [`docs/PUBLIC_REPO_BOUNDARY.md`](docs/PUBLIC_REPO_BOUNDARY.md).

---

## 🏛️ XI. License and attribution

This repo is MIT (`LICENSE`, `package.json`). Individual packages declare their own license
in `packages/*/package.json`. Non-code docs (this README, `docs/*.md`) are CC-BY-SA 4.0
unless otherwise noted.

Predecessor brand: **Aureo Labs** (`aureolabs.dev`), retired 2026-04-17; the `aureo-labs`
repo is public and archived (2026-04-08). `aureo.studio` is held for brand protection; it
does **not** redirect anywhere — on 2026-09-23 it served a registrar parking page.

---

> *"The best way to predict the future is to manufacture it."*
>
> **MADFAM** — Technology that gives back more than it takes. *From bits to atoms.*

## Repository boundary note

This repository is public (Lane B). Live secrets, node identity, IPs, hardware and capacity
figures, cost ledgers, incident internals, and production break-glass material belong in the
private `internal-devops` repository or in Vault/ExternalSecrets — never here. Canonical
policy: `internal-devops/docs/repo-boundary-contract.md` (last updated 2026-09-04).
Public-repo checklist: [`docs/PUBLIC_REPO_BOUNDARY.md`](docs/PUBLIC_REPO_BOUNDARY.md).
