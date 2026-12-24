## 2026-12-14 — Add Gulab Hospitality property websites to client showcases

- **Request:** Add Cloudskape Resort, Serenity Suites, and De Santhosh Residency alongside the existing Gulab Hospitality showcase, using the supplied profile images and property URLs as references. Keep the existing page design and unrelated content unchanged.
- **Files and pages affected:** `index.html`, `website/index.html`, and `online-solutions/index.html`.
- **Changes:** Added one existing-style client carousel card for each of the three property brands on all three requested pages. Used the supplied Instagram profile-image URLs, descriptive alt text, and text fallbacks. Homepage and Online Solutions cards are categorized as Online Solutions; Website page cards are categorized as Website.
- **Content scope:** Descriptions are short and limited to the supplied property positioning: nature retreat, business/leisure hotel, and city-centre accommodation. No additional services, ratings, amenities, or claims were introduced.
- **Layout / behavior:** Reused the existing carousel card markup; no CSS, JavaScript, navigation, pricing, or other page sections changed.
- **Verification:** Source-level check confirms three property cards were added after the parent Gulab Hospitality card in each of the three requested carousels. Instagram-hosted image availability and live browser rendering depend on the external image URLs and deployment.
- **Deployment:** GitHub source update pending.

# ZenVentora Website — Project Change Log

## 2026-12-14 — Add Gulab Hospitality to client project showcases

- **Request:** Add Gulab Hospitality to the homepage, Website page, and Online Solutions page using the supplied logo and the existing Fancy Corner-style client card, without unrelated changes.
- **Files and pages affected:** `index.html`, `website/index.html`, and `online-solutions/index.html`.
- **Changes:** Added one Gulab Hospitality card to each existing client carousel, using the supplied logo URL, descriptive alt text, the existing image-failure fallback, and a concise hospitality website description. The homepage and Online Solutions cards are categorized as **Online Solutions**; the Website page card is categorized as **Website**. No other page sections or styles were changed.
- **Verification:** Source updates committed to `main`; deployment and live rendering still need verification.
- **Commits:** `744aa9e7187ac6b95842e9468ac54866a24f323d`, `f2901f63c3d2a6333a2017d93989596d6c42cc12`, `ac21556c91b0144549495e49d568340928dec744`.

## 2026-12-14 — Remove unconfirmed client showcase entries

- **Request:** Remove the Wisdom Coding card from the Website page and the Askelan Communications card from the Online Solutions page; make no other changes.
- **Files and pages affected:** `website/index.html` and `online-solutions/index.html`.
- **Changes:** Removed only the two specified client carousel articles. Existing confirmed client cards, including Fancy Corner Online, and all carousel controls, styles, page sections, navigation, forms, and metadata were left unchanged.
- **Verification:** Source checks confirm the specified card blocks were removed. Production deployment and live carousel rendering remain to be verified.
- **Commits:** `8d2d873cc631d06e0fc8ad5afa7f02841a02cab4` (Website page), `9d8e25c94543d64466f3394a78db1f88ea1a3c5b` (Online Solutions page).

## 2026-12-14 — Add Fancy Corner Online to client project showcases

- **Request:** Add Fancy Corner Online as a client project in the homepage, Online Solutions page, and Website page, matching the existing customer showcase cards without changing other page content or design.
- **Files and pages affected:** Updated `index.html`, `online-solutions/index.html`, and `website/index.html`.
- **Changes:** Added the supplied Fancy Corner Online logo URL (`https://fancycorner.in/images/logo.jpeg`), descriptive alt text, an existing-style text fallback if the image fails, and a concise online-shopping project description. Categorized the homepage and Online Solutions cards as **Online Solutions** and the Website page card as **Website**.
- **Scope control:** No existing customer cards, page sections, layout styles, navigation, forms, SEO metadata, or other content were changed.
- **Verification:** Confirmed the new card is inserted into each existing client-project carousel and each page retains its original carousel controls. Live image loading, deployed rendering, and carousel interaction still require browser verification.
- **Commits:** `f124d6ade48f23dce08cee4fdc1b50f21fb01b34` (homepage), `2cea10412e7c5a3d1fc987ead3714cbfd60fa8cd` (Online Solutions), `7fa7ccde415d5e15b67222200b6fe2bdf901a29d` (Website).
- **Deployment:** GitHub commits completed; production deployment not yet verified.


## 2026-12-12 — Keep enquiry reference IDs internal only

- **Reason / request:** Customers should see only a simple successful-submission confirmation. Enquiry reference IDs must remain internal and appear only in the admin notification email/database.
- **Files and pages affected:** Updated shared `webform.js` and `supabase/functions/submit-website-enquiry/index.ts`; applies to all six enquiry form types.
- **Before → after:** Removed the reference ID from the browser success message and API response; removed it from the customer acknowledgement email subject/body. Kept the reference ID in the internal admin email and database record for staff tracking.
- **User journey impact:** Browser confirmation now reads “Form submitted successfully. Thank you!” Customer acknowledgement remains a simple receipt confirmation without a reference ID.
- **Verification performed and result:** Source-level checks confirm the customer email and browser confirmation no longer include the reference ID. Live test submission and inbox delivery still need verification after deployment.
- **Commit:** Recorded in the commits for the two updated files.
- **Deployment:** Edge Function redeployed; website frontend deployment must complete before the live browser message changes.


## 2026-12-12 — Admin notification and customer acknowledgement emails

- Added separate Resend email sends after a website enquiry is saved: an internal notification to `sales@zenventora.in` and an acknowledgement to the submitted customer email address.
- Both messages use the configured `RESEND_FROM_EMAIL`; customer-provided content is HTML-escaped in the internal notification and acknowledgement.
- Email outcomes are tracked independently in the function response (`adminEmailSent`, `customerEmailSent`) and summarized in the existing `email_status` field as `sent`, `partial`, or `failed`. The enquiry record is retained even if either email fails.
- Secrets are managed only in Supabase; no API key or secret value is stored in the repository.
- Verification required: submit one real test enquiry and inspect the Resend email logs plus the saved enquiry status. Provider acceptance is not the same as inbox delivery.
- Updated the database check constraints to permit all six form types supported by the active Edge Function and the new `partial` email status. This prevents valid Website/Webinar submissions and one-sided email outcomes from being rejected by legacy constraints.
- Applied the database migration successfully.

