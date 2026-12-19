# Helvetic Lens platform roadmap

This tracks work across the five repositories. The detailed Monitoring queue
remains in [the active backlog](../BACKLOG_MONITORING_V2.md).

| Stage | Scope | State | Exit condition |
|---|---|---|---|
| 0 | Audit | Complete | Identify shared ownership, separate identity stores and duplicate clients |
| 1 | Product catalogue | Live | [Five production origins verified](PRODUCT_NAVIGATION.md) |
| 2 | Company homepage | Implemented | Verify the public root, five product links, preserved Today bookmarks and login flows on each deployment |
| 3 | Single sign-on | Planned | One sign-in, independent workspace context, verified revocation and logout |
| 4 | Design system | Planned | Shared tokens, accessible controls and themes across the supported clients |
| 5 | Legal and Pharma | Planned | Shared dossier code with tested product configurations and independent releases |
| 6 | Legal Feed | Planned | Explicit account linking, private profile boundaries and deduplicated delivery |
| 7 | Finance | Planned | Optional corporate identity mapping with local roles, audit and offline access preserved |

## Stage 2 release sequence

1. Add /today alongside the existing root feed and expose the public product
   page at /company. Use catalogue data and public copy only. Keep /monitoring
   for Monitoring Centre and preserve all nine Monitoring sections.
2. Verify both pages on the live host. Update the platform destination in
   the catalogue to https://helveticlens.ch/today and roll out the four client
   snapshots. Confirm the served links before switching the root.
3. Serve the company page at / and redirect legacy feed filters, pagination,
   event links and notification anchors to /today. Check invitations, password
   reset, onboarding, mobile navigation and entry from all four clients.
   Roll back by restoring the root feed while keeping /today available.

No step changes session sharing, data permissions, source coverage or the
retired Monitoring and Loyer subdomains.

### Root routing

The parallel route release 00ae4783ac77 succeeded on HappySnowman. Before the
root change, /company, /today and /api/health returned HTTP 200. All four
client origins then served the /today link with a no-referrer policy.

| Origin | Catalogue 1.1.0 | Deployment |
|---|---|---|
| [Legal](https://legal.helveticlens.ch/guide) | [03e5942](https://github.com/HappyMiha/helveticlens-legal/actions/runs/50517607343) | Sites 116 |
| [Pharma](https://pharma.helveticlens.ch/guide) | [c065b76](https://github.com/HappyMiha/helveticlens-pharma/actions/runs/50517612490) | Sites 116 |
| [Legal Feed](https://legalfeed.helveticlens.ch/) | [32589d6](https://github.com/HappyMiha/legal-feed/actions/runs/50517616123) | Sites 17 |
| [Finance](https://finance.helveticlens.ch/) | [ed4cc5d](https://github.com/HappyMiha/helveticlens-finance/commit/ed4cc5de9f25766be73e5476110cf4f0a1479d4b) | Static site container |

The public directory is served at / and /company. The platform ID stays
`platform`, with the destination /today in catalogue 1.1.0. Old root links
with event, period, state, cursor or limit open /today. Tracking parameters
alone keep the visitor on the public page. The browser handles #legal-feed
because fragments are never sent to the web server. On a sign-in round trip
the browser retains the filter suffix in a fragment. The return path is
always rebuilt from the five feed fields and the known anchor.

The release tests used synthetic sessions in Chrome to exercise an old event
link with filters, cursor and anchor through sign-in, a bare anchor, an
invitation, the password-reset form, onboarding, mobile Today navigation and
the separate Monitoring Centre. No production password or account was changed.
The shared page guide remains in English. The directory supports five locales.

### Local acceptance for the parallel routes

Chrome rendered /company at 320, 768 and 1366 pixels in all five supported
languages with five destinations and no horizontal overflow. With a synthetic
anonymous session, Monitoring led to /login?next=%2Ftoday. With an isolated
authenticated fixture, changing the period from both / and /today preserved
the unread filter and dropped the stale cursor. The guide test checks that
Today shares its help entry with the legacy feed and remains distinct from
Monitoring Centre. These tests did not access production accounts.
