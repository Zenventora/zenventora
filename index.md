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


## Header and footer refinements (2026-12-17)

### Header dropdown
- Desktop dropdowns open on hover and keyboard focus without requiring a click.
- Pointer can move from the trigger into the dropdown without it closing.
- Click/tap remains available on touch and compact/mobile layouts.
- Preserve existing navigation labels, destinations and details-based markup.
- Keep Escape dismissal and mobile menu behaviour.

### Homepage footer
- Reorganize into four clear columns: brand/social, Explore, Our Products, and Contact.
- Include current product and solution destinations without changing their URLs.
- Keep phone, support/sales email, WhatsApp and social profile links.
- Responsive layout: four columns on wide desktop, two on tablet, one on mobile.
- Preserve legal links and copyright row.
- Scope the footer redesign to the homepage footer markup; shared footer styles remain class-scoped.
- Browser and live QA required after merge.