This file records website changes and the checks required to keep the site consistent. Update it in the same change set whenever website code, content, design, assets, forms, integrations, SEO/AEO, navigation, or deployment configuration changes.

## Project source of truth

- Repository: https://github.com/Zenventora/zenventora
- Branch: main
- Website: https://zenventora.in
- Primary website repository only. Do not confuse it with the separate `samsahabdeenm/zenventora` repository.
- Preserve the separate journeys for `/website/`, `/online-solutions/`, and `/emenu/`.

## Working rules

1. Inspect the current implementation and relevant page flows before changing anything.
2. Keep shared header, footer, navigation, typography, spacing, buttons, and responsive behavior consistent unless a deliberate documented design decision says otherwise.
3. Preserve each page's purpose and customer journey. Do not merge distinct service/product flows.
4. Check all affected links, dropdowns, CTAs, forms, validation, success/error states, and mobile interactions.
5. Check logo variants, favicon, OG/social images, image alt text, asset paths, and brand usage whenever branding or shared layout changes.
6. For every relevant change, review SEO: title, meta description, canonical, robots/indexability, headings, internal links, image alt text, sitemap, structured data, and redirects/404 behavior as applicable.
7. For every relevant change, review AEO/AI discovery: clear answer-first content, meaningful headings, entity/brand consistency, useful FAQs where appropriate, structured data accuracy, crawlable HTML, and llms.txt alignment where applicable. Never add unsupported claims or fabricated FAQs/reviews.
8. Check accessibility and performance impacts: semantic HTML, keyboard/focus behavior, contrast, responsive layout, image weight, script loading, and Core Web Vitals risks as applicable.
9. Check integrations and data handling when affected: Supabase forms/database, Resend email, signup/account flows, pricing/currency logic, and external destinations. Do not expose secrets.
10. After changes, run or describe the applicable verification, inspect the diff, and record the commit/deployment status. Never claim deployment without verification.
11. Update this file in the same work whenever a code/content/design/configuration change is made. If no change is made, do not create a misleading entry.

## Baseline context currently recovered

- ZenVentora is positioned as a business technology / digital solutions ecosystem, with a longer-term multi-product SaaS direction.
- Website areas known from the current repository inventory and project notes include the homepage, Website Services and enquiry, Online Solutions and enquiry, eMenu and demo request, Contact, Partner With Us, Privacy Policy, and Terms & Conditions.
- Separate product/service flows must remain distinct: Website Services, Online Solutions, and eMenu.
- Retail and Restaurant use cases must be described distinctly. Do not label every business use case as Retail.
- Previously recorded design preference: Poppins and Roboto. The inspected current stylesheet was also reported to use Inter/system-ui in its body stack. Treat the actual source CSS as the current implementation; do not silently replace fonts without checking the full design system and confirming the intended decision.
- Previously recorded platform preferences/integrations: GitHub for source control, Render as preferred deployment platform, Supabase-related forms/data, and Resend for email. Verify current code and deployment configuration before relying on these assumptions.
- Campaign context previously recorded: Online Solutions starting price of ₹3,999, with international currency display logic. Verify current pricing and script behavior before editing.
- SEO assets present in the repository inventory include sitemap.xml, robots.txt, llms.txt, site.webmanifest, CNAME, and page-level HTML metadata.
- A prior sitemap correction was reported in another repository context with commit `8c30208`. Do not assume that commit is present in this official organization repository or live deployment without checking.

## Change entry template

For every future change, append an entry with:

### YYYY-MM-DD — Short change title

- **Reason / request:**
- **Files and pages affected:**
- **Before → after:**
- **Design / brand impact:** logo, fonts, colours, spacing, components, responsive behavior.
- **User journey impact:** navigation, dropdowns, CTAs, forms, validation, success/error states.
- **SEO checks:** titles, descriptions, canonical, headings, links, schema, sitemap, indexability.
- **AEO checks:** answer clarity, entities, FAQs, structured data, crawlability, llms.txt if relevant.
- **Technical checks:** integrations, data handling, accessibility, performance, browser/mobile checks.
- **Verification performed and result:**
- **Commit:** SHA / link, or “not committed”.
- **Deployment:** verified URL/status, or “not verified”.
- **Open issues / follow-up:**

## Full audit status

The complete historical chat transcript has not yet been supplied in this workspace. This baseline is intentionally limited to recovered project notes, the currently inspected repository inventory, and the available sitemap note. It is not a claim that every historical decision or every live page has already been audited. Update this section after a complete source-by-source website audit and after the old chat export is reviewed.


### 2026-12-09 — Add scalable Webinars section and registration experience

- **Reason / request:** Add a dedicated multi-webinar directory with shared ZenVentora header/footer navigation, a detail-and-registration modal, deep links that open the selected webinar modal, and a ₹99 registration journey.
- **Files and pages affected:** Added `webinars/index.html`, `webinars/webinars.css`, `webinars/webinars.js`, and `assets/webinars/webinar-growth-visual.svg`; updated `zenventora.js`, `sitemap.xml`, and `llms.txt`.
- **Before → after:** No dedicated webinar destination; now `/webinars/` contains a webinar directory with a latest session card and a reusable ID-based modal pattern. Direct URL `/webinars/?webinar=online-business-growth` opens the matching details and registration panel.
- **Design / brand impact:** Reuses the existing Inter typography, ZenVentora logo, shared header/footer visual system, global navigation script and base stylesheet. Added page-scoped CSS only; no global stylesheet or existing page layout was redesigned.
- **User journey impact:** Added Webinars to the shared navigation and footer through the existing shared account/site script. Registration reuses the existing Online Solutions form markup, validation and Supabase submission endpoint with `form_type=online_solutions`, plus webinar ID/title context. The registration page explains that QR details are sent after review and confirmation follows payment verification.
- **SEO checks:** Added title, description, keywords, canonical, hreflang, OG/Twitter metadata, crawlable page content and CollectionPage/ItemList/Event JSON-LD. Added the directory URL to sitemap.
- **AEO checks:** Added concise session summary, clear topic list, registration steps, FAQ answers and a dedicated llms.txt section. No unprovided date/time or joining link was invented.
- **Technical checks:** Added keyboard-dismissable modal, Escape handling, focus return/trap, browser history support, query-string deep linking, reduced-motion styling and responsive layouts. Existing webform backend only accepts the established Online Solutions workflow; automatic QR dispatch and payment verification remain manual/operational and are not claimed as automated.
- **Verification performed and result:** Source structure and existing form handler were inspected before implementation. Static source checks only; live browser/mobile submission, backend persistence, email delivery, QR dispatch and deployment are not verified in this commit.
- **Commit:** See commit history for the associated implementation commits; changelog entry recorded in the same change sequence.
- **Deployment:** Not verified.
- **Open issues / follow-up:** Add future sessions as additional card/modal data entries with unique IDs; configure automated QR dispatch/payment status only after the operational process and backend fields are agreed.


