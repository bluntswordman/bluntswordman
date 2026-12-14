# Night platform / v3

## Visual direction

One metaphor across the profile: an engineer catching the last train home. The hero is a Japanese station sign (ekimei-hyō), the focus area is a route map (rosenzu) and repository activity is a timetable (jikokuhyō). The station sign is the one bold element; everything else stays quiet.

| Token | Value | Role |
| --- | --- | --- |
| Ink | `#151E2D` | Backgrounds, text on Paper |
| Panel | `#202A3B` | Badges, secondary blocks |
| Twilight | `#4A4554` | Dim lines, inactive stations |
| Amber | `#D8AA85` | Highlights, the current year, the line I work on |
| Paper | `#EAD5C7` | Main text on dark, the station sign |

No colors outside this table.

## Rules

- No ALL-CAPS labels and no section numbering. Numbering appears only where the content is a sequence (station codes on the route map).
- Body text in 720-wide SVGs is 17px (notes and station codes 13–14px), so it stays readable when GitHub scales them down on mobile.
- One motion only: the train in the hero passes once, and is off under `prefers-reduced-motion`.
- Badges: Shields `flat-square`, Panel background; social logos in Paper, languages and tools in Amber.
- The cameo is the original portrait remapped to the palette (`assets/cameo-duotone.jpg`). The other originals stay in `assets/`.
- SVG text uses the viewer's system fonts. The katakana on the sign needs a Japanese font, which Windows, macOS, iOS and Android ship by default.

## Maintenance

`node scripts/refresh-dashboard.mjs` (Node.js 20+) regenerates `assets/timetable.svg` from public GitHub data. The weekly workflow runs on the default branch only and uses the built-in token.
