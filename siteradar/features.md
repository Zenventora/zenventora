---
title: "Site Radar Features | Technical SEO Checks and Audit Workflow"
source: "/siteradar/features.html"
canonical: "https://zenventora.in/siteradar/features.html"
robots: "index,follow"
last_reviewed: "2026-12-23"
---

# Site Radar Features | Technical SEO Checks and Audit Workflow

Site Radar features

# Technical SEO findings, backed by page-level evidence.

The current Site Radar crawler performs on-demand static-HTML audits and returns focused technical SEO findings. This page separates shipped checks from capabilities planned for later phases.

[Start with Site Radar](signup.html)[Request a walkthrough](demo.html) Current audit scope ON DEMAND HTTP Status and fetch errors SEO Metadata and headings Links Internal discovery Issues Severity and status
Crawl and discovery

## Understand which public pages the crawler can reach.

### On-demand crawl runs

Start an audit manually from your website workspace. The current release does not run recurring or scheduled audits.

### Robots and sitemap discovery

Read robots.txt and discover sitemap.xml entries before following same-domain internal links.

### Controlled crawl scope

Respect the plan's current page allowance, avoid duplicate URLs and remain within the target website's origin.

### Safe request handling

Reject localhost/private IP targets and unsafe external-domain redirects, with response-size limits and request timeouts.

Technical SEO checks

## Specific checks the current crawler performs.

### HTTP and crawl errors

Record pages that return an unsuccessful HTTP status or cannot be fetched successfully.

### Title tags

Flag missing titles, titles outside the configured length guidance and duplicate title values across crawled pages.

### Meta descriptions

Flag missing descriptions and descriptions that are too short or too long for the current rule set.

### Heading structure

Identify pages with no H1 or more than one H1 heading.

### Canonical and indexability

Identify missing canonical links and pages carrying a noindex directive.

### Mobile viewport and image alt

Flag missing viewport metadata and images without alt attributes. This is a basic metadata check, not a full accessibility audit.

Review and manage

## Keep the audit findings organised.

### Page-level details

Inspect URL, HTTP status, title, description, H1 count, canonical, word count, internal-link count and images missing alt text.

### Severity labels

Group findings by Critical, Warning and Info so teams can review higher-impact issues first.

### Issue status

Move findings between Open, Resolved and Ignored states as work progresses.

### Audit history

Review previous runs, their status, page counts, issue counts and the score calculated from the findings.

### Workspace dashboard

See your own website list, recent audit activity, issue counts and workspace health summary.

### Customer data isolation

Authenticated API reads and writes are scoped by workspace membership. Database constraints also tie audit, page and issue records to the correct workspace and site.

Not in the current release

## Capabilities that are planned, not shipped.

We do not present these as available Site Radar features until the implementation and release checks are complete.

### JavaScript rendering

The crawler reads server-delivered HTML. It does not render client-side JavaScript applications before auditing.

### Performance analysis

Real Lighthouse lab audits and CrUX field data are not integrated in the current release.

### Accessibility and security scanning

Missing image-alt checks are included, but full WCAG/accessibility testing and security vulnerability scanning are not available.

### Scheduled audits and notifications

Recurring crawls, background workers and email notifications are later-phase work. Audits are manual and on demand.

### Exports and team collaboration

PDF/CSV report exports and team invitations are not part of the current product foundation.

### Paid billing

Payment collection and paid subscription activation are not enabled. Free and Standard plan limits are still being confirmed.

## See how the current audit workflow fits your website.

Request a walkthrough or create a Site Radar account through ZenVentora Accounts.

[Request a walkthrough →](demo.html)

---

Source page: [https://zenventora.in/siteradar/features.html](https://zenventora.in/siteradar/features.html)


<!-- HTML heading parity -->
## Page structure

- See how the current audit workflow fits your website.
- Products
- Services
- Solutions
- Company
- Contact
- Follow ZenVentora