### 2026-12-09 — Fix webinar consent layout and harden shared enquiry form consent rows

- **Reason / request:** Mobile screenshot showed the privacy-consent sentence collapsing into a narrow vertical strip at the far right of the webinar registration form, making the form look broken and difficult to submit.
- **Files and pages affected:** Updated `webinars/index.html`, `webinars/webinars.css`, and shared `webform.css`.
- **Before → after:** Webinar page did not load the shared `webform.css`; its modal form inherited incomplete generic styles. It now loads the same shared form stylesheet as the existing enquiry pages. The webinar form uses a single full-width column, an explicit horizontal checkbox/text row, flexible text width, and a stacked details/form modal below tablet width.
- **Design / brand impact:** Kept existing ZenVentora colours, typography, buttons and form component styles. Added scoped webinar modal overrides and a shared consent-row hardening rule for existing forms; no page-specific branding or unrelated sections were redesigned.
- **User journey impact:** Consent text now has a flexible readable column next to the checkbox. Modal body scrolling is locked while open, form content is width-constrained, and the existing Online Solutions form handler and endpoint are unchanged.
- **SEO checks:** No page URL or content changed. Existing canonical, metadata, structured data, sitemap and llms.txt entries are preserved.
- **AEO checks:** No content or entity claims changed.
- **Technical checks:** Source-level audit confirmed the other dedicated forms already load `webform.css` (`online-solutions/enquiry.html`, `website/enquiry.html`, `contact.html`, `partner-with-us.html`, and `emenu/request-demo.html`). Shared checkbox/text flex sizing is hardened across those forms. Supabase Edge Function permissions prevented inspection of the live endpoint schema, so backend acceptance of additional webinar context fields is not independently verified.
- **Verification performed and result:** Verified the missing shared stylesheet reference and CSS cascade at source level; checked that all five existing enquiry/demo pages reference the shared form stylesheet. No live iPhone Safari or real submission test was available in this session.
- **Commit:** `d579b4286e2c227ab5a99e60c4aac324b6f4ca02`.
- **Deployment:** Not verified.
- **Open issues / follow-up:** Run a real registration on the deployed page from iPhone Safari and confirm the existing Online Solutions endpoint stores the webinar title/ID. Confirm the live Render deployment after GitHub push.


### 2026-12-09 — Restore Website Enquiry form submission handler

- **Reason / request:** A repository-wide form audit found that the Website Enquiry page contained a `data-webform` form and loaded the shared form CSS, but did not load the shared `webform.js` submit/validation handler.
- **Files and pages affected:** Updated `website/enquiry.html` to load the existing shared `webform.js` handler.
- **Before → after:** Website Enquiry form markup was present but the shared JavaScript handler was absent; it now uses the same shared validation and secure submission flow as Online Solutions Enquiry, Contact, Partner With Us and eMenu Demo Request.
- **Design / brand impact:** No visual design, branding, typography, layout or content changes.
- **User journey impact:** Restores client-side validation, duplicate-submit protection, submit status, and POST to the existing enquiry endpoint using the page's existing `data-form-type="website"`. No endpoint or backend behavior was changed.
- **SEO checks:** No metadata, canonical, schema, sitemap or content changes.
- **AEO checks:** No content changes.
- **Technical checks:** Static audit checked the website's dedicated enquiry pages, contact, partnership and eMenu demo forms. All those pages now reference the shared handler. Account signup pages are separate authentication flows and intentionally do not use `webform.js`.
- **Verification performed and result:** Confirmed the missing script in the source and added the same shared handler used by the other forms. A live submission test could not be performed; Supabase project access denied inspection of the Edge Function in this session.
- **Commit:** `622874e19b7bfcbdb85c67e8eda2b67cf1235c14`.
- **Deployment:** Not verified.
- **Open issues / follow-up:** Test the Website Enquiry form on the deployed site and confirm the backend accepts the current `website` form type.


### 2026-12-09 — Keep webinar registration payload within the existing Online Solutions form schema

- **Reason / request:** The user specifically requested the existing Online Solutions form and submission flow, with a webinar-specific subject to distinguish the enquiry.
- **Files and pages affected:** Updated `webinars/index.html`.
- **Before → after:** Removed additional webinar-specific hidden payload fields whose backend column support could not be verified. The webinar identity is now carried through the existing `solution_type` field, which is part of the Online Solutions form, while `form_type=online_solutions` remains unchanged.
- **Design / brand impact:** No visual changes.
- **User journey impact:** The existing form fields, validation and endpoint remain the same; the selected enquiry subject clearly identifies this specific webinar.
- **SEO checks:** Replaced incomplete Event structured data (no published session date/time exists yet) with CollectionPage + ItemList + CreativeWork markup. No invented schedule data is present.
- **AEO checks:** Structured data continues to describe the webinar directory and current session without claiming an unannounced event date.
- **Technical checks:** No backend or database schema change. Supabase connector permission denied access to inspect the deployed Edge Function, so server-side acceptance still requires a live test.
- **Verification performed and result:** Static source review confirms only existing Online Solutions field names are sent by the form; the unique webinar subject is included in the existing `solution_type` field.
- **Commit:** `8edced9c2b7b28e21bee9b43d05d3b8333256dff` (shared form handler); page, calendar script and styles committed in the same implementation sequence.
- **Deployment:** Not verified.
- **Open issues / follow-up:** Submit a live test registration and verify the record appears correctly in the existing enquiry system.


### 2026-12-09 — Add preferred Sunday and fixed weekly webinar time to registration

