# AI-readable page documentation policy

## Objective

Keep ZenVentora understandable to people, search engines, AI assistants and developers by maintaining a text-first Markdown companion for every HTML route. Markdown is a complementary reading and retrieval format; the canonical HTML page remains the public user experience.

## Required one-to-one page rule

- Every `.html` file must have a sibling `.md` file at the same relative path (replace only the extension).
- Examples: `index.html` → `index.md`; `emenu/features.html` → `emenu/features.md`; `solutions/hospital-management/index.html` → `solutions/hospital-management/index.md`.
- This includes noindex pages and redirect/legacy pages. Their Markdown must clearly state their noindex or redirect status.
- Do not create Markdown for a route that does not exist, unless it is an intentional standalone guide.

## What each Markdown companion must contain

Use YAML front matter with: `title`, `source`, `canonical`, `robots`, and `last_reviewed`. Then include the page title, a concise accurate description, and a structured Markdown representation of the visible page content: headings, paragraphs, lists, key facts, FAQs, and meaningful links. Keep the page's product status, feature availability, prices, dates, limits, eligibility and CTA wording aligned with HTML. Do not add claims that are not present on the canonical page.

## Every page change checklist

1. Create or update the HTML page.
2. Create or update its sibling Markdown companion in the same commit.
3. Check title, meta description, canonical URL, robots directive, headings, visible copy, internal links and structured data.
4. Add or update the canonical URL in `sitemap.xml` only when the page is indexable. Remove old URLs after route changes.
5. Add or update the page and its Markdown link in `llms.txt` when it is indexable. Keep noindex pages in the maintenance-only section, not the public indexable list.
6. Update `robots.txt` only when crawl policy changes; do not block the Markdown companions or public canonical pages.
7. Run `python scripts/check_ai_content_parity.py` and review its output before merging.
8. Update `PROJECT_CHANGELOG.md` for material page/documentation changes.

## Discovery and trust principles

- Write for people first. Markdown is not a substitute for useful visible HTML content.
- Use one clear canonical URL per page and avoid duplicate indexable variants.
- Use structured data only when it accurately describes visible page content. Never fabricate reviews, ratings, pricing, features, availability or business details.
- Keep internal links descriptive and relevant; connect product overview, features, pricing and demo pages naturally.
- Keep sitemap entries limited to canonical, indexable URLs. Sitemap inclusion is a discovery hint, not an indexing guarantee.
- Keep `llms.txt` concise and current, with links to detailed page companions.
- Treat `last_reviewed` as the Markdown review date. Update sitemap `lastmod` only when the canonical HTML page itself changes materially.
- Never promise Google rankings or AI answer placement.

## Scope exclusions

Account pages, signup flows, private workspaces and error/redirect pages may be documented for maintenance, but must retain the correct noindex/canonical/redirect policy and must not be added to the public sitemap as indexable content.
