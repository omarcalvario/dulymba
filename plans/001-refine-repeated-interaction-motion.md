# 001 — Refine repeated interaction motion

- **Status**: TODO
- **Commit**: N/A — working directory is not a Git repository
- **Severity**: MEDIUM
- **Category**: Easing & duration; Accessibility; Performance
- **Estimated scope**: 1 CSS file, approximately 20 lines

## Problem

Repeated hover interactions on service and gallery cards run for 450–1200ms. Hover motion is not consistently gated to hover-capable devices, and several selectors animate `all`, allowing unintended properties to transition.

`styles.css:174` (current):

```css
.svc img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:-2;transition:transform 1.2s var(--ease)}
```

`styles.css:208-213` (current):

```css
.g-btn img{width:100%;transition:transform 1s var(--ease),filter .6s}
.g-cap{position:absolute;left:0;right:0;bottom:0;z-index:1;padding:1.4rem;display:flex;align-items:flex-end;justify-content:space-between;gap:1rem;transform:translateY(8px);transition:transform .5s var(--ease)}
.g-cap i{flex-shrink:0;width:44px;height:44px;display:grid;place-items:center;border-radius:50%;background:#fff;color:var(--ink);font-size:1.15rem;opacity:0;transform:scale(.6) rotate(-45deg);transition:all .45s var(--ease)}
```

`styles.css:199,322,344` (current):

```css
.filters button{...;transition:all .3s var(--ease)}
.chips span{...;transition:all .25s var(--ease)}
.social a{transition:all .3s var(--ease)}
```

`styles.css:178,214-217` applies hover-triggered transforms without a `hover:hover` / `pointer:fine` boundary.

## Target

- Keep repeated hover feedback at or below 250ms; use `var(--ease)` for hover transitions.
- Limit hover-only image/caption/icon transforms to `@media (hover: hover) and (pointer: fine)`.
- Preserve keyboard focus feedback (`:focus-visible` / `:focus-within`) independently of hover media queries.
- Replace every `transition: all` in the cited selectors with explicit properties:
  - filters: `background-color`, `color`, `border-color`;
  - chips: `background-color`, `color`, `border-color`;
  - social links: `background-color`, `color`, `border-color`, `transform`.
- Use `250ms var(--ease)` maximum for repeated card hover transforms and color/opacity changes.

## Repo conventions to follow

- Shared easing token is `--ease:cubic-bezier(.22,.8,.24,1)` in `styles.css:26`.
- Explicit transition-property lists are already used in `styles.css:60`, `.btn`, and `styles.css:239`, `.lb-btn`.
- Keep styles in the existing single `styles.css`; do not add dependencies.

## Steps

1. In `styles.css`, set `.svc img` and `.g-btn img` transform transitions to `250ms var(--ease)`, and remove the unused image `filter` transition unless the implementation also identifies an actual filter state change.
2. Set `.g-cap` transform and `.g-cap i` transform/opacity transitions to `200ms var(--ease)`; replace `.g-cap i` `transition:all` with `opacity 200ms var(--ease), transform 200ms var(--ease)`.
3. Replace `transition:all` on `.filters button`, `.chips span`, and `.social a` with explicit changed properties using `200ms var(--ease)`.
4. Gate decorative `:hover` transforms for service and gallery cards inside `@media (hover: hover) and (pointer: fine)`. Keep focus-visible states available to keyboard users; do not make keyboard access depend on hover.
5. Check existing `@media (hover:none)` overrides and remove only rules made redundant by the new hover boundary.

## Boundaries

- Do not change content, layout, project data, or add a motion library.
- Do not remove focus-visible feedback or alter keyboard interaction.
- Do not change the global `--ease` token in this plan.
- If cited selectors have drifted, stop and report instead of improvising.

## Verification

- **Mechanical**: `grep -n 'transition:all' styles.css` should return no occurrences for filters, chips, social links, or gallery caption icons.
- **Feel check**: inspect service cards, gallery cards, filters, chips, and social links with a mouse. Hover feedback should feel immediate and finish within 250ms.
- Test with keyboard only: Tab to gallery cards and filters; focus feedback must remain visible without hover.
- Test touch emulation: tap cards and controls; no sticky/false hover transform should remain.
- In DevTools, set animation playback to 10% and verify the image/caption transformations are short and do not animate unrelated properties.
- Toggle `prefers-reduced-motion`; motion should become gentler while necessary color/opacity feedback remains.
- **Done when**: all targeted transitions are explicit, repeated hover durations are at most 250ms, and hover transforms are limited to hover-capable pointers without removing keyboard feedback.
