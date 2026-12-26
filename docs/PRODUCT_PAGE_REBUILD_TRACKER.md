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
