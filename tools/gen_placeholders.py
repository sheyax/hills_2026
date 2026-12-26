#!/usr/bin/env python3
"""Generate labelled SVG placeholders for the Hillsview site."""

import pathlib

ROOT = pathlib.Path(__file__).resolve().parents[1]
OUT = ROOT / "site" / "public" / "images" / "placeholders"

PALETTES = {
    "lagoon": ("#06363A", "#13897E", "#FFC752", "#F5F7F4"),
    "tide": ("#0B5B57", "#7FC5B9", "#FF6A4D", "#072B2F"),
    "sunset": ("#0B5B57", "#FF6A4D", "#FFC752", "#F5F7F4"),
    "sand": ("#E7DFCE", "#FFC752", "#0B5B57", "#072B2F"),
    "deep": ("#072B2F", "#0B5B57", "#FF6A4D", "#F5F7F4"),
}

IMAGES = [
    # filename, label, width, height, palette
    ("hero-lagoon", "Lagoon pool at golden hour", 1600, 1000, "lagoon"),
    ("hero-arrival", "Arrival courtyard and palms", 1600, 1000, "deep"),
    ("route-rooms", "Guest room with balcony", 1200, 900, "tide"),
    ("route-experiences", "Beach activities at low tide", 1200, 900, "sunset"),
    ("route-restaurant", "Restaurant terrace at dusk", 1200, 900, "sand"),
    ("room-beachfront", "Beach-facing room", 1200, 900, "tide"),
    ("room-beachfront-suite", "Beach-facing suite", 1200, 900, "lagoon"),
    ("room-beach-family", "Family room with two beds", 1200, 900, "sand"),
    ("room-connecting", "Connecting family room", 1200, 900, "tide"),
    ("room-loft-apartment", "Two-bedroom apartment", 1200, 900, "deep"),
    ("room-overwater-studio", "Overwater studio", 1200, 900, "lagoon"),
    ("room-overwater-loft", "Overwater loft", 1200, 900, "deep"),
    ("room-overwater-suite", "Overwater terrace suite", 1200, 900, "sunset"),
    ("room-garden-studio", "Garden studio", 1200, 900, "sand"),
    ("room-horizon-suite", "Horizon suite", 1200, 900, "tide"),
    ("facility-lagoon-pool", "Lagoon pool", 900, 700, "lagoon"),
    ("facility-games-room", "Games room", 900, 700, "deep"),
    ("facility-kids", "Kids club and playground", 900, 700, "sunset"),
    ("facility-restaurant", "Restaurant and bar", 900, 700, "sand"),
    ("facility-cinema", "Open-air cinema", 900, 700, "deep"),
    ("facility-firepit", "Beach firepit", 900, 700, "sunset"),
    ("facility-spa", "Spa treatment room", 900, 700, "tide"),
    ("facility-gym", "Gym", 900, 700, "deep"),
    ("facility-conference", "Conference room", 900, 700, "sand"),
    ("event-team-building", "Team building on the sand", 1200, 800, "sunset"),
    ("event-celebrations", "Celebration dinner setup", 1200, 800, "sand"),
    ("event-weddings", "Beach wedding aisle", 1200, 800, "tide"),
    ("event-photo-shoots", "Golden hour photo shoot", 1200, 800, "sunset"),
    ("offer-midweek", "Midweek lagoon escape", 1200, 800, "lagoon"),
    ("offer-daypass", "Day pass cabana", 1200, 800, "sand"),
    ("offer-retreat", "Two-night retreat", 1200, 800, "deep"),
    ("gallery-01", "Drone view of the lagoon", 1200, 900, "lagoon"),
    ("gallery-02", "Cabana at noon", 900, 1200, "sunset"),
    ("gallery-03", "Breakfast on the deck", 1200, 800, "sand"),
    ("gallery-04", "Pool ladder", 900, 1100, "tide"),
    ("gallery-05", "Evening firepit", 1200, 800, "deep"),
    ("gallery-06", "Spa veranda", 1000, 1000, "sand"),
    ("gallery-07", "Board games shelf", 1200, 900, "tide"),
    ("gallery-08", "Kids building sandcastles", 1200, 800, "sunset"),
    ("gallery-09", "Cocktails at the bar", 900, 1200, "lagoon"),
    ("gallery-10", "Cinema under stars", 1200, 800, "deep"),
    ("gallery-11", "Kayaks on the shoreline", 1200, 900, "tide"),
    ("gallery-12", "Terrace suite interior", 1000, 1000, "sand"),
    ("day-pass", "Day pass poolside", 1600, 1000, "lagoon"),
    ("experience-floating-breakfast", "Floating breakfast", 1200, 800, "sunset"),
    ("experience-picnic", "Beachside picnic", 1200, 800, "sand"),
    ("experience-dinner", "Romantic dinner", 1200, 800, "deep"),
    ("experience-massage", "Massage cabana", 1200, 800, "tide"),
    ("experience-horse", "Horse riding on the beach", 1200, 800, "sunset"),
    ("experience-quad", "Quad bike trail", 1200, 800, "deep"),
    ("experience-paint", "Paint and chill", 1200, 800, "sand"),
    ("experience-kite", "Kite flying", 1200, 800, "lagoon"),
    ("post-family", "Family day out at the lagoon", 1200, 800, "sunset"),
    ("post-proposal", "Beach proposal setup", 1200, 800, "tide"),
    ("post-packing", "What to pack for a lagoon weekend", 1200, 800, "sand"),
    ("about-courtyard", "Courtyard at Hillsview", 1600, 1000, "deep"),
    ("contact-terrace", "Front desk terrace", 1200, 800, "tide"),
    ("texture-waves", "Water texture", 1600, 600, "lagoon"),
]


