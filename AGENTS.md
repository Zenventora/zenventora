# ZenVentora — instructions for AI coding agents

Before changing this repository, read `AI_CONTENT_MAINTENANCE.md`.

## Mandatory page/documentation rule

- Every `.html` page must have a sibling `.md` companion at the same path with only the extension changed.
- Whenever you create, edit, rename, redirect or retire an HTML page, update its Markdown companion in the same commit.
- Keep the Markdown title, description, visible headings, substantive copy, FAQs, links, product capabilities, prices, limits, availability and CTA information aligned with the canonical HTML.
- Preserve YAML front matter: `title`, `source`, `canonical`, `robots`, `last_reviewed`.
- Review `llms.txt` and `sitemap.xml` whenever canonical/indexable routes change. Never put a noindex, private, signup, redirect or 404 route in the indexable sitemap/list.
- Review canonical tags, robots directives, meta descriptions, internal links and accurate structured data on every SEO/content page change.
- Never invent product features, pricing, testimonials, ratings, availability, certifications or search-ranking guarantees.

## Required validation

Run:

```bash
python scripts/check_ai_content_parity.py
```

The check must pass before completing a page change. It validates companion coverage, page source metadata, visible H1-H3 heading parity, canonical sitemap coverage and llms.txt links.

## Scope and safety

- Keep changes focused on the requested page or feature; do not overwrite unrelated work.
- Keep user-facing HTML as the canonical experience. Markdown is the text-first companion, not a replacement for the website.
- Update `PROJECT_CHANGELOG.md` for material changes.
