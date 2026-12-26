#!/usr/bin/env python3
"""Extract Ziba study artifacts from REA scenario JSON files.

Reads docs/teardown-evidence/<slug>-<viewport>.json, writes:
  docs/captures/<slug>/<viewport>/<NN>-<step>.png   (deduplicated screenshots)
  docs/teardown-evidence/summaries/<slug>-<viewport>.md  (structure outline)
  docs/teardown-evidence/summaries/<slug>-<viewport>-a11y.txt
  docs/teardown-evidence/summaries/stats.json
"""
import base64
import json
import pathlib
import re

from bs4 import BeautifulSoup

ROOT = pathlib.Path(__file__).resolve().parents[2]
EVID = ROOT / "docs" / "teardown-evidence"
CAPS = ROOT / "docs" / "captures"
SUMS = EVID / "summaries"


def scenario_files():
    for path in sorted(EVID.glob("*-desktop.json")) + sorted(
        EVID.glob("*-mobile.json")
    ):
        if path.stem.startswith("pilot"):
            continue
        try:
            data = json.loads(path.read_text(encoding="utf-8"))
        except json.JSONDecodeError:
            continue
        if "normalized_result" not in data:
            continue
        yield path, data


def slug_viewport(stem):
    for viewport in ("desktop", "mobile"):
        if stem.endswith("-" + viewport):
            return stem[: -(len(viewport) + 1)], viewport
    return stem, "desktop"


def screenshot_bytes(artifact):
    if not isinstance(artifact, dict):
        return None
    if artifact.get("state") != "captured":
        return None
    value = artifact.get("value") or {}
    encoded = value.get("data_base64")
    return base64.b64decode(encoded) if encoded else None


def clean_text(node, limit=140):
    text = " ".join(node.get_text(" ", strip=True).split())
    return text[:limit]


def heading_level(tag):
    return int(tag.name[1])


def extract_html(html):
    soup = BeautifulSoup(html, "lxml")
    headings = [
        ("h" + str(heading_level(h)), h.get_text(" ", strip=True))
        for h in soup.find_all(re.compile("^h[1-4]$"))
        if h.get_text(strip=True)
    ]
    sections = []
    for index, section in enumerate(
        soup.select("section.elementor-section, section.elementor-top-section"),
        start=1,
    ):
        heading = section.find(re.compile("^h[1-4]$"))
        paragraph = section.find("p")
        sections.append(
            {
                "index": index,
                "classes": [c for c in (section.get("class") or [])][:4],
                "heading": heading.get_text(" ", strip=True) if heading else "",
                "text": clean_text(paragraph) if paragraph else "",
            }
        )
    header = soup.find("header")
    footer = soup.find("footer")
    header_links = [
        {"text": a.get_text(" ", strip=True), "href": a.get("href")}
        for a in (header.find_all("a") if header else [])
    ]
    footer_links = [
        {"text": a.get_text(" ", strip=True), "href": a.get("href")}
        for a in (footer.find_all("a") if footer else [])
    ]
    body_links = [
        {"text": a.get_text(" ", strip=True), "href": a.get("href")}
        for a in soup.select("main a, #content a")
    ]
    images = soup.find_all("img")
    missing_alt = [img.get("src") for img in images if not img.get("alt")]
    stylesheets = [link.get("href") for link in soup.find_all("link", rel="stylesheet")]
    return {
        "title": soup.title.get_text(strip=True) if soup.title else "",
        "headings": headings,
        "sections": sections,
        "header_links": header_links,
        "footer_links": footer_links,
        "body_links": body_links,
        "image_count": len(images),
        "image_missing_alt": len(missing_alt),
        "image_missing_alt_samples": missing_alt[:5],
        "stylesheets": stylesheets,
        "html_bytes": len(html.encode("utf-8")),
    }


def dedupe(items):
    seen = []
    for item in items:
        if not seen or seen[-1][1] != item[1]:
            seen.append(item)
    return seen


