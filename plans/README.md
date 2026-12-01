# Animation improvement plans

Project: DULYMBA static website. Base commit: `08e14d0`.

| Plan | Title | Severity | Status |
|---|---|---|---|
| 001 | Refine repeated interaction motion | MEDIUM | IN REVIEW |
| 002 | Add an accessible marquee pause control | MEDIUM | IN REVIEW |
| 003 | Make gallery and FAQ state changes reversible | LOW | IN REVIEW |
| 004 | Reduce decorative motion and unify feedback | LOW | IN REVIEW |
| 005 | Add a fast-to-slow facts scramble reveal | LOW | IN REVIEW |

## Recommended order

1. **001** — smooths the most frequently encountered interactions and limits hover effects to hover-capable devices.
2. **002** — adds an accessible pause mechanism to the continuously moving marquee.
3. **003** — removes filter-triggered animation restarts and gives FAQ closing a deliberate transition.
4. **004** — aligns remaining timing with shared motion conventions and removes unexplained continuous pulsing.
5. **005** — adds a one-time fast-to-slow numeric and character reveal to the facts block.

Plans are independent; no dependencies.
