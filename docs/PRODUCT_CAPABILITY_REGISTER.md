# ZenVentora Product Capability Register

Version: 1.0
Last reviewed: 2026-12-26
Purpose: Source-of-truth for product marketing claims. Read together with PRODUCT_WEBSITE_GUIDELINES.md.

## Evidence policy

A feature may be marketed as released only when the current application implementation and relevant workflow are inspected and verified. This register separates documented capability from release verification. A feature described in an existing marketing page or old conversation is not, by itself, proof that the current production app supports it.

Status meanings:
- **Implementation-documented**: present in current product specification or source code reviewed.
- **Marketing-documented / app verification pending**: currently described on the marketing site or prior product handover, but current app source/runtime was not fully inspected in this review.
- **Not included / do not claim**: explicitly outside the current product scope.
- **Pending verification**: needs source, entitlement or end-to-end confirmation before public claims are expanded.

---

## 1. eMenu

### Product definition
A browser-based digital menu for restaurants, cafés, hotels and food businesses. Customers scan a permanent QR code and view the current menu in their phone browser.

### Documented capabilities (marketing-documented; application verification pending)
- Business profile: business name, location, tagline, phone, WhatsApp and supported social details.
- Item-based menu editor with categories and items.
- Item details: name, price, description, image, type and badge.
- Item/day availability and Today’s Menu.
- Menu templates, light/dark customer presentation and customer preview.
- Permanent QR code that continues to point to the live menu as content changes.
- Separate uploaded-menu mode for existing menu files/images.
- Uploaded files can be removed, replaced or added. Documented constraints: PNG/JPG/WebP, up to 20 images per menu, 15MB per image.
- Voice-assisted item entry was previously documented for supported browsers; verify current implementation before promoting.
- Free and Standard plan model. Existing public copy documents Free with up to five menu changes/month and Standard with unlimited changes after a 30-day trial; ₹99/month or ₹990/year in India and $1/month or $10/year elsewhere. Reconfirm against the live pricing JSON before editing prices or entitlements.

### Explicit exclusions / avoid claims
- Do not claim payment processing, online ordering, POS billing, inventory management, table ordering or customer checkout unless separately implemented and verified.
- Uploaded-file mode is distinct from item-based editor mode; do not claim template selection, item-level availability or Today’s Menu controls for uploaded-file mode unless the app now supports them.

### Required screenshot storyboard
1. Business workspace/dashboard.
2. Item-based menu editor showing categories and item details.
3. Availability / Today’s Menu controls.
4. Template selection and customer preview.
5. Actual customer-facing mobile menu.
6. Permanent QR code management/share view.
7. Uploaded-menu flow, clearly distinguished from item-based editor.
8. Mobile view of the customer menu and workspace.

### Current verification gap
The current eMenu application repository/source was not successfully located/read in this pass. The feature list above is based on existing public Markdown/page content and prior product handover. Before expanding claims or capturing screenshots, locate the active app repository and verify every screen and plan entitlement.

---

## 2. SiteRadar

### Product definition
A focused technical SEO audit product for on-demand static-HTML crawling, page-level evidence and issue triage.

### Documented capabilities (marketing-documented; app verification pending)
- Authenticated workspace and website management.
- On-demand crawl runs.
- robots.txt and sitemap.xml discovery.
- Same-origin internal-link discovery with crawl safeguards.
- HTTP status, redirects, request timeout and response-size checks.
- SEO checks for title, meta description, H1 structure, canonical, HTML language, viewport, Open Graph, Twitter metadata, JSON-LD syntax, noindex and image alt attributes.
- Page-level evidence including URL, HTTP status, title, description, H1 count, canonical, word count, internal link count and images missing alt text.
- Critical / Warning / Info issue severity.
- Open / Resolved / Ignored issue states.
- Audit history, page results, issue counts and a score calculated from findings.
- Private workspace / account-scoped data.

### Explicit exclusions / do not claim
- No JavaScript-rendered browser crawling.
- No browser console capture or page screenshots as crawl output.
- No Lighthouse or CrUX performance audits.
- No full WCAG/accessibility audit.
- No security vulnerability scanning.
- No scheduled audits, notifications, PDF/CSV exports, CI integrations or automatic fixes unless independently verified as released.

### Required screenshot storyboard
1. Workspace with website list and selected site.
2. Audit configuration/start screen and crawl scope.
3. Live/progress or completed audit state (only if present in app).
4. Audit summary with actual score and severity counts.
5. Page results table with filters.
6. Individual page evidence/detail.
7. Issue list with severity and status actions.
8. Audit history comparison.
9. Responsive mobile view of dashboard and issue detail.

