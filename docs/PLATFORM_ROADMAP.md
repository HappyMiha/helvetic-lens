# Helvetic Lens platform roadmap

This tracks work across the five repositories. The detailed Monitoring queue
remains in [the active backlog](../BACKLOG_MONITORING_V2.md).

| Stage | Scope | State | Exit condition |
|---|---|---|---|
| 0 | Audit | Complete | Identify shared ownership, separate identity stores and duplicate clients |
| 1 | Product catalogue | Live | [Five production origins verified](PRODUCT_NAVIGATION.md) |
| 2 | Company homepage | In progress | Public root, five product links, preserved Today bookmarks and login flows |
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

### Local acceptance for the parallel routes

Chrome rendered /company at 320, 768 and 1366 pixels in all five supported
languages with five destinations and no horizontal overflow. With a synthetic
anonymous session, Monitoring led to /login?next=%2Ftoday. With an isolated
authenticated fixture, changing the period from both / and /today preserved
the unread filter and dropped the stale cursor. The guide test checks that
Today shares its help entry with the legacy feed and remains distinct from
Monitoring Centre. These tests did not access production accounts.
