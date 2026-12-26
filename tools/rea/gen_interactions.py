#!/usr/bin/env python3
"""Generate targeted interaction scenarios for the Ziba study."""

import json
import pathlib

ROOT = pathlib.Path(__file__).resolve().parents[2]
OUT = ROOT / "tools" / "rea" / "scenarios"
CHROME = r"C:\Program Files\Google\Chrome\Application\chrome.exe"
BASE = "https://zibabeachresort.com"


def scenario(path, actions, width, height, artifacts):
    return {
        "browser": {"mode": "launch", "executable_path": CHROME, "headless": True},
        "start_url": {"url": BASE + path},
        "environment": {
            "viewport": {
                "width": width,
                "height": height,
                "device_scale_factor": 1,
            },
            "locale": "en-US",
            "timezone": "UTC",
            "color_scheme": "light",
            "reduced_motion": "reduce",
            "service_workers": "block",
        },
        "actions": actions,
        "capture": {"after_each_step": [], "at_end": artifacts},
    }


def click(step_id, selector, timeout=15000):
    return {
        "step_id": step_id,
        "action": "click",
        "locator": {"kind": "css", "selector": selector},
        "timeout_ms": timeout,
    }


def press(step_id, selector, key, timeout=15000):
    return {
        "step_id": step_id,
        "action": "press",
        "locator": {"kind": "css", "selector": selector},
        "key": key,
        "timeout_ms": timeout,
    }


def wait(step_id, ms):
    return {"step_id": step_id, "action": "wait_for_timeout", "duration_ms": ms}


ARTIFACTS = ["screenshot", "dom", "accessibility", "url"]
SHOT = ["screenshot", "url"]

SCENARIOS = {
    "ix-nav-desktop": scenario(
        "/",
        [wait("settle", 1200), click("open-nav", "header .original-nav a.elementor-icon"), wait("nav-open", 1500)],
        1440,
        900,
        ARTIFACTS,
    ),
    "ix-nav-mobile": scenario(
        "/",
        [wait("settle", 1200), click("open-nav", "header .original-nav a.elementor-icon"), wait("nav-open", 1500)],
        390,
        844,
        ARTIFACTS,
    ),
    "ix-carousel-desktop": scenario(
        "/",
        [wait("settle", 1200), click("next-room", ".swiper-button-next-79daf13"), wait("slide", 1000)],
        1440,
        900,
        SHOT,
    ),
    "ix-gallery-desktop": scenario(
        "/gallery/",
        [wait("settle", 1500), press("open-lightbox", ":nth-match(a.e-gallery-item, 1)", "Enter"), wait("lightbox", 1500)],
        1440,
        900,
        ARTIFACTS,
    ),
    "ix-event-popup-desktop": scenario(
        "/events/weddings/",
        [wait("settle", 1500), click("open-popup", "a.elementor-cta"), wait("popup", 1500)],
        1440,
        900,
        ARTIFACTS,
    ),
    "ix-event-popup-mobile": scenario(
        "/events/weddings/",
        [wait("settle", 1500), click("open-popup", "a.elementor-cta"), wait("popup", 1500)],
        390,
        844,
        ARTIFACTS,
    ),
    "ix-nav-submenu-desktop": scenario(
        "/",
        [
            wait("settle", 1200),
            click("open-nav", "header .original-nav a.elementor-icon"),
            wait("nav-open", 1200),
            click("open-submenu", ":nth-match([data-elementor-type='popup'] a.has-submenu, 3)"),
            wait("submenu", 1200),
        ],
        1440,
        900,
        ARTIFACTS,
    ),
    "ix-nav-submenu-mobile": scenario(
        "/",
        [
            wait("settle", 1200),
            click("open-nav", "header .original-nav a.elementor-icon"),
            wait("nav-open", 1200),
            click("open-submenu", ":nth-match([data-elementor-type='popup'] a.has-submenu, 3)"),
            wait("submenu", 1200),
        ],
        390,
        844,
        ARTIFACTS,
    ),
}


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    for name, data in SCENARIOS.items():
        (OUT / f"{name}.json").write_text(
            json.dumps(data, indent=2), encoding="utf-8"
        )
    print(f"wrote {len(SCENARIOS)} interaction scenarios")


if __name__ == "__main__":
    main()
