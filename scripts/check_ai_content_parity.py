#!/usr/bin/env python3
"""Validate ZenVentora HTML/Markdown content parity, sitemap and llms.txt."""
from pathlib import Path
from html.parser import HTMLParser
from html import unescape
import re
import sys
import xml.etree.ElementTree as ET
from urllib.parse import urlparse

ROOT = Path(__file__).resolve().parents[1]
BASE = "https://zenventora.in"

def normalize(value):
    return re.sub(r"[^a-z0-9]+", " ", unescape(value).lower()).strip()

class PageParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.title = False
        self.title_text = ""
        self.meta = {}
        self.canonical = ""
        self.headings = []
        self.heading_tag = None
        self.heading_text = []
        self.skip_depth = 0

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag in {"header", "footer", "nav"}:
            self.skip_depth += 1
        if self.skip_depth:
            return
        if tag == "title":
            self.title = True
        if tag == "meta" and attrs.get("name"):
            self.meta[attrs["name"].lower()] = attrs.get("content", "")
        if tag == "link" and attrs.get("rel", "").lower() == "canonical":
            self.canonical = attrs.get("href", "")
        if tag in {"h1", "h2", "h3"}:
            self.heading_tag = tag
            self.heading_text = []

    def handle_endtag(self, tag):
        if tag in {"header", "footer", "nav"} and self.skip_depth:
            self.skip_depth -= 1
            return
        if self.skip_depth:
            return
        if tag == "title":
            self.title = False
        if tag in {"h1", "h2", "h3"} and self.heading_tag == tag:
            value = normalize(" ".join(self.heading_text))
            if value:
                self.headings.append(value)
            self.heading_tag = None
            self.heading_text = []

    def handle_data(self, data):
        if self.skip_depth:
            return
        if self.title:
            self.title_text += data
        if self.heading_tag:
            self.heading_text.append(data)

def fail(msg):
    errors.append(msg)

errors = []
html_files = sorted(p for p in ROOT.rglob("*.html") if ".git" not in p.parts)
indexable = []
for page in html_files:
    rel = page.relative_to(ROOT)
    md = page.with_suffix(".md")
    if not md.is_file():
        fail(f"Missing Markdown companion: {md.relative_to(ROOT)}")
        continue
    source = page.read_text(encoding="utf-8")
    parser = PageParser()
    parser.feed(source)
    robots = parser.meta.get("robots", "index,follow").lower()
    if not parser.title_text.strip():
        fail(f"Missing title: {rel}")
    if not parser.canonical and "noindex" not in robots:
        fail(f"Missing canonical URL: {rel}")
    if "noindex" not in robots:
        if not parser.meta.get("description", "").strip():
            fail(f"Missing meta description: {rel}")
        if not parser.canonical.startswith(BASE):
            fail(f"Canonical must use {BASE}: {rel}")
        indexable.append((rel, md.relative_to(ROOT), parser.canonical.rstrip("/")))
    md_text = md.read_text(encoding="utf-8")
    if not md_text.startswith("---\n") or "source:" not in md_text[:1000]:
        fail(f"Markdown front matter/source missing: {md.relative_to(ROOT)}")
    if f'source: "/{rel.as_posix()}"' not in md_text:
        fail(f"Markdown source path mismatch: {md.relative_to(ROOT)}")
    md_normalized = normalize(md_text)
    for heading in parser.headings:
        if heading not in md_normalized:
            fail(f"HTML heading missing from Markdown companion ({rel}): {heading}")

sitemap_path = ROOT / "sitemap.xml"
ns = {"s": "http://www.sitemaps.org/schemas/sitemap/0.9"}
sitemap_urls = set()
expected_sitemaps = {
    "sitemap-main.xml",
    "sitemap-emenu.xml",
    "sitemap-pos.xml",
    "sitemap-siteradar.xml",
}
try:
    index_tree = ET.parse(sitemap_path)
    index_root = index_tree.getroot()
    if index_root.tag != f"{{{ns['s']}}}sitemapindex":
        fail("sitemap.xml must be a sitemap index")
        sitemap_files = []
    else:
        sitemap_files = []
        for node in index_root.findall("s:sitemap", ns):
            loc_node = node.find("s:loc", ns)
            if loc_node is None or not loc_node.text:
                fail("Sitemap index contains a sitemap entry without loc")
                continue
            loc = loc_node.text.strip()
            parsed = urlparse(loc)
            if parsed.scheme != "https" or parsed.netloc != "zenventora.in":
                fail(f"Unexpected sitemap host: {loc}")
                continue
            if parsed.query or parsed.fragment:
                fail(f"Sitemap location must not contain query or fragment: {loc}")
                continue
            sitemap_file = (ROOT / parsed.path.lstrip("/")).resolve()
            if ROOT.resolve() not in sitemap_file.parents:
                fail(f"Sitemap path escapes repository root: {loc}")
                continue
            sitemap_files.append(sitemap_file)
        actual_sitemaps = {path.name for path in sitemap_files}
        if actual_sitemaps != expected_sitemaps:
            fail(
                "Sitemap index must reference exactly the main, eMenu, POS and "
                f"SiteRadar sitemap files; found: {sorted(actual_sitemaps)}"
            )
        for sitemap_file in sitemap_files:
            if not sitemap_file.is_file():
                fail(f"Referenced sitemap file does not exist: {sitemap_file.name}")
                continue
            child_tree = ET.parse(sitemap_file)
            child_root = child_tree.getroot()
            if child_root.tag != f"{{{ns['s']}}}urlset":
                fail(f"Nested index or invalid sitemap URL set: {sitemap_file.name}")
                continue
            for node in child_root.findall("s:url/s:loc", ns):
                if node.text:
                    sitemap_urls.add(node.text.strip().rstrip("/"))
except Exception as exc:
    fail(f"Invalid sitemap index or child sitemap: {exc}")
    sitemap_urls = set()

for rel, md_rel, canonical in indexable:
    if canonical not in sitemap_urls:
        fail(f"Indexable canonical missing from product/main sitemap set: {canonical}")
for url in sitemap_urls:
    parsed = urlparse(url)
    if parsed.scheme != "https" or parsed.netloc != "zenventora.in":
        fail(f"Unexpected sitemap URL host: {url}")

llms_path = ROOT / "llms.txt"
llms = llms_path.read_text(encoding="utf-8") if llms_path.exists() else ""
for rel, md_rel, canonical in indexable:
    md_url = f"{BASE}/{md_rel.as_posix()}"
    if md_url not in llms:
        fail(f"Indexable Markdown companion missing from llms.txt: {md_url}")

if errors:
    print("AI content parity check failed:")
    for error in errors:
        print(f"- {error}")
    sys.exit(1)

print(
    f"AI content parity check passed: {len(html_files)} HTML pages, "
    f"{len(indexable)} indexable pages, {len(html_files)} Markdown companions; "
    "all visible H1-H3 headings are represented."
)
