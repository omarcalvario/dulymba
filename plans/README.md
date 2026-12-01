# Animation improvement plans

Project: DULYMBA static website. The working directory is not a Git repository, so no commit hash is available.

| Plan | Title | Severity | Status |
|---|---|---|---|
| 001 | Refine repeated interaction motion | MEDIUM | TODO |
| 002 | Add an accessible marquee pause control | MEDIUM | TODO |
| 003 | Make gallery and FAQ state changes reversible | LOW | TODO |
| 004 | Reduce decorative motion and unify feedback | LOW | TODO |

## Recommended order

1. **001** — smooths the most frequently encountered interactions and limits hover effects to hover-capable devices.
2. **002** — adds an accessible pause mechanism to the continuously moving marquee.
3. **003** — removes filter-triggered animation restarts and gives FAQ closing a deliberate transition.
4. **004** — aligns remaining timing with shared motion conventions and removes unexplained continuous pulsing.

Plans are independent; no dependencies.
