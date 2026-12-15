# Night platform / v3

## Visual direction

One metaphor across the profile: an engineer catching the last train home. The hero is a Japanese station sign (ekimei-hyō) with a departure board, the intro is a commuter pass (teiki-ken) repository activity is a timetable (jikokuhyō) and the roast is read out as a platform announcement (kōnai hōsō). The station sign is the one bold element; everything else stays quiet.

| Token | Value | Role |
| --- | --- | --- |
| Ink | `#151E2D` | Backgrounds, text on Paper |
| Panel | `#202A3B` | Badges, secondary blocks |
| Twilight | `#4A4554` | Dim lines, inactive stations |
| Amber | `#D8AA85` | Highlights, the current year, the line I work on |
| Paper | `#EAD5C7` | Main text on dark, the station sign |

No colors outside this table.

## Voice

A literary, slightly off-kilter philosopher who happens to run distributed systems. Every line still states a plain fact first (what I build, what is counted, how to reach me); the aside comes after it. No jokes that hide the meaning, and the GitRoasted quote stays verbatim.

## Rules

- No ALL-CAPS labels and no section numbering. Numbering appears only where the content is a real sequence.
- Body text in 720-wide SVGs is 17px (notes and station codes 13–14px), so it stays readable when GitHub scales them down on mobile.
- Motion, by asset. All of it stops under `prefers-reduced-motion`, leaving a complete still frame. GitHub shows README SVGs as images, so hover and click inside them do nothing; the hero links to the portfolio instead.
  - Hero: the lamp flickers on once, the departure board cycles its three stops, a train crosses the elevated line every 18 s, stars and windows twinkle.
  - Commuter pass: chips check in one by one, the route arrows shuttle back and forth, and every 9 s the pass taps the reader (ripple, ピッ, gloss sweep).
  - Roast announcement: the chime plays, the speaker pulses, and the GitRoasted text types out line by line, then the card holds and restarts every 40 s. The text is a static quote from GitRoasted (14 December 2026); GitRoasted has no embed or API, so refresh it by hand.
  - Timetable (generated): cars arrive into each year row, language lines draw in, and the current year's LED blinks while a light runs along its row.
- Badges: Shields `flat-square`, Panel background, social logos in Paper. Language and editor icons on the pass come from Simple Icons (CC0) in Amber; Java uses a drawn coffee cup because Simple Icons has no Java mark.
- The portrait on the commuter pass is my own anime-style portrait, cropped and remapped to the palette, and embedded as base64 because SVGs loaded as images cannot fetch other files. The source image is not in the repository.
- SVG text uses the viewer's system fonts. The katakana on the sign needs a Japanese font, which Windows, macOS, iOS and Android ship by default.

## Maintenance

`node scripts/refresh-dashboard.mjs` (Node.js 20+) regenerates `assets/timetable.svg` from public GitHub data. The weekly workflow runs on the default branch only and uses the built-in token.
