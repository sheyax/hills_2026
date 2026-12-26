#!/usr/bin/env python3
"""Generate neutral, non-claiming placeholders with a hillside city motif.

No photographs, no water motifs. These are abstract fillers until approved
photographs are supplied.
"""

import pathlib

ROOT = pathlib.Path(__file__).resolve().parents[1]
OUT = ROOT / "site" / "public" / "images" / "placeholders"

PAPER = "#f1ece2"
STONE = "#d8cdbd"
SAGE = "#a9bfb2"
FOREST = "#355446"
DEEP = "#22332b"
OCHRE = "#e4b65c"
CLAY = "#b86a4a"

IMAGES = [
    ("hero-katampe", 1600, 1000, "wide"),
    ("rooms", 1200, 900, "room"),
    ("location-katampe", 1600, 1000, "hill"),
    ("contact", 1200, 800, "city"),
    ("stay-enquiry", 1200, 800, "room"),
]


def sky(width, height):
    return f'''  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="{PAPER}"/>
      <stop offset="1" stop-color="{STONE}"/>
    </linearGradient>
  </defs>
  <rect width="{width}" height="{height}" fill="url(#sky)"/>'''


def hills(width, height):
    y1 = round(height * 0.62)
    y2 = round(height * 0.74)
    y3 = round(height * 0.86)
    return f'''  <path d="M0 {y1} L {round(width*0.22)} {round(height*0.42)} L {round(width*0.46)} {y1} L {round(width*0.68)} {round(height*0.36)} L {width} {y1} L {width} {height} L 0 {height} Z" fill="{SAGE}" opacity="0.85"/>
  <path d="M0 {y2} L {round(width*0.3)} {round(height*0.5)} L {round(width*0.58)} {y2} L {round(width*0.82)} {round(height*0.46)} L {width} {y2} L {width} {height} L 0 {height} Z" fill="{FOREST}" opacity="0.9"/>
  <path d="M0 {y3} L {round(width*0.36)} {round(height*0.68)} L {round(width*0.7)} {y3} L {width} {round(height*0.64)} L {width} {height} L 0 {height} Z" fill="{DEEP}"/>'''


def buildings(width, height, variant):
    base = round(height * 0.86)
    if variant == "hill":
        return (
            f'  <rect x="{round(width*0.58)}" y="{round(height*0.5)}" '
            f'width="{round(width*0.16)}" height="{round(height*0.24)}" fill="{STONE}" opacity="0.9"/>'
        )
    cols = 5 if variant == "city" else 4
    start = 0.56 if variant == "wide" else 0.14
    blocks = []
    x = round(width * start)
    for index in range(cols):
        bw = round(width * (0.055 if variant == "wide" else 0.07))
        bh = round(height * (0.1 + (index % 3) * 0.045))
        blocks.append(
            f'  <rect x="{x}" y="{base - bh}" width="{bw}" height="{bh}" fill="{STONE}"/>'
            f'\n  <rect x="{x + round(bw*0.2)}" y="{base - bh + round(bh*0.2)}" '
            f'width="{round(bw*0.6)}" height="{round(bh*0.12)}" fill="{DEEP}" opacity="0.25"/>'
        )
        x += bw + round(width * 0.035)
    blocks.append(
        f'  <rect x="{round(width*0.08)}" y="{base}" width="{round(width*0.84)}" '
        f'height="{round(height*0.02)}" fill="{DEEP}" opacity="0.35"/>'
    )
    return "\n".join(blocks)


def svg(width, height, variant):
    return f'''<svg xmlns="http://www.w3.org/2000/svg" width="{width}" height="{height}" viewBox="0 0 {width} {height}" role="img">
{sky(width, height)}
{hills(width, height)}
{buildings(width, height, variant)}
</svg>
'''


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    for name, width, height, variant in IMAGES:
        (OUT / f"{name}.svg").write_text(
            svg(width, height, variant), encoding="utf-8"
        )
    print(f"wrote {len(IMAGES)} neutral placeholders to {OUT}")


if __name__ == "__main__":
    main()
