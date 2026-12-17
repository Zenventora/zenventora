# ZenVentora Homepage

- **HTML:** `index.html`
- **Stylesheet:** `zenventora.css` (loaded after `styles.css`)
- **Route:** `/`
- **Purpose:** Main brand homepage introducing ZenVentora, services, products, partners and client work.
- **Status:** Existing page; current requested visual refinements implemented on branch, browser/live QA pending.
- **Last updated:** 2026-12-17.

## Page sections
1. Hero and trust strip.
2. Trusted-by-businesses client logo marquee.
3. Zoho Consulting Partner spotlight and retail/restaurant paths.
4. Services and business solutions.
5. ZenVentora products: Site Radar, eMenu and ZenVentora POS.
6. Partner network.
7. Client work carousel.
8. Process, FAQ, contact CTA and footer.

## Current requested changes (2026-12-17)

### Trusted client logo marquee
- Keep all existing logo image URLs and ordering.
- Show each logo in its original colour and full opacity at all times.
- Remove grayscale styling; do not require hover to reveal original colours.
- Keep the existing continuous auto-scroll animation.
- Preserve the existing pause-on-hover behaviour; hovering over the marquee pauses its movement.
- Reduce horizontal gaps between logos while keeping them visually separated.
- Slightly tighten the marquee's vertical padding.
- Keep the existing reduced-motion behaviour.

### Product cards
- Keep the three existing product cards and their current names, descriptions, links and icons.
- Display Site Radar, eMenu and ZenVentora POS as three separate columns on desktop.
- Use two columns on tablet and one column on narrow mobile screens.
- Keep cards equal-height where possible and maintain readable spacing.
- Do not replace or redesign product logos; owner will provide updated logo assets separately.

## Preservation requirements
- Do not change any other homepage sections or copy as part of this task.
- Do not modify shared header, footer or dropdown behaviour.
- Do not change existing client logos, product links, animation speed or content.
- Keep existing CSS/JS architecture and append narrowly scoped homepage rules.

## QA checklist
- [ ] Client logos display in original colour before hover.
- [ ] Marquee continues auto-scrolling.
- [ ] Hover pauses the marquee and pointer leave resumes it.
- [ ] Logo spacing is tighter without clipping.
- [ ] Desktop product section displays three columns.
- [ ] Tablet product section displays two columns.
- [ ] Mobile product section displays one column without horizontal overflow.
- [ ] Existing product names, copy, links and icons remain unchanged.
- [ ] Other homepage sections remain unchanged.
- [ ] Browser console and network checks pass.
- [ ] Live deployment is verified after merge/deploy.

## Change history
- 2026-12-17: Updated client marquee logo colour/spacing and three-column homepage product layout. CSS change on `homepage/client-logo-colour-and-product-grid`; browser/live QA pending.


## Global footer refresh (2026-12-17)

- Applied the approved dark-theme footer layout consistently across all 32 HTML pages in the repository.
- Layout: ZenVentora brand/intro and updates CTA, Company, Products, Services, and Resources navigation columns; lower row for social links, phone, sales email, copyright, Privacy Policy and Terms & Conditions.
- Visual system: deep navy background, white/light text, teal accents and orange CTA, with responsive grid behaviour for tablet and mobile.
- Shared CSS lives in `styles.css` under the `.zv-global-footer` and `.zv-footer-*` selectors.
- Footer links use root-relative paths so they resolve consistently from nested product and solution routes.
- The updates CTA opens an email to `sales@zenventora.in`; it is not a newsletter database subscription.
- Existing page-specific content above the footer is preserved.
- QA: source-level markup and stylesheet checks pending; browser/device and deployed-site verification required before release.
