# ZenVentora SEO and AI-readability audit

**Audit date:** 2026-12-23  
**Repository:** `Zenventora/zenventora`  
**Scope:** All HTML routes, page-level Markdown companions, robots policy, XML sitemap, llms.txt, canonical metadata, Open Graph metadata and structured data.

## Inventory

- 32 HTML files found in the repository.
- 23 canonical, indexable pages.
- 9 noindex, redirect, signup/access or error routes.
- 32 sibling Markdown companions created; noindex and redirect pages are documented but deliberately excluded from indexable discovery lists.
- `llms.txt` links to the 23 indexable HTML pages and their Markdown companions, and separately identifies maintenance-only Markdown files.
- `sitemap.xml` now contains the 23 indexable canonical URLs only.
- `robots.txt` keeps public crawling open and explicitly allows common AI/search crawlers (GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot and Google-Extended).

## Existing strengths retained

- Most public pages already had a page title, meta description and canonical URL.
- Open Graph metadata was already present on most public pages.
- The homepage, contact, partnership, product and service pages already had selected structured data such as Organization, ContactPoint, Product/SoftwareApplication or FAQ data where applicable.
- Existing product status and pricing language is intentionally cautious where availability or final limits are not approved.
- The existing public `llms.txt` overview was retained and extended rather than replaced.

## Improvements made in this pass

1. Added a sibling `.md` file for every HTML route.
2. Added YAML front matter to each companion: title, source path, canonical URL, robots policy and review date.
3. Kept noindex pages and redirects documented for maintenance while excluding them from indexable sitemap and llms page lists.
4. Rebuilt the XML sitemap from canonical, indexable routes.
5. Expanded `llms.txt` with direct HTML and Markdown links for each indexable page.
6. Clarified public and AI crawler access in `robots.txt`.
7. Added `BreadcrumbList` JSON-LD to eMenu pricing, Site Radar features/pricing/demo and the Hospital/Restaurant Management solution pages.
8. Added Open Graph and Twitter card metadata to Hospital Management and Restaurant Management pages.
9. Added `AI_CONTENT_MAINTENANCE.md` and root `AGENTS.md` so future coding work follows the page/Markdown parity rule.
10. Added GitHub Actions validation for page/Markdown coverage, front matter source paths, visible H1-H3 parity, canonical sitemap coverage and llms.txt links.

## Intentional exclusions

- Signup and account access pages remain `noindex`.
- POS demo availability remains `noindex` while public demo booking is not open.
- Legacy redirect pages and the 404 page remain out of the sitemap.
- Legal pages do not need product-specific structured data.
- Markdown companions do not create additional search-indexable canonical pages; they are alternate text-first representations of the HTML page.

## Remaining quality work

- The automated parity check validates all H1-H3 headings, source metadata and discovery references. It does not yet prove paragraph-by-paragraph semantic equivalence. Editors must still review all substantive text, prices, feature limits, FAQs and CTA changes in both formats.
- Review page-specific FAQ/SoftwareApplication/Service schema only where the page visibly supports it. Do not add review stars, ratings, offers, prices or availability claims that are not verifiably visible.
- Recheck production HTTP responses and actual Markdown content types after the hosting deployment finishes.
- Submit the updated sitemap through the relevant search-engine webmaster tools after deployment; sitemap submission is a discovery hint, not a guarantee of indexing or ranking.
- Revisit this audit whenever a new route, product, service, campaign or canonical URL is introduced.

## Validation

GitHub Actions workflow: `.github/workflows/ai-content-parity.yml`  
Local command: `python scripts/check_ai_content_parity.py`

The heading-parity check initially surfaced a hidden webinar modal heading missing from its Markdown companion. That content was added before the latest successful validation run.
