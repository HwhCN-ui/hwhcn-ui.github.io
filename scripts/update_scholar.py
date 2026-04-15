#!/usr/bin/env python3
"""Update citation counts for the AI Flow paper.

This script is designed for GitHub Actions. It writes data/scholar.json.
Priority:
1. OpenAlex by DOI
2. Semantic Scholar by DOI
3. Keep existing file as fallback
"""
from __future__ import annotations

import json
import pathlib
import urllib.error
import urllib.parse
import urllib.request
from datetime import datetime, timezone

ROOT = pathlib.Path(__file__).resolve().parents[1]
DATA_PATH = ROOT / "data" / "scholar.json"
DOI = "10.1007/s44336-025-00031-y"
TITLE = "AI Flow: Perspectives, Scenarios, and Approaches"


def fetch_json(url: str, headers: dict[str, str] | None = None) -> dict:
    request = urllib.request.Request(
        url,
        headers=headers
        or {
            "User-Agent": "Mozilla/5.0 (GitHub Actions) academic-site-updater/1.0",
            "Accept": "application/json",
        },
    )
    with urllib.request.urlopen(request, timeout=30) as response:
        return json.loads(response.read().decode("utf-8"))


def get_existing() -> dict:
    if DATA_PATH.exists():
        return json.loads(DATA_PATH.read_text(encoding="utf-8"))
    return {
        "updated_at": None,
        "paper": {
            "title": TITLE,
            "doi": DOI,
            "citations": 45,
            "source": "initial_seed",
        },
    }


def fetch_openalex() -> tuple[int | None, str]:
    encoded = urllib.parse.quote(f"https://doi.org/{DOI}", safe="")
    url = f"https://api.openalex.org/works/https://doi.org/{DOI}"
    try:
        payload = fetch_json(url)
        count = payload.get("cited_by_count")
        if isinstance(count, int):
            return count, "openalex"
    except Exception:
        pass
    try:
        search_url = f"https://api.openalex.org/works?search={urllib.parse.quote(TITLE)}"
        payload = fetch_json(search_url)
        for item in payload.get("results", []):
            ids = item.get("ids", {})
            doi = (ids.get("doi") or "").lower().replace("https://doi.org/", "")
            if doi == DOI.lower():
                count = item.get("cited_by_count")
                if isinstance(count, int):
                    return count, "openalex_search"
    except Exception:
        pass
    return None, "openalex_unavailable"


def fetch_semantic_scholar() -> tuple[int | None, str]:
    url = f"https://api.semanticscholar.org/graph/v1/paper/DOI:{urllib.parse.quote(DOI)}?fields=citationCount,title"
    try:
        payload = fetch_json(url)
        count = payload.get("citationCount")
        if isinstance(count, int):
            return count, "semantic_scholar"
    except Exception:
        return None, "semantic_scholar_unavailable"
    return None, "semantic_scholar_unavailable"


def main() -> None:
    existing = get_existing()
    citations = None
    source = None

    for getter in (fetch_openalex, fetch_semantic_scholar):
        citations, source = getter()
        if isinstance(citations, int):
            break

    if not isinstance(citations, int):
        citations = existing.get("paper", {}).get("citations", 45)
        source = existing.get("paper", {}).get("source", "fallback_existing")

    output = {
        "updated_at": datetime.now(timezone.utc).isoformat(),
        "paper": {
            "title": TITLE,
            "doi": DOI,
            "citations": citations,
            "source": source,
        },
    }
    DATA_PATH.write_text(json.dumps(output, ensure_ascii=False, indent=2), encoding="utf-8")
    print(json.dumps(output, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
