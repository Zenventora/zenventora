# ZenVentora Product Website Guidelines

Version: 1.0
Owner: ZenVentora
Applies to: eMenu, SiteRadar, POS, and every future ZenVentora product
Status: Mandatory baseline

## 1. Purpose and non-negotiable rule

This is the single source of truth for product marketing websites. Read this file before creating, editing, redesigning, or publishing any product page, component, screenshot, SEO metadata, or Markdown companion.

The website must explain a real product clearly enough that a first-time visitor can understand:
- who the product is for and the problem it solves;
- what it actually does, feature by feature;
- how a user completes important workflows;
- what the interface looks like and what evidence supports each claim;
- which plan includes which capability;
- what is not included or is still in development.

Never invent a capability, UI screen, integration, metric, testimonial, customer, certification, plan entitlement, or performance claim. When implementation evidence is missing, mark the claim "Needs product verification" in the internal audit and do not market it as released.

## 2. Brand and visual system

### 2.1 Shared identity
- Use the ZenVentora brand system: deep navy, teal, blue and green accents, white and cool pale backgrounds.
- Approved shared palette from the main brand: navy #0B2440 / #11263F, blue #0F3B68 / #0A3D91, teal #0EA5A4 / #0D9488, green #0B9A6D, ink #102033, muted #64748B, line #DBE6F3, soft #F3FAFB / #F5F9FC, white #FFFFFF.
- Product-specific accent colours may be used only as controlled accents. Do not create a separate visual language for each page.
- Use the product's approved logo asset, not a recreated text/icon approximation. Keep logo clear-space and aspect ratio.

### 2.2 Typography
- Primary typeface: Inter.
- Fallback: system-ui, -apple-system, Segoe UI, sans-serif.
- Load the same font weights across all product pages: 400, 500, 600, 700, 800.
- Use one shared type scale: body 16px/1.6; small 14px/1.5; eyebrow 12–13px/700 with restrained letter spacing; H1 clamp(36px, 5vw, 60px), line-height 1.05; H2 clamp(28px, 3.5vw, 42px), line-height 1.12; H3 20–24px, line-height 1.25.
- Do not use page-specific font families, arbitrary heading sizes, or inconsistent font weights. Every page must inherit the same typography tokens.

### 2.3 Layout and spacing
- Shared content width: 1160–1200px; mobile gutters 20px; tablet gutters 28px; desktop gutters 32px.
- Use a consistent 8px spacing rhythm: 8, 16, 24, 32, 48, 64, 80.
- Section vertical spacing: desktop 72–96px; tablet 56–72px; mobile 40–56px.
- Card radius 16–22px; large panels 24–28px; borders 1px solid #DBE6F3; shadows subtle and consistent.
- Use consistent grid gaps (16–24px). Avoid excessive whitespace that makes a product page feel empty; avoid cramped text and overlong lines.

### 2.4 Components
Create/reuse shared patterns for:
- global header and product secondary navigation;
- footer;
- buttons and text links;
- page hero and breadcrumb;
- feature cards and feature groups;
- product UI screenshot frame/browser chrome;
- workflow stepper;
- comparison/pricing tables;
- FAQ accordion;
- testimonial/customer proof (only verified);
- CTA band;
- badges/status labels;
- mobile navigation and accessible controls.

A page must not introduce one-off styles when an existing shared component/token can be used.

## 3. Product page information architecture

Every product has a coherent page family. The exact sections may vary by product, but the page must answer the relevant buyer questions with enough depth.

### 3.1 Product home page
1. Clear category + audience + primary outcome in H1.
2. Specific supporting statement; avoid vague slogans as the only value proposition.
3. Primary CTA and secondary CTA.
4. Genuine product UI visual showing the product, not decorative placeholder cards.
5. Key outcomes / differentiators.
6. Core feature groups with links to detailed explanations.
7. Main workflow preview.
8. Supported user/business types and use cases.
9. Plan/availability summary.
10. Security, compatibility, limitations or implementation notes where relevant.
11. FAQs based on real buyer questions.
12. Final CTA.

### 3.2 Features page
- Group capabilities by the user's job-to-be-done, not a flat list of generic cards.
- For each feature: problem, what the user does, what the product displays/changes, resulting benefit, availability/limitations.
- Show a relevant genuine screenshot or annotated UI crop for each major feature group.
- Explain the workflow and related feature dependencies.
- Link to relevant how-it-works, use-case and pricing sections.

### 3.3 Pricing page
- Explain who each plan is for.
- Show exact price, billing interval, trial/free status, limits, included features, exclusions and upgrade path from the verified pricing source.
- Use a feature comparison table with clear availability markers.
- Do not infer entitlements from marketing language. Pricing JSON/configuration is the source of truth.
- Explain taxes, add-ons, usage caps and currency behaviour only when implemented and verified.

### 3.4 How it works page
- Show the real onboarding-to-outcome journey.
- Use 4–7 clear steps, each with the real screen or a genuine cropped screenshot.
- Explain required setup, user actions, system response and final outcome.
- Include edge cases and prerequisites that materially affect the workflow.

### 3.5 Use cases page
- Use distinct real business/user scenarios.
- For each scenario: starting problem, workflow, relevant modules, outcome and limitations.
- Do not claim customer results or quantified ROI without evidence.
- Avoid superficial industry lists that do not explain how the product is used.

### 3.6 Resources page
- Publish substantive, useful guides, not thin link directories.
- Each guide needs a clear search intent, practical steps, examples, related product features, FAQs, author/reviewer and reviewed date.
- Keep resource hubs noindex until they contain genuinely useful, complete resources; index individual finished guides when quality and metadata are ready.
- Provide internal links to relevant features, use cases and product pages.