- **Reason / request:** User specified a recurring weekly webinar every Sunday from 4:00 PM to 5:00 PM India time, with the registrant choosing the Sunday date. Availability must be checked before sending the payment QR; payment verification is required before final seat confirmation.
- **Files and pages affected:** Updated `webinars/index.html`, `webinars/webinars.js`, `webinars/webinars.css`, and shared `webform.js`.
- **Before → after:** Registration previously collected general contact/business details without a requested session date. It now requires a future Sunday date, displays the fixed 4:00–5:00 PM IST schedule, rejects non-Sunday dates, and carries the requested date/time inside the existing `message` field to avoid adding an unverified backend column.
- **Design / brand impact:** Added a page-scoped date input and availability note using existing ZenVentora form styles; no global page layout or brand system changes.
- **User journey impact:** Registrant chooses the requested Sunday; the form clearly explains that ZenVentora checks availability, sends the ₹99 QR only if the slot is available, and confirms the seat only after payment verification. If full, staff should offer another Sunday.
- **SEO checks:** Updated visible webinar schedule and registration instructions; canonical, OG, sitemap and page URL unchanged.
- **AEO checks:** FAQ and registration copy now state the recurring Sunday 4:00–5:00 PM IST schedule. No specific dates or availability claims are fabricated.
- **Technical checks:** Client-side validation accepts only future Sundays. The selected date and fixed time are appended to the existing `message` payload, leaving `form_type=online_solutions` and existing endpoint unchanged. Supabase database and Edge Function permissions were denied, so automatic per-date capacity/availability lookup, race-safe seat reservation, and automatic “full / available” response are not implemented or claimed.
- **Verification performed and result:** Static source checks only; live iPhone date-picker behavior and backend persistence were not tested.
- **Commit:** `3d1d70256ab8b5a75b7814d0c4bf669ad04155ea` (message formatting follow-up).
- **Deployment:** Not verified.
- **Open issues / follow-up:** Requires Supabase access and an agreed seat capacity per Sunday to implement authoritative availability and prevent overbooking. QR dispatch/payment confirmation automation also requires backend workflow integration.


### 2026-12-09 — Correct webinar card and FAQ section alignment

- **Reason / request:** User screenshots showed the single webinar card sitting at the far left of a three-column grid with excessive empty space, and the FAQ list centred independently of its left-aligned section heading.
- **Files and pages affected:** Updated `webinars/webinars.css` only.
- **Before → after:** Webinar cards now use responsive auto-fit columns with a capped card width and centred row alignment, so one card is centred and multiple cards form balanced centred rows. FAQ list now starts on the same content alignment line as its heading while retaining a readable maximum width.
- **Design / brand impact:** Kept existing typography, colours, card visuals, spacing language and components. Scoped all overrides to `.webinars-page`; no global styles or other page layouts changed.
- **User journey impact:** Card action and FAQ interactions unchanged; only section alignment corrected.
- **SEO checks:** No content, URL, metadata, canonical, sitemap or structured-data changes.
- **AEO checks:** No content or schema changes.
- **Technical checks:** Responsive CSS includes a single-column mobile fallback and preserves auto-fit behavior as more webinar cards are added.
- **Verification performed and result:** Reviewed both supplied 2048px screenshots and the existing webinar CSS. Source-level CSS change committed; browser rendering at the screenshot viewport sizes has not been run in this session.
- **Commit:** `486658683a75e745e2ec81170da83ebe29679c80`.
- **Deployment:** Not verified.
- **Open issues / follow-up:** Verify the live desktop and mobile render after deployment.


### 2026-12-09 — Match Webinar footer social icons to the global site footer

- **Reason / request:** The Webinar page footer showed social network names as text inside fixed circular icon buttons. Long names wrapped and overflowed, unlike the SVG icon buttons used on the homepage and other ZenVentora pages.
- **Files and pages affected:** Updated `webinars/index.html` only; change is scoped to the Webinar page footer's social-links markup.
- **Before → after:** Replaced text-only Instagram, Facebook, X, YouTube and LinkedIn anchors with the same SVG icon markup and accessible labels/titles used in the existing Online Solutions footer. Added the same Reddit icon/link so the social set matches the main site footer.
- **Design / brand impact:** Reuses the existing global `.footer-social` and `.footer-social-link` styles and exact site-wide icon treatment; no new styling system or page-wide layout changes.
- **User journey impact:** Social links remain external links with the same destinations, open-in-new-tab behavior and accessible names.
- **SEO/AEO checks:** No page metadata, content, canonical, structured data, sitemap or llms.txt changes.
- **Technical checks:** Static source comparison confirms the Webinar footer now uses the same SVG-based social icon markup as the Online Solutions footer, including Reddit.
- **Verification performed and result:** Source-level markup comparison only. Live desktop/mobile visual rendering not available in this session.
- **Commit:** `eb5476345db2a5259008face003634f9fc9628b3`.
- **Deployment:** Not verified.
- **Open issues / follow-up:** Verify after deployment on desktop and mobile; confirm all six icon links render in one consistent flex row/wrap pattern.


### 2026-12-09 — Fix Webinar footer social icon wrapping and refresh cached shared styles

- **Reason / request:** User screenshot showed social names (Instagram, Facebook, YouTube, LinkedIn) wrapping into narrow vertical text inside the footer's circular buttons rather than matching the SVG icon row on other pages.
- **Files and pages affected:** Updated `webinars/webinars.css` and `webinars/index.html`; styles are strictly scoped to the Webinar footer.
- **Before → after:** Footer social links had the correct SVG markup in the repository, but their rendered anchor sizing/wrapping could still collapse at the narrow footer grid width or while cached CSS was served. Added explicit flex-basis, fixed width/height, non-wrapping icon-only anchor sizing, and explicit SVG display/dimensions. Updated stylesheet query versions to force browsers to fetch the latest shared and webinar CSS.
- **Design / brand impact:** Retains the same circular SVG social icon appearance, sizing and colors used across ZenVentora pages. No global footer styles or other pages changed.
- **User journey impact:** All six social destinations remain accessible and clickable; accessible aria-label/title attributes remain in the HTML.
- **SEO/AEO checks:** No page content, metadata, canonical, structured data, sitemap or llms.txt changes.
- **Technical checks:** CSS scoped under `.webinars-page .site-footer`; icons remain inline SVGs, links retain accessible names. No text labels are rendered inside the icon circles.
- **Verification performed and result:** Source markup and CSS cascade inspected. Live browser rendering after deployment remains unverified.
- **Commit:** `4600f6ee0e9e44cd1eedfe49017eae5469073784` (page cache-bust update; footer CSS committed in the same change sequence).
- **Deployment:** Not verified.
- **Open issues / follow-up:** Confirm rendered icon row at desktop, tablet and mobile widths after deployment.


