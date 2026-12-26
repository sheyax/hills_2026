#!/usr/bin/env python3
"""Generate REA browser-scenario JSON files for the Ziba study.

Writes tools/rea/scenarios/<slug>-<viewport>.json for every page in PAGES.
Connect mode attaches to the user's Chrome tab (already discovered via
list-browser-targets) so no browser launch is needed.
"""
import json
import pathlib

ROOT = pathlib.Path(__file__).resolve().parents[2]
OUT = ROOT / "tools" / "rea" / "scenarios"
CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe"

# slug, path, desktop_scrolls, mobile_scrolls
PAGES = [
    ("home", "/", 14, 24),
    ("rooms", "/rooms/", 12, 18),
    ("room-beach", "/rooms/beach-facing-room/", 9, 14),
    ("room-overwater", "/rooms/overwater-terrace-suite/", 9, 14),
    ("room-apartment", "/rooms/two-bedroom-apartment/", 9, 14),
    ("day-pass", "/day-pass/", 9, 14),
    ("book-now", "/book-now/", 6, 10),
    ("experiences", "/experiences/", 10, 14),
    ("activities", "/experiences/activities/", 9, 14),
    ("events", "/events/", 10, 14),
    ("event-team", "/events/team-bonding/", 9, 14),
    ("event-weddings", "/events/weddings/", 9, 14),
    ("event-celebrations", "/events/celebrations/", 9, 14),
    ("event-shoots", "/events/shoots/", 9, 14),
    ("menu", "/our-menu/", 12, 16),
    ("drinks", "/our-menu/drinks/", 10, 14),
    ("offers", "/offers/", 9, 14),
    ("offer-honeymoon", "/honeymoon-packages-beach-resort/", 9, 14),
    ("gallery", "/gallery/", 14, 20),
    ("blog", "/blog/", 8, 12),
    ("post-family-day", "/5-family-day-out-ideas-in-lagos-worth-the-trip/", 12, 16),
    ("about", "/ziba-story/", 9, 14),
    ("house-rules", "/ziba-story/resort-policies-house-rules/", 8, 14),
    ("contact", "/contact/", 7, 12),
]

VIEWPORTS = {
    "desktop": {"width": 1440, "height": 900},
    "mobile": {"width": 390, "height": 844},
}


def scenario(path, viewport, scrolls, full_end):
    vp = VIEWPORTS[viewport]
    actions = [
        {"step_id": "settle", "action": "wait_for_timeout", "duration_ms": 1500}
    ]
    for index in range(1, scrolls + 1):
        actions.append(
            {
                "step_id": f"scroll_{index:02d}",
                "action": "press",
                "locator": {"kind": "css", "selector": "body"},
                "key": "PageDown",
                "timeout_ms": 8000,
            }
        )
        actions.append(
            {
                "step_id": f"pause_{index:02d}",
                "action": "wait_for_timeout",
                "duration_ms": 350,
            }
        )
    capture = {"after_each_step": ["screenshot"], "at_end": ["url"]}
    if full_end:
        capture["at_end"] = ["dom", "accessibility", "url"]
    return {
        "browser": {
            "mode": "launch",
            "executable_path": CHROME,
            "headless": True,
        },
        "start_url": {"url": f"https://zibabeachresort.com{path}"},
        "environment": {
            "viewport": {
                "width": vp["width"],
                "height": vp["height"],
                "device_scale_factor": 1,
            },
            "locale": "en-US",
            "timezone": "UTC",
            "color_scheme": "light",
            "reduced_motion": "reduce",
            "service_workers": "block",
        },
        "actions": actions,
        "capture": capture,
    }


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    files = []
    for slug, path, desktop_scrolls, mobile_scrolls in PAGES:
        for viewport, scrolls in (
            ("desktop", desktop_scrolls),
            ("mobile", mobile_scrolls),
        ):
            full_end = viewport == "desktop"
            name = f"{slug}-{viewport}.json"
            (OUT / name).write_text(
                json.dumps(scenario(path, viewport, scrolls, full_end), indent=2),
                encoding="utf-8",
            )
            files.append(name)
    pilot = scenario("/", "desktop", 3, True)
    (OUT / "pilot-home-desktop.json").write_text(
        json.dumps(pilot, indent=2), encoding="utf-8"
    )
    files.append("pilot-home-desktop.json")
    print(f"wrote {len(files)} scenario files to {OUT}")


if __name__ == "__main__":
    main()