### 3.7 Demo page
- Explain what the demo covers, who should attend, what information is useful to prepare and what happens after submission.
- Use a working, tested form with accessible labels, validation, loading, success and error states.
- Do not imply instant access or a live demo environment unless it exists.

## 4. Product truth and feature evidence

Maintain a product capability register before writing marketing copy. Every claim must map to one of:
- Released and verified;
- Available only under a named plan/configuration;
- In development / not marketable;
- Not supported / explicitly excluded;
- Needs verification.

For every feature, record: product module, user role, route/screen, workflow, persistence/API evidence, plan entitlement, supported device, known limitation, screenshot reference, and last verified date.

Product pages, FAQs, structured data and Markdown must all agree with this register. If a feature changes, update the register first, then all affected pages and companions in the same change.

## 5. Product visuals and screenshots

- Prefer real screenshots captured from the current working product, using realistic but non-sensitive demo data.
- Capture desktop and mobile for important workflows.
- Crop and annotate screenshots consistently; show enough interface context to identify the screen.
- Do not create fake screenshots, AI-generated interface mockups, or synthetic metrics and present them as the live product.
- If a genuine screenshot cannot be captured, use a clearly labelled conceptual diagram or neutral illustration; never misrepresent it as product UI.
- Every image needs descriptive alt text; use responsive image sizing, modern formats where available, and lazy loading below the fold.
- Keep screenshots current with the shipped UI. Record route, product version/commit and capture date.

## 6. SEO, AEO and LLM discoverability

Every indexable page must have:
- unique, descriptive title and meta description matching visible content;
- canonical URL, robots policy, Open Graph and Twitter metadata;
- one clear H1 and logical H2/H3 hierarchy;
- descriptive internal links and breadcrumbs where useful;
- accurate structured data only (SoftwareApplication/Product, Organization, BreadcrumbList, FAQPage only when visible FAQ content qualifies);
- fast, crawlable HTML content that does not hide essential copy behind client-only rendering;
- descriptive image alt text and optimised image assets;
- clear product name, category, target users, core jobs, capabilities, supported platforms, pricing context and limitations.

AEO/LLM rules:
- Answer real questions directly in plain language.
- Define the product and each important capability precisely.
- Include concise "What it is / Who it is for / What it does / What it does not do" explanations.
- Use stable terminology across HTML, Markdown, metadata, schema and internal links.
- Avoid keyword stuffing, repetitive boilerplate and unsupported superlatives.
- Do not promise Google rankings, AI citations, recommendations or visibility.

## 7. HTML and Markdown parity

- Every HTML page must have a sibling Markdown file at the same path.
- Markdown front matter must include title, source, canonical, robots and last-reviewed.
- Markdown must faithfully represent the visible HTML content, including headings, feature descriptions, FAQs, limitations and important CTA destinations.
- Keep llms.txt, sitemap.xml, canonical, robots and internal links synchronised.
- Noindex pages must not be included in sitemap or public indexable URL lists.
- Run the repository parity workflow after each batch.

## 8. Responsive and accessibility requirements

Mobile-first is mandatory. Test at 360px, 390px, 430px, 768px, 1024px and 1440px widths.
- No horizontal page overflow.
- Header/navigation must remain usable; product links may scroll horizontally only when the affordance is clear and the layout remains accessible.
- Grids collapse intentionally; screenshots scale to container width.
- Buttons and tap targets are at least 44px high where practical.
- Body text remains readable; avoid tiny footnotes and clipped content.
- Tables have a mobile treatment (stacked comparison or controlled horizontal scroll).
- Forms have labels, clear focus, validation and error announcements.
- Keyboard navigation, visible focus, semantic landmarks, contrast and reduced-motion preferences are respected.
- Test real device/browser behaviour, not just CSS breakpoints.

## 9. Performance and quality gates

Before a page is considered complete:
- Build/lint/parity checks pass.
- HTML has valid heading hierarchy, metadata, canonical and working links.
- Images load, have alt text and appropriate dimensions.
- No console errors or broken navigation.
- Desktop and mobile screenshots reviewed.
- Forms and CTAs tested end to end where test accounts/services exist.
- No unsupported claims or invented screenshots.
- All companion Markdown, llms.txt and sitemap updates are complete.
- Product and design owner review recorded.

## 10. Required workflow for all future work

1. Read this guideline and the product capability register.
2. Read the current product implementation and affected page/Markdown files.
3. Confirm what is actually released and what the pricing source allows.
4. Write a page-specific content outline and visual storyboard.
5. Implement using shared design tokens/components.
6. Capture genuine product visuals or label conceptual visuals honestly.
7. Update HTML, Markdown, metadata, schema, llms.txt and sitemap together.
8. Run checks and inspect desktop/mobile.
9. Record what was tested, what remains unverified and the commit.

Do not bypass this process for "small" page edits. The guidelines change only through an explicit documented revision, not ad hoc per-page styling.


## 2.5 Card heading hierarchy (mandatory)
- Section headings use the shared section scale; card headings must never inherit the global H2 scale.
- Use H3 for card titles in source markup. Do not use H2 simply to make a card title visually prominent.
- Standard card title: 18–20px, weight 700, line-height 1.25–1.3, restrained negative letter spacing. Mobile: 18px.
- Standard card body: 14–15px, weight 400, line-height 1.65–1.7.
- Apply the same tokens to feature cards, use-case cards, FAQ cards, pricing sub-cards and resource cards.
- Audit nested headings on every page. A heading inside a card must be visually subordinate to the section heading above it.
- CSS guardrails should protect legacy H2-in-card markup, but new content must use semantically correct heading levels.
