#!/usr/bin/env python3
"""Generate a snapshot of mirror source coverage and translation checks."""
from argparse import ArgumentParser
from datetime import datetime, timezone
from hashlib import sha256
from pathlib import Path
import json

from verify_translations import compare, fences, FRONTMATTER, HAN, HEADING

parser = ArgumentParser(description=__doc__)
parser.add_argument("sources", type=Path, help="Official expanded Markdown organized by manifest slug")
parser.add_argument("--site", type=Path, default=Path(__file__).resolve().parents[1])
args = parser.parse_args()
inventory = json.loads((args.site / "data/inventory.json").read_text())
page_details = []
for page in inventory["pages"]:
    slug = page["slug"]
    source_file = args.sources / (slug + ".md")
    translated_file = args.site / "content" / (slug + ".md")
    row = {"slug": slug, "source": page["source"], "sourceMarkdown": page["sourceMarkdown"],
           "sourcePathAtNavCommit": page["sourcePath"],
           "sourceKind": "repository-redirect-stub" if slug == "academy" else "official-rendered-markdown"}
    original = source_file.read_bytes() if source_file.is_file() else None
    row["sourceCaptured"] = bool(original)
    if original:
        source_text = original.decode("utf-8-sig")
        baseline_code, baseline_prose, source_warnings = fences(source_text)
        row.update(sourceSHA256=sha256(original).hexdigest(), sourceFences=len(baseline_code),
                   sourceNonCodeWhitespaceTokens=sum(len(l.split()) for _, l in baseline_prose),
                   sourceHeadingCount=sum(bool(HEADING.fullmatch(l)) for _, l in baseline_prose),
                   sourceWarnings=source_warnings)
    row["translationPresent"] = translated_file.is_file() and bool(translated_file.stat().st_size)
    if row["translationPresent"]:
        target_text = translated_file.read_text(encoding="utf-8-sig")
        header = FRONTMATTER.match(target_text)
        target_code, target_prose, _ = fences(target_text[header.end():] if header else target_text)
        row.update(translatedFences=len(target_code), translatedHanCharacters=sum(len(HAN.findall(l)) for _, l in target_prose))
        if original:
            issues, notes = compare(slug, source_text, target_text)
            row.update(exactCodeMatch=([(b.language, b.content) for b in baseline_code] ==
                                       [(b.language, b.content) for b in target_code]),
                       qaPassed=not issues, qaErrors=issues, qaNotes=notes)
    page_details.append(row)
counts = {
    "manifestPages": len(page_details),
    "sourcesCaptured": sum(p["sourceCaptured"] for p in page_details),
    "officialRenderedSources": sum(p["sourceCaptured"] and p["sourceKind"] == "official-rendered-markdown" for p in page_details),
    "redirectStubSources": sum(p["sourceCaptured"] and p["sourceKind"] == "repository-redirect-stub" for p in page_details),
    "sourceFences": sum(p.get("sourceFences", 0) for p in page_details),
    "sourceNonCodeWhitespaceTokens": sum(p.get("sourceNonCodeWhitespaceTokens", 0) for p in page_details),
    "translationsPresent": sum(p["translationPresent"] for p in page_details),
    "translatedFences": sum(p.get("translatedFences", 0) for p in page_details),
    "translatedHanCharacters": sum(p.get("translatedHanCharacters", 0) for p in page_details),
    "translationsExactlyPreservingFences": sum(p.get("exactCodeMatch", False) for p in page_details),
    "translationsPassingMechanicalQA": sum(p.get("qaPassed", False) for p in page_details),
}
print(json.dumps({
    "snapshotTimeUTC": datetime.now(timezone.utc).isoformat(timespec="seconds"),
    "navigationCommit": inventory["commit"],
    "sourceRetrievalDateUTC": "2026-11-14",
    "counts": counts,
    "pages": page_details,
}, indent=2, ensure_ascii=False))
