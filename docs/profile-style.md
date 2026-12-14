# Quiet Dusk / v2 — anime-inspired engineering dashboard

## Visual direction

Engineer-first, expressive rather than sparse. Combine a cinematic title card, a single character cameo, restrained badges, an engineering focus diagram and public repository snapshot. No project listing.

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
- Local `assets/activity-dashboard.svg` replaces the three unreliable external stats images. Metrics are original public repositories, stars, primary-language repository counts, and last-push year distribution, not a contribution history.
- One existing anime character image as a supporting cameo. Keep the other originals in assets.
- Native Markdown/HTML attributes only; no inline CSS, scripts or fabricated numbers.
- On narrow screens, inspect dashboard text and character wrap. Hero label baseline is y=118 and callout begins at y=145 (27 SVG units).

## References

- https://zzetao.github.io/awesome-github-profile/ (gallery; underlying repository reviewed)
- https://github.com/abhisheknaiidu/awesome-github-profile-readme (anime, icons, dynamic layouts)
- https://github.com/tandpfun/skill-icons
- https://github.com/rowkav09/GitHub-profile-stats
- https://github.com/Ashutosh00710/github-readme-activity-graph

## Maintenance

Regenerate the local SVG with `node scripts/refresh-dashboard.mjs` (Node.js 20+). The weekly workflow refreshes on the default branch after merge; manual dispatch is also available on the default branch. It uses the built-in GitHub token, no custom secrets. If API retrieval fails, the previous SVG remains committed. Other external icons still depend on provider availability. Check rendering before merge.
