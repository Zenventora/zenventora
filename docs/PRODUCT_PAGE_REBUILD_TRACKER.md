# Product Page Rebuild Tracker

Source standards:
- `docs/PRODUCT_WEBSITE_GUIDELINES.md`
- `docs/PRODUCT_CAPABILITY_REGISTER.md`

Rule: Work one page at a time. A page is not complete until HTML, Markdown, visuals, metadata, structured data, internal links, mobile QA and verification status are reviewed together. Do not mark browser QA complete without an actual browser/device inspection.

## eMenu
| Page | Content/structure | Visuals | SEO/AEO/Markdown | Responsive QA | Status |
|---|---|---|---|---|---|
| Product home | Existing detailed sections reviewed; requires full visual/product-screen audit | Context photo exists; genuine app captures pending | Existing metadata/schema reviewed | Pending | In review |
| Features | Feature groups and boundaries reviewed | Generic preview panel; genuine app captures pending | Markdown companion reviewed | Pending | In review |
| Pricing | Free/Standard details reviewed; verify current pricing source before changes | Plan comparison visual | Metadata and Markdown reviewed | Pending | In review |
| How it works | Existing workflow copy reviewed | Real workflow screenshots pending | Markdown AEO summary present | Pending | In review |
| Use cases | Expanded with five business scenarios, two workflow paths, product boundaries and FAQs | Contextual business photography; explicitly not product UI | Updated title/description, WebPage/FAQ schema retained, Markdown rewritten | Pending | Content and page structure updated |
| Resources | Thin guide hub; must become substantive articles before indexation | Editorial visuals pending | Remains noindex,follow and excluded from sitemap | Pending | Needs expansion |
| Demo | Form content and fields need live validation | Product context visual pending | Markdown exists | Pending | Needs form QA |
| Signup | Preserve authentication handoff; visual/UX review only | N/A | Metadata and Markdown review | Pending | Needs QA |

## SiteRadar
| Page | Status |
|---|---|
| Product home | Pending full application-source and page audit |
| Features | Pending |
| Pricing | Pending entitlement verification |
| How it works | Pending |
| Use cases | Pending |
| Resources | Pending substantive guides |
| Demo | Pending form verification |
| Signup | Preserve auth flow; pending QA |

## POS
| Page | Status |
|---|---|
| Product home | Pending full page and genuine app-screen audit |
| Features | Pending Retail/Restaurant workflow storyboard |
| Pricing | Pending source-of-truth plan and availability audit |
| How it works | Pending separate Retail and Restaurant flows |
| Use cases | Pending role/business scenarios |
| Resources | Pending substantive guides |
| Demo | Pending live demo/form status |
| Signup | Preserve current availability/auth flow; pending QA |
| Retail | Pending |
| Restaurant | Pending |

## Current verified checkpoint
- eMenu Use Cases HTML and Markdown updated on `main`.
- The page distinguishes five business contexts and the two supported menu workflows.
- Contextual Unsplash business photography is labelled as illustrative photography, not product UI.
- Product capability boundaries explicitly exclude ordering, payments, POS billing, inventory and delivery dispatch.
- Shared card typography guardrail is present in `product-pages.css`.
- Visual browser/device QA has not yet been performed.

## Rebuild batch 2026-12-26 (branch: feat/product-site-rebuild-20261226)

Completed content/structure updates in this branch:
- eMenu: `usecases.html/.md`, `howitworks.html/.md`, `resources.html/.md`, `features.html/.md` (feature workflow map added). Existing product home and pricing content reviewed; further page-specific visual/SEO audit remains.
- SiteRadar: `usecases.html/.md`, `howitworks.html/.md`, `resources.html/.md`, `features.html/.md` (feature workflow map added). Existing home and pricing content reviewed; further page-specific visual/SEO audit remains.
- POS: `usecases.html/.md`, `howitworks.html/.md`, `resources.html/.md`, `features.html/.md` (feature workflow map added), `retail.html/.md`, `restaurant.html/.md`. Existing home and pricing content reviewed; further page-specific visual/SEO audit remains.
- Shared typography cache version refreshed on all product pages so card heading guardrails are loaded consistently.

Visual integrity:
- Contextual business photography is used only as illustrative environment imagery and explicitly captioned as not being product UI.
- Feature-page workflow maps are conceptual diagrams, not live screenshots.
- Genuine product application screenshots remain outstanding because the active eMenu and SiteRadar app interfaces were not accessible through the connected browser in this session, and no verified screenshot assets were found in the marketing repository.
- POS source/spec and plan mapping were reviewed. eMenu app source and SiteRadar active application source still need direct verification before expanding capability claims.
- Resources hubs remain noindex; do not add them to sitemap until finished editorial guide pages are independently reviewed.

QA status:
- HTML/Markdown files were updated together for the pages listed above.
- Static source checks are pending.
- Browser/device QA at 360, 390, 430, 768, 1024 and 1440px is pending.
- Live forms, auth handoff, product screenshots and deployed visual QA are pending.
- Do not merge or deploy until automated checks and manual review are complete.


## CI follow-up
- First draft PR parity run identified missing HTML headings in Markdown companions. Visible heading lists have been added to the affected Markdown files; a fresh parity run is required to confirm the fix.
- The current batch is still draft and not approved for merge/deployment. Browser QA and genuine app screenshots remain outstanding.

## Sitemap architecture update — 2026-12-26

Implemented a root sitemap index with direct references to four standalone URL-set sitemaps:
- `/sitemap-main.xml` — corporate/general ZenVentora pages.
- `/sitemap-emenu.xml` — indexable eMenu pages.
- `/sitemap-pos.xml` — indexable POS pages, including Retail and Restaurant.
- `/sitemap-siteradar.xml` — indexable SiteRadar pages.

The root `/sitemap.xml` is now a `sitemapindex`, not a `urlset`. It references individual sitemap files directly (no nested sitemap indexes). All `loc` values are absolute HTTPS canonical URLs on zenventora.in.

Excluded intentionally from product URL sets:
- Signup pages (`noindex,follow`).
- Product Resources hubs (`noindex,follow` until complete editorial guides are ready for indexing).
- POS demo page (`noindex,follow`).
- Duplicate, query-string and non-canonical URLs.

`robots.txt` already references `https://zenventora.in/sitemap.xml`, so the root index remains the single discovery entry point. Per-URL `lastmod` values reflect the known content update dates; no `changefreq` or `priority` fields are added.

Sitemap links:
- https://zenventora.in/sitemap.xml
- https://zenventora.in/sitemap-main.xml
- https://zenventora.in/sitemap-emenu.xml
- https://zenventora.in/sitemap-pos.xml
- https://zenventora.in/sitemap-siteradar.xml