def svg(label, width, height, palette):
    start, end, accent, ink = PALETTES[palette]
    font = max(round(min(width, height) * 0.035), 14)
    small = max(round(font * 0.6), 10)
    wave_y = round(height * 0.62)
    wave_y2 = round(height * 0.74)
    sun_x = round(width * 0.78)
    sun_y = round(height * 0.28)
    sun_r = round(min(width, height) * 0.09)
    return f'''<svg xmlns="http://www.w3.org/2000/svg" width="{width}" height="{height}" viewBox="0 0 {width} {height}" role="img" aria-label="Placeholder image: {label}">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="{start}"/>
      <stop offset="1" stop-color="{end}"/>
    </linearGradient>
  </defs>
  <rect width="{width}" height="{height}" fill="url(#g)"/>
  <circle cx="{sun_x}" cy="{sun_y}" r="{sun_r}" fill="{accent}" opacity="0.85"/>
  <path d="M0 {wave_y} C {width*0.25} {wave_y - height*0.08}, {width*0.45} {wave_y + height*0.08}, {width*0.7} {wave_y - height*0.03} S {width*0.9} {wave_y - height*0.06}, {width} {wave_y - height*0.02} L {width} {height} L 0 {height} Z" fill="{start}" opacity="0.55"/>
  <path d="M0 {wave_y2} C {width*0.2} {wave_y2 - height*0.05}, {width*0.5} {wave_y2 + height*0.06}, {width*0.75} {wave_y2 - height*0.02} S {width*0.92} {wave_y2 - height*0.04}, {width} {wave_y2} L {width} {height} L 0 {height} Z" fill="{end}" opacity="0.45"/>
  <text x="{round(width*0.06)}" y="{round(height*0.12)}" font-family="system-ui, sans-serif" font-size="{small}" fill="{ink}" opacity="0.85" letter-spacing="2">HILLSVIEW · PLACEHOLDER</text>
  <text x="{round(width*0.06)}" y="{round(height*0.18)}" font-family="system-ui, sans-serif" font-size="{font}" font-weight="600" fill="{ink}">{label}</text>
  <text x="{round(width*0.06)}" y="{round(height*0.18) + font + small}" font-family="system-ui, sans-serif" font-size="{small}" fill="{ink}" opacity="0.75">{width}×{height} · replace with a real photo</text>
</svg>
'''


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    for name, label, width, height, palette in IMAGES:
        (OUT / f"{name}.svg").write_text(
            svg(label, width, height, palette), encoding="utf-8"
        )
    print(f"wrote {len(IMAGES)} placeholder SVGs to {OUT}")


if __name__ == "__main__":
    main()
