#!/usr/bin/env python3
"""Validate ZenVentora HTML/Markdown, sitemap and llms.txt parity."""
from pathlib import Path
from html.parser import HTMLParser
from html import unescape
import re
import sys
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
BASE = "https://zenventora.in"

class MetaParser(HTMLParser):
    def __init__(self):
        super().__init__(); self.title = False; self.title_text = ""; self.meta = {}; self.canonical = ""
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "title": self.title = True
        if tag == "meta" and a.get("name"): self.meta[a["name"].lower()] = a.get("content", "")
        if tag == "link" and a.get("rel", "").lower() == "canonical": self.canonical = a.get("href", "")
    def handle_endtag(self, tag):
        if tag == "title": self.title = False
    def handle_data(self, data):
        if self.title: self.title_text += data

def fail(msg): errors.append(msg)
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
    parser = MetaParser(); parser.feed(source)
    robots = parser.meta.get("robots", "index,follow").lower()
    if not parser.title_text.strip(): fail(f"Missing title: {rel}")
    if not parser.canonical and "noindex" not in robots: fail(f"Missing canonical URL: {rel}")
    if "noindex" not in robots:
        if not parser.meta.get("description", "").strip(): fail(f"Missing meta description: {rel}")
        if not parser.canonical.startswith(BASE): fail(f"Canonical must use {BASE}: {rel}")
        indexable.append((rel, md.relative_to(ROOT), parser.canonical.rstrip("/")))
    md_text = md.read_text(encoding="utf-8")
    if not md_text.startswith("---\n") or "source:" not in md_text[:1000]: fail(f"Markdown front matter/source missing: {md.relative_to(ROOT)}")
    if f'source: "/{rel.as_posix()}"' not in md_text: fail(f"Markdown source path mismatch: {md.relative_to(ROOT)}")

sitemap_path = ROOT / "sitemap.xml"
try:
    tree = ET.parse(sitemap_path)
    ns = {"s": "http://www.sitemaps.org/schemas/sitemap/0.9"}
    sitemap_urls = {node.text.rstrip("/") for node in tree.findall(".//s:loc", ns) if node.text}
except Exception as exc:
    fail(f"Invalid sitemap.xml: {exc}"); sitemap_urls = set()
for rel, md_rel, canonical in indexable:
    if canonical not in sitemap_urls: fail(f"Indexable canonical missing from sitemap.xml: {canonical}")
for url in sitemap_urls:
    if not url.startswith(BASE): fail(f"Unexpected sitemap host: {url}")

llms_path = ROOT / "llms.txt"
llms = llms_path.read_text(encoding="utf-8") if llms_path.exists() else ""
for rel, md_rel, canonical in indexable:
    md_url = f"{BASE}/{md_rel.as_posix()}"
    if md_url not in llms: fail(f"Indexable Markdown companion missing from llms.txt: {md_url}")

if errors:
    print("AI content parity check failed:")
    for error in errors: print(f"- {error}")
    sys.exit(1)
print(f"AI content parity check passed: {len(html_files)} HTML pages, {len(indexable)} indexable pages, {len(html_files)} Markdown companions.")
