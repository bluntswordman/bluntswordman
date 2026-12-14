# Quiet Dusk / v2 — anime-inspired engineering dashboard

## Visual direction

Engineer-first, expressive rather than sparse. Combine a cinematic title card, a single character cameo, restrained badges, an engineering focus diagram and live activity data. No project listing.

| Token | Value |
| --- | --- |
| Ink | `#151e2d` |
| Panel | `#202a3b` |
| Twilight | `#4a4554` |
| Amber | `#d8aa85` |
| Paper | `#ead5c7` |

## Components

- Original local SVGs: quiet-dusk, chapter-divider, focus-map. Keep static SVG self-contained and descriptive.
- Skill Icons for TypeScript, Go and Java; Shields.io for social links and Zed.
- GHStats for public activity and repository language bars; GitHub Readme Activity Graph for contribution timeline. Match the local palette; never treat language percentages as skill scores.
- One existing anime character image as a supporting cameo. Keep the other originals in assets.
- Native Markdown/HTML attributes only; no inline CSS, scripts or fabricated numbers.
- On narrow screens, inspect the paired stats cards and character wrap; if readability suffers, stack cards at full width.

## References

- https://zzetao.github.io/awesome-github-profile/ (gallery; underlying repository reviewed)
- https://github.com/abhisheknaiidu/awesome-github-profile-readme (anime, icons, dynamic layouts)
- https://github.com/tandpfun/skill-icons
- https://github.com/rowkav09/GitHub-profile-stats
- https://github.com/Ashutosh00710/github-readme-activity-graph

## Maintenance

External images depend on provider availability and caching. Check rendering before merge; use native GitHub activity as fallback if providers fail. No tokens, secrets, new workflows or project claims are required.