### Current verification gap
The active SiteRadar app source/runtime was not available in this pass; the README only contained a minimal project heading. Existing marketing copy describes the capabilities above, but the active implementation, plan limits and account flows must be checked before adding claims or screenshots.

---

## 3. POS

### Product definition
ZenVentora POS is a mobile-first point-of-sale foundation for small businesses, with separate Retail and Restaurant business modes. Product principle: “Scope = Micro. Quality = Professional.” India-first and globally extensible.

### Implementation-documented foundations
Source reviewed:
- `docs/MICRO_POS_DEVELOPMENT_MASTER.md`
- `src/brand.js`
- `src/plans.js`
- `src/business-mode.js`
- `src/App.jsx`
- `src/landing/LandingPage.jsx`

Brand tokens in app:
- Navy text #11263F
- Dark panel #0B2A45 to #0E7C86
- Primary #0F3D66 to #0D9488
- Teal #0D9488
- Blue #0A3D91
- Green #0B9A6D
- Soft background #F3FAFB
- Footer #07192E
- Highlight #F97316

### Shared/core modules documented in source
- Dashboard.
- Billing and invoices.
- Products and categories.
- Inventory basics and stock movement foundations.
- Purchases and purchase returns.
- Customers and suppliers.
- Sales returns.
- Basic reports.
- Business profile and settings.
- GST settings.
- Role/permission-aware module visibility.
- Plan-aware module visibility.
- Country/currency/timezone/tax configuration foundations.
- Receipt configuration and invoice delivery foundations.
- CSV/Excel import/export is in the master specification; verify exact current screen before claiming availability.
- Payment methods and UPI/WhatsApp sharing utilities are present in source; verify runtime and plan gating before describing as fully enabled.

### Retail mode modules
- Dashboard, billing, products, inventory, purchases, customers, suppliers, reports, returns, settings.
- Cash shifts and GST/accounting export modules are part of the mode configuration; Standard entitlement applies in the current plan map.

### Restaurant mode modules
- Shared core plus tables, orders, kitchen, token display, reservations, recipes/raw materials, menu variants/add-ons and restaurant reports.
- The current plan map lists several restaurant capabilities as Standard-only (e.g. kitchen display, takeaway/delivery, token display, reservations, menu variants/add-ons, recipes/inventory, restaurant reports, restaurant charges, table operations and digital QR menu).

### Current plan map
- Free includes dashboard, billing, products, inventory basics, purchases, customers, suppliers, returns, basic reports, business profile, GST settings, restaurant tables, restaurant dine-in orders, KOT printing, table billing and table payments.
- Standard includes Free plus WhatsApp sharing, UPI QR, receipt customisation, cash shifts, GST/accounting, loyalty/coupons, CRM feedback, advanced retail inventory, advanced reports, audit log, staff permissions, kitchen display, takeaway/delivery, token display, reservations, menu variants/add-ons, recipes/inventory, restaurant reports/charges/table operations/bill options and digital QR menu.
- Public landing page currently says pricing is to be announced and self-serve signup/live demo/paid activation are not open. Do not publish contradictory price claims.

### Explicit exclusions / do not claim without separate verification
- Multi-outlet management.
- Offline billing.
- Customer QR table ordering.
- Full tax filing / e-invoicing / live tax-provider integrations.
- Enterprise ERP scope.
- Any payment gateway integration not verified in the current app.
- Do not imply a capability is available to Free when the plan map gates it to Standard.

### Required screenshot storyboard
1. Retail dashboard.
2. Retail billing/cart/payment and invoice.
3. Retail product catalogue and barcode/SKU lookup.
4. Retail inventory/stock movement.
5. Purchases and supplier records.
6. Customer/supplier ledger and returns.
7. Cash shift opening/closing and reports (where enabled).
8. Restaurant tables and open orders.
9. Restaurant KOT/kitchen display.
10. Takeaway/delivery and reservation flows (where enabled).
11. Menu variants/add-ons and recipe/raw material screens (where enabled).
12. Role/permissions and plan-gated module view.
13. Mobile-first views for billing, tables and kitchen.

### Verification note
POS source code and master specification were reviewed. A full end-to-end runtime QA, backend/payment integration verification and plan entitlement test were not performed in this documentation pass. Treat screenshots and release claims as pending until captured and checked against a running build.

---

## 4. Cross-product publication checklist

For every page, record:
- product and page intent;
- audience and search intent;
- verified feature IDs from this register;
- exact screens needed and screenshot status;
- HTML copy and matching Markdown copy;
- title, description, canonical, robots, OG/Twitter;
- schema types and visible evidence supporting them;
- internal links and CTA destinations;
- desktop/mobile QA status;
- build/parity/console checks;
- last verified date and commit.

No product page is complete while its core visual is a generic placeholder or while a major claim lacks an implementation reference.