### 2026-12-09 — Match webinar FAQ and session directory alignment to established site pattern

- **Reason / request:** User asked for the Webinar FAQ accordion to follow the same visual pattern as the other ZenVentora pages and requested the upcoming-session/card section to look more balanced and intentional.
- **Files and pages affected:** Updated `webinars/webinars.css` only; all selectors are scoped to `.webinars-page`.
- **Before → after:** FAQ rows previously appeared as plain divider-only lines with a narrower, independently positioned list. They now use the established Online Solutions FAQ treatment: centered section heading, full-width (max 1076px) white accordion cards, subtle border/shadow, rounded corners, teal plus/minus indicator, consistent spacing and mobile padding. The upcoming webinar section heading and supporting text now form a centered stack above a centered responsive card grid; the card width is capped for a balanced single-card state and future multi-card rows.
- **Design / brand impact:** Reuses existing ZenVentora ink/teal/muted palette, typography, radius and shadow language from the existing FAQ design. No global CSS or unrelated pages changed.
- **User journey impact:** FAQ open/close behavior, webinar card actions, direct modal links and registration flow are unchanged.
- **SEO checks:** No page copy, URL, metadata, canonical, sitemap, OG or structured-data changes.
- **AEO checks:** No FAQ content or schema claims changed.
- **Technical checks:** Scoped responsive CSS only; no JavaScript or form behavior changed.
- **Verification performed and result:** Compared the existing Online Solutions FAQ CSS with the Webinar FAQ markup and reviewed the supplied 2048×975 screenshot. Source-level styling updated; live browser visual regression testing remains pending.
- **Commit:** `3443ec2b486c20b200f22235def2ad8f3327306e`.
- **Deployment:** Not verified.
- **Open issues / follow-up:** Verify deployed desktop/mobile rendering after the site rebuild.


### 2026-12-09 — Keep webinar required markers inline with field labels

- **Reason / request:** User screenshots showed the required red asterisk wrapping onto a separate line below labels (for example, “Full name”), unlike the unified form-label treatment on other ZenVentora pages.
- **Files and pages affected:** Updated `webinars/webinars.css` only; scoped to the Webinar registration form.
- **Before → after:** Required markers now remain inline beside their label text on the same baseline, while longer label text can still wrap naturally within the available field width.
- **Design / brand impact:** Matches the shared webform label typography, spacing and red required-marker treatment; no shared form stylesheet or other page was changed.
- **User journey impact:** No field names, validation, form submission, or registration behavior changed.
- **SEO checks:** No content, metadata, URL, sitemap or structured-data changes.
- **AEO checks:** No content or FAQ changes.
- **Technical checks:** CSS-only, page-scoped change.
- **Verification performed and result:** Compared both supplied screenshots and inspected the shared `webform.css` label/required-marker rules plus the Webinar form markup. Source-level correction committed; live browser rendering still needs deployment verification.
- **Commit:** `b888f56e7120ea7ef6fe60224546e1b33fc11172`.
- **Deployment:** Not verified.
- **Open issues / follow-up:** Confirm the label/asterisk alignment on the deployed Webinar modal at desktop and narrow mobile widths.


### 2026-12-10 — Complete Webinar SEO, AEO, structured data, sitemap and offer-flow alignment

