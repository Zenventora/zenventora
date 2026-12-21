"""Official-source inventory and safe fetch primitives.
PDF parsing is deliberately separated from verification: extracted rows start unverified.
"""
from __future__ import annotations
from dataclasses import dataclass
from datetime import date
import hashlib
import httpx
from bs4 import BeautifulSoup

@dataclass
class SourceArtifact:
    url: str
    status_code: int
    content_type: str
    sha256: str
    body: bytes

def fetch_artifact(url: str, timeout: float=30.0) -> SourceArtifact:
    response=httpx.get(url,timeout=timeout,follow_redirects=True,headers={"User-Agent":"Myself-Research/0.1 public-results-archiver"})
    response.raise_for_status()
    body=response.content
    return SourceArtifact(str(response.url),response.status_code,response.headers.get("content-type",""),hashlib.sha256(body).hexdigest(),body)

def discover_sikkim_result_links(html: str, base_url: str="https://ipr.sikkim.gov.in") -> list[dict]:
    soup=BeautifulSoup(html,"html.parser")
    found=[]
    for anchor in soup.find_all("a",href=True):
        label=" ".join(anchor.get_text(" ",strip=True).split())
        href=anchor["href"]
        if label.lower() in {"view","download"}:
            found.append({"label":label,"href":href if href.startswith("http") else base_url.rstrip("/")+"/"+href.lstrip("/")})
    return found

def nagaland_pdf_url(draw_date: date, slot: str) -> str:
    if slot not in {"MN","EN"}: raise ValueError("Nagaland slot must be MN (1 PM) or EN (8 PM)")
    return f"https://www.nagalandlotteries.com/old_results/{slot}{draw_date:%d%m%y}.PDF"

def source_is_official(url: str) -> bool:
    host=httpx.URL(url).host.lower()
    return host in {"www.nagalandlotteries.com","nagalandlotteries.com","ipr.sikkim.gov.in","www.statelottery.kerala.gov.in","statelottery.kerala.gov.in"}
