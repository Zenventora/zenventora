# ZenVentora Product Strategy & Pricing Baseline

Last reviewed: 2026-12-24
Repository: Zenventora/zenventora

## Evidence rules
- Verified = present in current public site source or inspected product application source.
- Proposed = a recommended plan boundary, not a claim that the capability is already enforced in production.
- Do not publish planned/not-shipped capabilities as available.
- SiteRadar production application source and POS application source were not available in the inspected repositories. Their marketing-site claims must be checked against the running applications before being labelled verified.

## Product positioning

### eMenu
Positioning: the restaurant's daily menu publishing and maintenance workspace, delivered through one public mobile menu and a reusable QR entry point.
Verified public-site capabilities: category and item organisation; item descriptions, prices and images; vegetarian/bestseller/special labels; voice-assisted entry in supported browsers; item availability and day scheduling; Today's Menu toggle; Today's Special; available templates and preview; image upload mode (up to 20 images, 15 MB each); permanent QR entry; public mobile browser menu; business details and contact/social links.
User-approved entitlement: Free allows 5 menu changes per month; Standard allows unlimited changes.
Important engineering finding: the eMenu repository's production-readiness document says the deployed Render service serves the server-side app.html, while client/ is a separate React prototype and is not the active production frontend. Do not claim prototype-only functionality as live production capability.

### SiteRadar
Positioning: an evidence-led technical website audit workspace that finds crawl and on-page SEO issues and helps teams triage them.
Verified marketing-site workflow/checks: on-demand static-HTML crawl; robots.txt and sitemap discovery; HTTP/crawl errors; title tags; meta descriptions; heading structure; canonical/indexability; mobile viewport and image alt checks; page-level details/evidence; severity labels; issue status; audit history; private workspace.
Not verified / explicitly not shipped in the current public source: JavaScript rendering; performance analysis; accessibility/security scanning; scheduled audits/notifications; exports; team collaboration; paid billing. Do not include these in paid plan promises until shipped and verified.

### POS
Positioning: one POS foundation with two explicit business workflows.
Retail workflow described by the site: product catalogue/categories/SKU or barcode lookup; billing, discounts, tax and invoices; stock balances/adjustments/movements; purchases, suppliers, returns and ledgers; customer records; cash shifts; GST/accounting exports.
Restaurant workflow described by the site: tables/open orders; order lifecycle; KOT/kitchen display; takeaway/delivery; reservations/token display; menu variants/add-ons; recipes/raw materials; service/packing/delivery charges; public digital QR menu; restaurant reports.
These are marketing-site descriptions, not independently verified runtime features. Confirm in the actual POS app before making availability promises.

## Recommended plans (product-owner proposal)

### eMenu
Free:
- Up to 5 menu changes/publishes per calendar month (exact counting event must be implemented consistently in the app).
- Core menu editor, categories/items, public menu and permanent QR.
- Existing available templates and current verified editor features.
Standard:
- Unlimited menu changes/publishes.
- All current verified eMenu capabilities.
- No artificial item-count limit unless app/storage cost requires one.
Price: India ₹99/month or ₹990/year; other countries US$1/month or US$10/year.

### SiteRadar
Free (recommended limits to implement): 1 website; up to 100 discovered HTML pages per audit; 2 on-demand audits per month; core verified technical checks; 7-day issue history.
Standard: up to 5 websites; up to 500 discovered HTML pages per audit; 20 on-demand audits per month; full audit history; CSV export only after export capability is implemented; support response priority. Keep JavaScript rendering, performance, accessibility/security, scheduled audits, notifications and team collaboration excluded until implemented.
Price: India ₹199/month or ₹1,990/year; other countries US$2/month or US$20/year.
Note: limits are proposed commercial packaging and need enforcement in the SiteRadar backend before being promised as active.

### POS
Free (recommended starter): one business location; one owner/admin account; core sales/billing workflow; up to 100 active products/items; basic daily sales summary. Choose Retail or Restaurant mode at workspace setup.
Standard: India ₹199/month or US$2/month elsewhere; unlimited products/items; up to 5 staff accounts; advanced inventory/purchase/returns for Retail; tables/KOT/order workflow for Restaurant; customer/supplier records and detailed reports, but only where those modules are shipped and verified.
Annual: ₹1,990 INR or US$20 (10 monthly payments).
Note: POS limits and modules are proposals only. Confirm actual runtime capability and enforce limits server-side before selling.

## Shared pricing rules
- Country code IN => INR. All other countries => USD.
- Monthly subscriptions: eMenu ₹99/$1; SiteRadar ₹199/$2; POS ₹199/$2.
- Annual subscription total is 10 monthly charges (two months free): eMenu ₹990/$10; SiteRadar ₹1,990/$20; POS ₹1,990/$20.
- Website and Online Solutions are one-time scoped project fees; optional maintenance is monthly.
- Website starting price: ₹1,999 / $20.
- Online Solutions starting price: ₹3,999 / $40.
- Maintenance tiers: ₹99/$1, ₹199/$2, ₹499/$5, ₹999/$10, ₹1,999/$20, ₹3,999/$40 per month.
- Webinars remain a one-time per-registration payment (current source price ₹99); no monthly/yearly toggle and no subscription country conversion.

## Delivery sequence
1. Shared country/currency resolver and JSON pricing source.
2. eMenu pricing page and plan entitlements.
3. SiteRadar feature/pricing restructure with proposed limits clearly distinguished until backend enforcement.
4. POS Retail vs Restaurant product story and pricing restructure.
5. Website and Online Solutions one-time + maintenance pricing.
6. Webinars one-time registration price presentation.
7. Hospital and Restaurant Management solution pages as enquiry-led service pages, with contact forms instead of product signup.
8. Product/service visual asset audit: use real, licensed photography/product screenshots; no generated fake UI presented as actual software.
9. QA: INR/USD, monthly/yearly totals, responsive layout, all CTA routes, schema metadata, HTML/Markdown parity.


## Implementation alignment notes (2026-12-24)

- Public website pricing now shows the approved Standard monthly rates and annual totals (10 monthly charges) with India INR / other-country USD selection.
- eMenu's production publish service already enforces five free publishes per India-calendar month and unlocks unlimited publishes when the monthly usage row is paid. However, the eMenu product repository's current Razorpay server configuration still defaults to ₹49/month and INR-only billing. The website therefore routes plan enquiries to ZenVentora instead of activating checkout until product billing is aligned to ₹99 / US$1 and the subscription lifecycle is confirmed.
- SiteRadar and POS public plan pages are enquiry-first. Their proposed Free/Standard entitlements are commercial packaging recommendations and must be implemented/enforced in their respective product backends before self-serve checkout is enabled.
- Website Development and Online Solutions show one-time starting project fees (₹1,999 / US$20 and ₹3,999 / US$40 respectively) plus separate monthly maintenance tiers from ₹99 / US$1 through ₹3,999 / US$40.
- Webinar registration remains a one-time per-participant payment; no monthly/yearly subscription toggle is used.
- Hospital Management and Restaurant Management are enquiry-led solution pages. They describe scope areas for discovery and do not claim product availability, certification or completed integrations.
- Product hero imagery uses real Unsplash photography with source attribution. These are contextual business photographs, not screenshots of ZenVentora product interfaces.
