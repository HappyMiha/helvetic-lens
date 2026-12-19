# Shared product navigation and native identity

## Five-product catalogue · MV2-002 and MV2-024

Status **deployed on all five origins**. Human language and accessibility
review remain open. The historical release below documents an earlier catalogue.

| Product | Initial catalogue release | Evidence on 19 December 2026 |
|---|---|---|
| Monitoring | e2314d3913a0 | Release succeeded, healthy Web and API, public navigation bundle contains all four external destinations |
| Pharma | ea46acd6fb5b | [Checks](https://github.com/HappyMiha/helveticlens-pharma/actions/runs/50500656248), Sites 115, /guide |
| Legal | 6ece58d84607 | [Checks](https://github.com/HappyMiha/helveticlens-legal/actions/runs/50500652282), Sites 115, /guide |
| Legal Feed | 61ea4b7c2a82 | [Checks](https://github.com/HappyMiha/legal-feed/actions/runs/50500659728), Sites 16, / |
| Finance | c833d3540e80 | Only the public site container was rebuilt, / |

Each client URL returned HTTP 200 with its own non-link current item and four
fixed public links with no-referrer. Monitoring was verified from the served
client bundle and local rendering without accessing a private workspace.

[packages/catalog](../packages/catalog) is the source for Monitoring
(`platform`), Pharma, Legal, Finance and Legal Feed. Catalogue 1.1.0 points
Monitoring at https://helveticlens.ch/today so the root can serve the public
directory. See the [rollout sequence](PLATFORM_ROADMAP.md). Legal Feed is a distinct destination with its
own account. Finance opens the public website, leaving the offline ledger
and the corporate installation untouched. These IDs describe navigation,
not API permissions, dossier kinds or SSO support.

### Updating a product

1. Edit [index.ts](../packages/catalog/index.ts) for IDs, public URLs, names
   and five translations. Update the explicit URL expectations in the Core
   and product tests when changing destinations. Version the source package
   with the change. [react.tsx](../packages/catalog/react.tsx) and
   [navigation.css](../packages/catalog/navigation.css) own the shared view.
2. Use Node 24 from helvetic-lens with the other repositories checked out
   alongside it. Run `npm run catalog:sync`, review each diff, then run
   `npm run catalog:check`. To update or check just one checkout, append
   `-- helveticlens-legal`, `-- helveticlens-pharma`, `-- legal-feed` or
   `-- helveticlens-finance`. Check mode exits nonzero on drift and never writes.
3. The Core web app imports the package source directly. Each other React
   app checks in the same source under `vendor/catalog` and supplies React
   and lucide-react. Import the CSS once in the layout. Pass the current ID
   and translated copy to ProductDestinations. Keep overrides in the host.
   Finance checks in the generated HTML between the catalogue markers.
   Its existing language selector updates the labels, including the rm alias.
4. Run `node --test scripts/product-navigation.test.mjs`, the Core build and
   typecheck, each client's own checks and a Finance language switch. Release
   each verified snapshot independently. Roll back a client by restoring its
   previous complete snapshot. No live catalogue endpoint, npm registry
   publication or sibling checkout is required during application builds.

### Acceptance

Local checks covered one current non-link, four distinct public links with
new-tab and no-referrer attributes, all 25 product/language combinations,
and snapshot parity. The Core build and typecheck and both dossier client
test suites passed on Linux. Both dossier clients passed lint, typecheck and
build on Windows. Legal Feed passed typecheck, build, landing-page rendering
in four locales and delivery tests. Its existing lint errors remain in the
authentication, feed limits and landing pages. Offline Chrome checks on the
Finance site covered all five languages at 320 and 1280 pixels.

## Historical release 1.22

Status: DONE — scoped visual continuation / release 1.22, with local and exact
production acceptance. Scope,
dependencies, readiness and acceptance were recorded before implementation in
BACKLOG_MONITORING_V2.md under MV2-002/024. Both parent tasks and the full dynamic
and visual specifications remain IN PROGRESS.

## User outcome

Pharma and Loyer now expose the same product destinations in their workspace
sidebar, global Ask / Search and guide. Anonymous readers of public dossiers can
reach the same links through the global command surface without registering.
The native Monitoring platform exposes them in its desktop navigation and mobile
drawer. The current product is identified as a non-navigating current location.
Other products open in a new tab, preserving the current dossier and unsaved work.

The only destinations are https://pharma.helveticlens.ch/,
https://loyer.helveticlens.ch/ and https://helveticlens.ch/. Plain anchor links carry
no query, dossier ID, return URL, identity, token or private context. They use
noopener, noreferrer and an explicit no-referrer policy. No opener window is
retained. There is no automatic navigation, prefetch, sign-in, provider request,
permission grant or publication. Destination authentication remains authoritative.
These links do not merge product data, change organizations or share a dossier.

## Brandbook continuation

The native wordmark/favicons use the geometric H instead of the older magnifier.
The existing sidebar gains Carbon/Obsidian/Frost, a structural 30px glass layer
with an opaque fallback, readable current navigation, keyboard focus and quiet
boundaries. The surrounding native reading canvas is neutral light with a 1440px
regular content limit; existing wide comparison layouts retain their space.
All nine Monitoring destinations remain in the same desktop/mobile navigation,
including directions whose source access is not ready. Administrative controls,
workspace switching, unsaved-form guards and sign-out are unchanged.

Both product clients keep their current light/dark/system preference and Lens
behavior. New destination blocks use existing semantic tokens and 44px targets,
with no animation. Native navigation supports forced colors and reduced motion.
Source reading, legacy native page bodies and their remaining complete dark/light
migration are separate work. This release does not assert a complete native
visual migration or human visual acceptance.

## Validation and production boundary

The fixed-origin/current-location component and copy are shared across all three
applications. Actual React rendering checks verify both external destinations,
new-tab/opener/referrer semantics and absence of injected private context for
all current-product choices. Native English/German/French/Italian/Romansh strings
cover current location, destination meaning and the new-tab behavior; independent
language review remains open.

Local checks pass: 359 native frontend cases across the existing shell, resource,
report, help and graph gates plus the new rendering contracts; localization and
strict native types; 121 tests, lint and strict types in each product. Native and
both portable production builds complete. The exact API code and database schema
are unchanged. The Monitoring backlog smoke gate passes. Source/asset integrity, protected provider-value scanning and exact production
acceptance pass within the boundary below.

Eleven authored navigation palette pairs meet the 4.5:1 normal-text threshold;
minimum 5.06:1. The glass calculation uses 94% Obsidian over the light canvas.
[Contrast receipt](product-evaluations/2026-09-28-navigation-contrast.json).
This is a token calculation, not browser-computed whole-page certification.
No browser preview, screenshot, interaction QA, human visual/language sign-off,
private production records, outgoing messages or paid provider calls are used.

The twenty-step dynamic dossier Definition of Done was reviewed against the
completed scoped investigation, contribution, team/guest, living-public,
evolution, monitoring and retrieval releases. This navigation work changes none
of their authority or research contracts and does not replace the remaining
combined acceptance or independent professional-quality work.

## Exact production acceptance — 28 September 2026

Native functional `747df306ea17e284a8c389dbe7957e3d5fa52240` activated at
04:12:40 UTC. The immutable web image is healthy; all 37 selected compiled
navigation/identity/style assets match the actual bytes served over HTTPS.
Forty native HTTP checks include those assets, public login/Monitoring entries
and a favicon identical to the reviewed H source. Compiled navigation retains
all nine direction routes, five locale contracts and fixed destination links.
Read-only native verification also matches 57 existing backend modules, migration
06d495bef125, the retained source/access schemas, four API/worker/scheduler
runtimes, five scheduler modules and both healthy local model services.

Both existing public Sites published version 25 from exact validated commits and
archives: Pharma `04d3e746417d516405c127470c81154b769470e5`, Loyer
`c2a0041d8b405693efb971654b2e7e67866e886b`. Each custom origin passed 121 HTTP,
auth, gateway, guide and navigation checks plus 47 exact JS/CSS asset hashes.
Actual guide markup identifies the current product, links only to the two other
fixed public origins and preserves new-tab/opener/referrer attributes. Exact
client GitHub CI runs 36376371457 and 36376372701 passed.

The three actual protected provider values are absent from 5,363 native source/
runtime-build files and 334 source/build files per client. No model/API changes,
private records, browser interaction or human visual/language acceptance are
implied. Broader native page migration and full product specifications remain
IN PROGRESS. [Sanitized release receipt](product-releases/2026-09-28-1.22.0.json).
