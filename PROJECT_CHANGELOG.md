# ZenVentora Website — Project Change Log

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