- **Reason / request:** User requested a full checklist of anything missing, including schema, SEO/AEO, sitemap, offers and all relevant discovery surfaces.
- **Files and pages affected:** Updated `webinars/index.html`, `sitemap.xml`, and `llms.txt`.
- **Before → after:** Webinar metadata and page copy did not consistently surface the weekly Sunday 4:00–5:00 PM IST schedule. How-it-works steps did not clearly separate availability review, QR payment and final confirmation. Structured data described a generic collection and single creative work but omitted the recurring weekly event schedule, ₹99 Offer, and FAQ structured data. Sitemap lastmod was 2026-12-09 and did not include the webinar illustration. llms.txt stated that webinar timing should not be inferred and omitted the now-confirmed weekly schedule.
- **Content / offer changes:** Clarified the current webinar offer as ₹99 per participant, every Sunday 4:00–5:00 PM IST. Explicitly separated it from the unrelated ₹1,999 website-development starting offer. Explained that the selected date is subject to availability review, QR is sent only if a seat is available, no payment is collected in the form, and final confirmation follows payment verification. Added a full-slot alternative-Sunday FAQ.
- **SEO checks:** Updated OG and Twitter descriptions with the weekly schedule and ₹99 fee; canonical URL remains `https://zenventora.in/webinars/`. Updated sitemap lastmod to 2026-12-10 and added the webinar illustration as an image entry. Kept the direct popup URL out of the canonical sitemap as it is a query-parameter variant of the main page.
- **AEO checks:** Added clear answer-first information about price, recurring schedule, date selection, availability, payment timing, confirmation and full-session handling to the visible page and llms.txt.
- **Schema checks:** Replaced the single CollectionPage JSON-LD with a graph containing CollectionPage, EventSeries, weekly Schedule (Sunday 16:00–17:00, Asia/Kolkata), OnlineEventAttendanceMode, VirtualLocation, Organization, ₹99 INR Offer, and FAQPage entries matching visible FAQ content. No specific calendar date, seat count, guaranteed availability or payment automation is fabricated.
- **Internal linking:** Existing shared navigation/footer injection in `zenventora.js` already inserts the Webinar link across site pages; Webinar page also links to Online Solutions, contact/enquiry, privacy and terms. No unrelated page markup changed.
- **Technical / schema limitations:** Automatic slot-capacity lookup, race-safe reservation, QR dispatch and payment confirmation remain manual because Supabase Edge Function/database access is unavailable. Schema represents the recurring advertised schedule, not live seat inventory.
- **Verification performed and result:** Source-level inspection of current page, sitemap, robots.txt, llms.txt and shared navigation script. Verified existing `robots.txt` points to the canonical sitemap and the Webinar page has index/follow metadata and canonical. Live structured-data validator, Search Console, deployed page, image crawler fetch and registration backend were not accessible/verified.
- **Commit:** `e3138bdeb1bf3cded0d1b50cb73e32602120c15b` (webinar page/schema), `77efa0e4cbaafc5baeae8e8591b17943e680e9e8` (sitemap), `2e6cea600e65239d338357402951707e3f839b97` (llms.txt).
- **Deployment:** Not verified.
- **Open issues / follow-up:** Validate JSON-LD on deployed URL; test direct query-parameter popup; confirm sitemap is fetched by search engines; test a real registration and manual availability/payment process. Consider a dedicated 1200×630 webinar social preview image (current OG image remains the site's existing brand image).


### 2026-12-10 — Finalize Webinar metadata and FAQ schema parity

- **Reason / request:** Final validation found the visible FAQ included a registration-contact question that was not yet represented in FAQPage JSON-LD. The page description and keyword set also needed the confirmed weekly schedule and ₹99 webinar offer.
- **Files and pages affected:** Updated `webinars/index.html` only.
- **Changes:** Refined meta description and keywords for the Sunday 4–5 PM IST session and ₹99 fee. Added the visible registration-contact FAQ to FAQPage JSON-LD so structured data matches all visible FAQ entries.
- **Verification:** Re-parsed the JSON-LD after the update and checked visible FAQ/schema parity at source level. Live rich-result validation remains pending.
- **Commit:** `cdf057ad6d8e732e9acbd936f61fbdd27574703a`.
- **Deployment:** Not verified.


### 2026-12-12 — Hide fixed Online Solution field on webinar registration

- **Request:** The webinar registration form should not ask visitors to select an Online Solution. Keep the existing webinar-specific value and send it invisibly with the submission.
- **File changed:** `webinars/index.html`.
- **Before:** A visible required dropdown exposed unrelated Online Solution choices on the webinar form.
- **After:** Replaced only that webinar-specific dropdown block with a hidden `solution_type` input carrying the fixed value `Webinar registration: Build Your Online Business & Digital Growth Skills`.
- **Data compatibility:** Kept the existing field name and value semantics, `form_type=online_solutions`, existing shared form validation, and existing submission handler. The hidden value is excluded from user-facing validation and remains included in `FormData` submission.
- **Scope control:** No shared Online Solutions form, other page, header, footer, styling, schedule, price, or registration flow changed.
- **Verification:** Source-level check confirms the visible selector and its required-field error are removed from the webinar form, while the hidden `solution_type` input remains. Live submission/backend receipt not independently tested.
- **Page commit:** `3a49112a60006cabd03ad530024f0d99b9706477`.
- **Deployment:** GitHub commit completed; live deployment not yet verified.


## 2026-12-12 — Webinar registration routing, form endpoint, and layout hardening

- Corrected the public website form endpoint and publishable key to the connected, active Supabase project `zcqncbdfurhlnspzziyd` (`Zenventora's Project`); the previous endpoint referenced a project unavailable to the connected account.
- Added a dedicated `webinar_registration` form type to the existing `submit-website-enquiry` Edge Function. It has its own subject and required-field validation rather than being classified as a generic Online Solutions enquiry.
- Added server-side validation for the preferred session date: ISO date format, a future date, and Sunday-only selection in the Asia/Kolkata timezone. The selected date is retained in the enquiry record's message and included in the notification details.
- Updated the webinar form to submit its selected date as a separate payload field and use the dedicated form type.
- Hardened the webinar footer grid and social icon row against narrow-column text wrapping; refined webinar card section alignment and refreshed CSS/JS cache versions.
- Updated `llms.txt` to describe the dedicated webinar registration route and updated the webinar sitemap last-modified date.
- Verification performed: inspected the active Supabase project, confirmed the Edge Function is active, checked the `website_enquiries` schema and aggregate submission counts, and reviewed the existing RLS/security advisor findings.
- Not yet verified: live browser submission, Resend delivery, payment QR/manual availability workflow, and production deployment. The current booking process remains a manual availability review; no seat capacity was invented.


## 2026-12-12 — Site-wide webinar cross-linking

- Added a direct Webinars link to the main navigation and footer across the homepage, contact, partner, legal, website, online-solutions, eMenu and eMenu demo pages.
- Kept each link relative to its page directory so nested pages resolve to `/webinars/` correctly.
- This extends the webinar discovery path across the website without merging service-specific enquiry journeys.
- Verification: checked the 17-page repository HTML inventory and identified the pages with intentionally standalone layouts (signup and redirect-only legacy routes), which were not given the shared navigation.
- Deployment and live visual verification remain pending.


## 2026-12-12 — Website enquiry backend support and source tracking

- Found that the Website Development Enquiry form submitted `form_type=website`, but the active Edge Function did not define a `website` form configuration. This could cause valid website enquiries to be rejected as an unknown form type.
- Added a dedicated Website Development Enquiry configuration with server-side required-field validation for full name, email, phone, country code, website type, and project requirement.
- Added server-side capture of website type, budget, target launch timeline, existing website, and requested features into the saved enquiry details and notification content.
- Deployed `submit-website-enquiry` version 10 to the active `Zenventora's Project` Supabase project.
- Added the deployed Edge Function source to `supabase/functions/submit-website-enquiry/index.ts` so future changes can be reviewed against repository history.
- Confirmed the six public form categories now have matching backend configurations: contact, partner, website, online_solutions, webinar_registration, and emenu_demo.
- Not yet verified: successful live submissions for each form, Resend notification delivery, and browser-level validation/error states. Do not treat this as a completed end-to-end test.


## 2026-12-12 — Final webinar directory heading alignment

- Matched the webinar directory heading and supporting description to the centered section-heading treatment used by the webinar FAQ.
- Kept the single webinar card centered with a controlled maximum width and responsive single-column behavior.
- Footer icon sizing and grid wrapping remain explicitly constrained to prevent social labels from collapsing into vertical text.
- Verification: checked the CSS selectors and responsive overrides in the repository source. Live device/browser screenshot verification remains pending.


## 2026-12-12 — Shared Supabase eMenu table exposure hardening

- Security advisor review identified nine Prisma-managed eMenu tables in the shared Supabase project with RLS disabled and broad grants to `anon` and `authenticated`: `_prisma_migrations`, `users`, `sessions`, `otps`, `businesses`, `categories`, `menus`, `products`, and `qr_codes`.
- Inspected the eMenu server architecture: it uses Express + Prisma through the trusted server-side `DATABASE_URL`, documented with the `postgres` database owner; the browser client calls the Express `/api` routes rather than querying these tables directly through Supabase.
- Enabled RLS and revoked table privileges from `PUBLIC`, `anon`, and `authenticated` on the nine private tables. This closes direct Data API access while retaining the trusted server connection.
- Verified all nine tables now have RLS enabled and zero table grants to `anon`, `authenticated`, or `PUBLIC`. The Supabase advisor no longer reports `rls_disabled_in_public` findings for these tables.
- Added the equivalent Prisma migration to the eMenu repository at `server/prisma/migrations/20261212090000_secure_public_api_tables/migration.sql`.
- Remaining advisor items: RLS-enabled private tables without policies (intentionally inaccessible through browser roles) and Supabase Auth leaked-password protection disabled. These require separate review/configuration.


## 2026-12-12 — SEO, canonical, sitemap and offer consistency

- Corrected the eMenu marketing page canonical to its own main-site URL `https://zenventora.in/emenu/`; the eMenu application remains separately identified at `https://emenu.zenventora.in/`.
- Refreshed sitemap `lastmod` values for pages changed during the site-wide navigation and webinar updates.
- Added `noindex,follow` to the standalone signup utility pages so account-creation screens are not treated as search landing pages.
- Updated `llms.txt` so the webinar registration flow points to the dedicated Webinar Registration form, not the Online Solutions enquiry form.
- Clarified the three separate offers: basic website development from ₹1,999, Online Solutions from ₹3,999, and the current webinar at ₹99 per participant. No prices were merged.
- Verification: checked canonical, robots, structured-data presence, sitemap URLs and offer strings across the current public HTML inventory. Live crawler/index status is not verified from this repository inspection.


## 2026-12-12 — eMenu marketing canonical verification

- Corrected the eMenu marketing landing page canonical to `https://zenventora.in/emenu/`, matching its public route in the main-site sitemap.
- Kept `https://emenu.zenventora.in/` as the separate eMenu application URL in the page's product links and `llms.txt`.
- Confirmed the eMenu signup utility route is `noindex,follow`.


## 2026-12-12 — Webinar date restrictions and submission handling

- Fixed the date picker so past dates are never selectable; only Sundays are valid.
- The current Sunday is selectable only before 3:00 PM India Standard Time. At or after 3:00 PM IST, the current session closes and the next available Sunday becomes the minimum date.
- Date availability is calculated in `Asia/Kolkata`, not the visitor device's local timezone, and is recalculated when the date field receives focus and at form submission.
- Added matching server-side validation so a manually altered request cannot submit a past Sunday or today's session after the 3:00 PM cutoff.
- Added a dedicated nullable `webinar_date` column to the enquiry record so the selected session date is queryable as structured data, not only embedded in the message.
- Improved generic date validation to use UTC-safe date parsing and the same minimum date.
- Submission investigation: the current form script has no explicit timeout and its error handling surfaces raw fetch/network failures. Supabase logs currently show no recent Edge Function invocation records for the reported failure, so the exact historical browser error cannot be proven. The patch adds clearer timeout/network handling and a reference code in the success response.
- End-to-end test with a real browser submission remains required; do not claim a real customer registration was submitted.


## 2026-12-12 — Webinar date persistence and clearer form response

- Added `webinar_date` as a dedicated `date` column in `public.website_enquiries` with an index for webinar registrations; existing rows are preserved.
- Deployed Edge Function version 11 with server-side IST-aware Sunday cutoff validation and structured selected-date persistence.
- Improved the shared webform request handling with a 20-second timeout, explicit network/timeout/server error messages, safe response parsing, and display of the saved enquiry reference after successful submission.
- Verified the Edge Function is ACTIVE at version 11 and the database migration succeeded.
- No actual customer/test registration was submitted, so final browser-to-database end-to-end confirmation remains pending.


## 2026-12-12 — Webinar date-picker guidance

- Updated the registration date hint and FAQ/schema copy to explain the 3:00 PM IST same-day registration cutoff.
- Clarified that past dates and closed sessions cannot be selected and that all Sunday bookings remain subject to availability confirmation.

## 2026-12-12 — Site-wide SEO, AEO and LLM audit

- Audited the complete public HTML route inventory against canonical URLs, robots directives, sitemap entries, page titles/descriptions, Open Graph/Twitter metadata, H1 presence, image alt text and JSON-LD syntax.
- Found and repaired malformed JSON-LD on `/website/`: the FAQPage graph was missing its final closing delimiters, so the structured data could not be parsed as valid JSON. Validated the repaired JSON-LD with a strict JSON parser.
- Aligned homepage Open Graph and Twitter titles/descriptions with the actual homepage title and service positioning; removed outdated social-preview copy that described a narrower retail-only service scope than the current homepage introduction.
- Confirmed the repository contains `robots.txt` with a sitemap reference, `sitemap.xml`, and a substantial `llms.txt` covering the business, core pages, service categories, product links, enquiry routing, pricing distinctions, and webinar registration flow.
- Confirmed all primary indexable landing pages checked have canonical URLs and a single H1; image elements checked include alt attributes. Signup utilities are marked `noindex,follow` and are intentionally excluded from the sitemap. Legacy `/website-solutions/` paths are redirect-only and the canonical `/website/` routes are the sitemap targets.
- Sitemap inventory reviewed against the repository route tree: homepage, contact, legal pages, online-solutions, website, eMenu, webinars, and their public enquiry/demo routes are represented. No additional canonical public landing page was identified as missing from the current sitemap.
- Limitations: repository-level validation does not prove Google Search Console indexing, rich-result eligibility, external crawler access, live deployment, backlink authority, or actual ranking/AI citation outcomes. Those require live crawl and platform data.

## 2026-12-12 — Search snippet and social metadata alignment

- Tightened homepage, Website, Online Solutions and eMenu meta descriptions to concise, page-specific summaries while preserving visible service and pricing claims.
- Aligned the Website and Online Solutions Open Graph and Twitter descriptions with their page-level search descriptions so shared previews no longer use inconsistent summaries.
- Shortened the eMenu page title to a focused QR-menu phrase and aligned its social preview title and descriptions with the canonical marketing page.
- Added the missing Twitter card title and description to the Website Development Enquiry page.
- Kept visible page content, pricing distinctions, canonical URLs, sitemap routes and navigation unchanged; no keyword stuffing or unsupported ranking guarantees were added.

# Project Changelog

## 2026-12-15 — Main website architecture redesign (Phase 1)
- Created isolated development branch: `feat/main-website-architecture-redesign`.
- Updated the main website navigation to the approved Products, Services, Solutions, and Webinars structure.
- Added the three approved product entries: SiteRadar, eMenu, and ZenVentora POS (marked Coming soon where a public destination is not yet available).
- Added Hospital Management and Restaurant Management as planned solution destinations; landing pages remain part of the next implementation phase.
- Added a continuous trusted-brand logo marquee immediately below the homepage hero, using existing client brand assets already present in the client-project showcase.
- Left the existing client-project showcase content and slider untouched.
- Preserved the current Zoho Consulting Partner hero positioning.
- CTA rule: signup page action is “Sign up”; Free-plan CTA may say “Get Started Free”; paid-plan CTA may use “Get Started” / “Getting Started” as appropriate.
- Pending QA: verify external logo availability and desktop/tablet/mobile rendering; audit footer, inner-page navigation, account flows, webinar registration, enquiry forms, sitemap and SEO before release.

- Updated both common and eMenu signup form submit-button labels to the requested exact wording, “Sign up”; this does not change authentication logic or account provisioning.


## 2026-12-15 — Main-site navigation and solution destinations (same-day completion pass)
- Standardized the main ZenVentora website navigation across pages to Products, Services, Solutions, and Webinars, retaining Partner With Us and Contact as direct links.
- Added footer navigation groups for Products, Services, Solutions, and Webinars while retaining the existing contact, social, legal and brand footer content.
- Added public Hospital Management and Restaurant Management information pages. Both are explicitly marked in development; no unverified capabilities, integrations, release dates or pricing are claimed.
- Added both public solution pages to the root sitemap and described the approved product/solution destinations in llms.txt.
- Corrected the eMenu signup form's back-to-form state so its submit button continues to read “Sign up”.
- Product navigation is limited to SiteRadar, eMenu and ZenVentora POS. POS is marked coming soon. SiteRadar is linked to its product domain; eMenu retains its existing marketing and application routes.
- Preserved the existing enquiry forms, webinar registration markup and signup/authentication logic; no backend credentials or form endpoints were changed.
- QA status: source-level checks only. Browser/device rendering, external logo availability, live form submissions, authentication journeys and production deployment require separate verification.


## 2026-12-15 — Main-site QA and messaging refinement
- Clarified the homepage messaging so Zoho POS retail and restaurant offerings are presented as separate product paths, with retail workflows kept distinct from restaurant workflows.
- Updated the homepage hero, introduction, Zoho Consulting Partner copy, POS section, solution cards, partner network and FAQ wording to reflect the separate product paths without removing either official Zoho POS destination.
- Updated the homepage sitemap last-modified date to 2026-12-15.
- Changed the shared mobile navigation to use delegated click handling, so dynamically injected navigation links close the mobile menu after selection.
- Preserved the existing website, online-solutions, eMenu, contact, partner, webinar, enquiry, demo, signup, and authentication flows and their existing form endpoints.
- QA completed at source level: route inventory, canonical page titles/descriptions, form presence, shared navigation injection, sitemap entries, and source diffs reviewed. Live browser/device rendering, live form submissions, external asset availability, and production deployment remain to be verified separately.


## 2026-12-15 — AEO product entity clarification
- Added a dedicated Zoho POS Consulting section to llms.txt.
- Documented the separate official Zoho POS for Retail and Zoho POS for Restaurants destinations and their distinct workflow focus.
- Clarified the difference between Zoho POS for Restaurants, ZenVentora eMenu, and the planned ZenVentora Restaurant Management solution.


## 2026-12-23 — Add mandatory AI-readable Markdown page companions

- **Request:** Maintain a Markdown companion for every HTML page so AI systems and developers can consume page content without relying only on rendered markup.
- **Changes:** Added sibling Markdown companions for all 32 HTML files, including noindex and redirect pages. Added a page-by-page Markdown index to `llms.txt`, aligned the XML sitemap with indexable canonical pages, clarified crawler access in `robots.txt`, and introduced a repository rule plus CI validation.
- **Policy:** Any future page creation, edit, rename, redirect, or retirement must update the corresponding Markdown, AI index, sitemap, canonical and robots metadata in the same change.
- **Scope:** Markdown mirrors visible page content and page status; it does not create new claims or override the canonical HTML page. Noindex pages remain out of the sitemap and indexable AI page list.


## 2026-12-23 — Extend structured data and complete AI-readability audit

- Added BreadcrumbList structured data to eMenu pricing, Site Radar features/pricing/demo, Hospital Management and Restaurant Management pages.
- Added Open Graph and Twitter card metadata to the two solution landing pages.
- Added a repository-wide audit report at `SEO_AI_AUDIT.md` documenting the 32-page inventory, indexability boundaries, discovery files, existing strengths and remaining quality work.
- Strengthened CI to check visible H1-H3 heading parity as well as Markdown companion coverage, canonical sitemap entries and llms.txt references. Added the missing webinar modal heading/details to the webinar Markdown companion after the check identified it.


## 2026-12-24 — Product pages, plans and country-based pricing

- Reworked eMenu, SiteRadar and POS pricing pages around Free and Standard plans, with a 30-day Standard trial and monthly/yearly billing switch.
- Added shared country detection and a single JSON pricing source: India visitors see INR; visitors elsewhere see USD.
- Applied the approved eMenu (₹99/$1), SiteRadar (₹199/$2) and POS (₹199/$2) Standard monthly prices; annual billing is 10 monthly payments.
- eMenu Free plan states five menu changes per month; Standard states unlimited changes.
- Added one-time Website Development and Online Solutions starting fees (₹1,999/$20 and ₹3,999/$40) with separate monthly maintenance tiers.
- Kept webinars as one-time per-registration payments.
- Replaced product signup routes with enquiry/contact routes while product plan activation is handled by the team.
- Rebuilt Hospital Management and Restaurant Management as requirement-led solution pages with contact CTAs.
- Added real-world product-context photography with Unsplash attribution; no generated mock product screenshots.
- Updated affected Markdown companions and validated HTML/Markdown heading parity.
- Note: eMenu's product backend still has a ₹49 INR-only Razorpay default; public checkout remains contact-led until billing is aligned. SiteRadar/POS plan limits require backend enforcement before self-serve sales.
