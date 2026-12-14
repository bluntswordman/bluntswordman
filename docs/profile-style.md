# Night platform / v3

## Visual direction

One metaphor across the profile: an engineer catching the last train home. The hero is a Japanese station sign (ekimei-hyō) with a departure board, the intro is a commuter pass (teiki-ken) and repository activity is a timetable (jikokuhyō). The station sign is the one bold element; everything else stays quiet.

| Token | Value | Role |
| --- | --- | --- |
| Ink | `#151E2D` | Backgrounds, text on Paper |
| Panel | `#202A3B` | Badges, secondary blocks |
| Twilight | `#4A4554` | Dim lines, inactive stations |
| Amber | `#D8AA85` | Highlights, the current year, the line I work on |
| Paper | `#EAD5C7` | Main text on dark, the station sign |

No colors outside this table.

## Rules

- No ALL-CAPS labels and no section numbering. Numbering appears only where the content is a real sequence.
- Body text in 720-wide SVGs is 17px (notes and station codes 13–14px), so it stays readable when GitHub scales them down on mobile.
- Motion lives only in the hero: the lamp flickers on once, then the departure board cycles its three stops, a train crosses the elevated line every 18 s, and a few stars and windows twinkle. All of it stops under `prefers-reduced-motion`, leaving a complete still frame. GitHub shows README SVGs as images, so hover and click inside them do nothing; the whole hero links to the portfolio instead.
- Badges: Shields `flat-square`, Panel background; social logos in Paper, languages and tools in Amber.
- The portrait on the commuter pass is `makise_kurisu.jpg` remapped to the palette and embedded as base64, because SVGs loaded as images cannot fetch other files. The other originals stay in `assets/`.
- SVG text uses the viewer's system fonts. The katakana on the sign needs a Japanese font, which Windows, macOS, iOS and Android ship by default.

## Maintenance

`node scripts/refresh-dashboard.mjs` (Node.js 20+) regenerates `assets/timetable.svg` from public GitHub data. The weekly workflow runs on the default branch only and uses the built-in token.
