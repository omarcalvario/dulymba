# 003 — Make gallery and FAQ state changes reversible

- **Status**: TODO
- **Commit**: N/A — working directory is not a Git repository
- **Severity**: LOW
- **Category**: Interruptibility; Missed opportunities
- **Estimated scope**: 3 files, approximately 30 lines

## Problem

Gallery filter changes restart entrance keyframes on every visible item using a forced reflow. Rapid filter changes therefore restart animations rather than updating smoothly. FAQ answers animate on open but disappear immediately on close.

`script.js:74-78` (current):

```js
$$('.g-item').forEach((li, i) => {
  const show = f === 'all' || li.dataset.c === f;
  li.hidden = !show;
  if (show) { visible.push(i); li.style.animation = 'none'; li.offsetHeight; li.style.animation = ''; li.style.animationDelay = `${(visible.length - 1) * 60}ms`; }
});
```

`styles.css:204-206` (current):

```css
.g-item{break-inside:avoid;margin-bottom:1rem;animation:gIn .6s var(--ease) both}
@keyframes gIn{from{opacity:0;transform:translateY(20px) scale(.98)}}
```

`styles.css:286-287` (current):

```css
.faq-list details > div{padding:0 3rem 1.5rem 0;color:var(--muted)}
.faq-list details[open] > div{animation:up .4s var(--ease)}
```

## Target

- Remove forced reflow and keyframe restart from the filter handler.
- Use a state transition for gallery item visibility that can retarget on a rapid filter change; preserve the current order and `aria-live` announcement behavior.
- Animate FAQ open and close symmetrically using a native disclosure state, with a grid-row reveal (`0fr` ↔ `1fr`) and opacity only. Do not use `height:auto` animation or force layout reads in the filter handler.
- Keep every transition under 300ms for these interactions.

## Repo conventions to follow

- Project filtering is plain DOM in `script.js:57-71`.
- The FAQ uses native `<details>/<summary>` in `index.html:231-237`.
- Existing motion uses CSS classes and the shared `--ease` token in `styles.css:26`.

## Steps

1. In `styles.css`, change the gallery item entrance to a transition on `opacity` and `transform` with duration `200ms var(--ease)`; define visible and hidden state classes or attributes without animating `display`.
2. In `script.js`, replace the `animation='none'`, `offsetHeight`, and animation-delay assignments with a direct class/state update for each gallery item. Keep `hidden` semantics correct for filtered-out projects and do not force reflow.
3. In `index.html`, wrap the FAQ answer content in an inner element that can participate in a grid row transition, preserving paragraph semantics and reading order.
4. In `styles.css`, implement the FAQ answer reveal with an outer grid row transitioning between `0fr` and `1fr`, inner `min-height:0`/overflow handling, opacity transition, and `200ms var(--ease)`. Ensure the closed content is not keyboard-focusable or exposed as visible content; preserve native `<details>` semantics.
5. Add a `prefers-reduced-motion` treatment that removes positional movement while retaining a short opacity/state cue.

## Boundaries

- Do not replace native `<details>` with a custom ARIA accordion.
- Do not change filtering logic, project ordering, project descriptions, or gallery modal behavior.
- Do not introduce a dependency or forced synchronous layout read.
- If browser support for the proposed native disclosure styling is insufficient, stop and report the support gap rather than silently shipping a one-way animation.

## Verification

- **Mechanical**: `node --check script.js` must pass; inspect filter code to confirm no `offsetHeight` forced reflow remains.
- **Feel check**: rapidly switch between two filters several times; transitions should retarget without restarting an entrance sequence or flashing.
- Open and close FAQ entries repeatedly using mouse, Enter, and Space. The answer should reveal and collapse smoothly while native disclosure behavior remains intact.
- Test reduced motion and narrow mobile viewports; content must remain readable, not clipped, and operable.
- In DevTools at 10% playback, confirm the FAQ answer collapses with the state and no content becomes focusable while closed.
- **Done when**: filter changes have no forced reflow/keyframe restart, and FAQ open/close both have an accessible, reversible transition.