def write_markdown(slug, viewport, info, shots, a11y_text, url):
    lines = [
        f"# {slug} — {viewport}",
        "",
        f"- URL: {url}",
        f"- Title: {info['title']}",
        f"- HTML bytes: {info['html_bytes']}",
        f"- Screenshots kept: {len(shots)}",
        f"- Images: {info['image_count']} ({info['image_missing_alt']} without alt)",
        "",
        "## Headings",
        "",
    ]
    for level, text in info["headings"]:
        depth = max(int(level[1]) - 1, 0)
        lines.append("  " * depth + f"- {level}: {text}")
    lines += ["", "## Sections (Elementor top-level)", ""]
    for section in info["sections"]:
        lines.append(
            f"{section['index']}. {section['heading'] or '(no heading)'} — "
            f"{section['text'][:100]}"
        )
    lines += ["", "## Header links", ""]
    for link in info["header_links"]:
        lines.append(f"- {link['text']!r} → {link['href']}")
    lines += ["", "## Footer links", ""]
    for link in info["footer_links"]:
        lines.append(f"- {link['text']!r} → {link['href']}")
    lines += ["", "## Body links", ""]
    seen_hrefs = set()
    for link in info["body_links"]:
        href = link["href"] or ""
        if not href or href in seen_hrefs:
            continue
        seen_hrefs.add(href)
        lines.append(f"- {link['text']!r} → {href}")
    lines += ["", "## Screenshot steps", ""]
    for name, _digest, _png in shots:
        lines.append(f"- {name}")
    target = SUMS / f"{slug}-{viewport}.md"
    target.write_text("\n".join(lines) + "\n", encoding="utf-8")
    (SUMS / f"{slug}-{viewport}-a11y.txt").write_text(a11y_text, encoding="utf-8")


def main():
    SUMS.mkdir(parents=True, exist_ok=True)
    stats = {}
    for path, data in scenario_files():
        slug, viewport = slug_viewport(path.stem)
        result = data["normalized_result"]
        steps = result.get("steps") or []
        if not steps:
            continue
        last = steps[-1]
        artifacts = last.get("artifacts") or {}
        url = (artifacts.get("url") or {}).get("value") or ""
        dom = ((artifacts.get("dom") or {}).get("value") or {}).get("text")
        a11y = ((artifacts.get("accessibility") or {}).get("value") or {}).get(
            "text"
        ) or ""

        shots = []
        shot_dir = CAPS / slug / viewport
        shot_dir.mkdir(parents=True, exist_ok=True)
        for step in steps:
            step_id = step.get("step_id") or "step"
            png = screenshot_bytes((step.get("artifacts") or {}).get("screenshot"))
            if png is None:
                continue
            digest = (step["artifacts"]["screenshot"].get("value") or {}).get(
                "sha256", ""
            )
            shots.append((f"{len(shots) + 1:02d}-{step_id}", digest, png))
        unique = []
        for name, digest, png in shots:
            if unique and unique[-1][1] == digest:
                continue
            unique.append((name, digest, png))
        for index, (name, _digest, png) in enumerate(unique, start=1):
            (shot_dir / f"{index:02d}-{name.split('-', 1)[1]}.png").write_bytes(png)

        entry = {
            "url": url,
            "steps": len(steps),
            "screenshots": len(unique),
            "a11y_chars": len(a11y),
        }
        if dom:
            info = extract_html(dom)
            entry.update(
                {
                    "title": info["title"],
                    "headings": len(info["headings"]),
                    "sections": len(info["sections"]),
                    "images_missing_alt": info["image_missing_alt"],
                }
            )
            write_markdown(slug, viewport, info, unique, a11y, url)
        else:
            (SUMS / f"{slug}-{viewport}-a11y.txt").write_text(
                a11y, encoding="utf-8"
            )
        stats[f"{slug}-{viewport}"] = entry
        print(f"{slug}-{viewport}: {len(unique)} screenshots, {len(steps)} steps")

    (SUMS / "stats.json").write_text(json.dumps(stats, indent=2), encoding="utf-8")
    print(f"wrote {len(stats)} entries")


if __name__ == "__main__":
    main()
