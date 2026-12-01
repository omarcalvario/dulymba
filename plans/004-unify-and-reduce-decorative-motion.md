# 004 — Unify and reduce decorative motion

- **Status**: TODO
- **Commit**: N/A — working directory is not a Git repository
- **Severity**: LOW
- **Category**: Easing & duration; Cohesion & tokens; Accessibility
- **Estimated scope**: 1 CSS file, approximately 15 lines

## Problem

Some interactive transitions omit the shared easing token, several selectors use `transition: all`, and a decorative hero dot pulses continuously without communicating a state. The reduced-motion rule reduces all animations and transitions to near-zero duration, rather than removing movement while preserving useful feedback.

`styles.css:26` (current token):

```css
--ease:cubic-bezier(.22,.8,.24,1);
```

`styles.css:81,89,308` (current examples):

```css
transition:box-shadow .3s,background .3s
transition:color .2s,background .2s
transition:border-color .2s,box-shadow .2s
```

`styles.css:110-111` (current):

```css
.dot{...;animation:pulse 2.2s infinite}
@keyframes pulse{70%{box-shadow:0 0 0 9px rgba(226,72,47,0)}100%{box-shadow:0 0 0 0 rgba(226,72,47,0)}}
```

`styles.css:460-464` (current):

```css
@media (prefers-reduced-motion:reduce){
  *,*::before,*::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;scroll-behavior:auto!important}
  .marquee-track{animation:none}
  .js .rv{opacity:1;transform:none}
}
```

## Target

- Use the existing `--ease` token for interactive color, shadow, and transform transitions that currently omit it.
- Remove the unexplained repeating pulse from the hero dot; retain its static decorative indicator.
- For reduced motion, remove nonessential movement and continuous animation rather than globally forcing every useful transition to `.01ms`; preserve short opacity/color feedback where it aids comprehension.
- Keep the marquee stopped under reduced motion and hero video paused (video behavior is controlled by `script.js`).

## Repo conventions to follow

- Keep the established `--ease` token; do not create a parallel easing scale.
- Existing focus and state styling should remain; `styles.css:44` sets `:focus-visible`.
- Reduced motion already has one consolidated media query at the end of `styles.css`.

## Steps

1. Replace omitted easing on cited interactive transitions with `var(--ease)`; use explicit transition-property lists rather than `all`.
2. Remove the `.dot` pulse animation and its `@keyframes pulse`; keep the dot's static brand color and dimensions.
3. Rewrite the reduced-motion block to stop continuous/decorative movement and disable positional transforms, while leaving useful opacity/color transitions at a short duration no greater than `200ms`.
4. Preserve `.js .rv` visibility override and the disabled marquee behavior; confirm video playback remains paused by the existing reduced-motion handler in `script.js`.

## Boundaries

- Do not change colors, branding, layout, or content.
- Do not alter the video or add an animation dependency.
- Do not remove visible keyboard focus or functional state feedback.
- If styles have drifted, stop and report instead of improvising.

## Verification

- **Mechanical**: search `styles.css` for `transition:all` in interactive selectors and for `@keyframes pulse`; neither should remain.
- **Feel check**: inspect navigation, form focus, service indicators, and controls in normal motion; useful state feedback must remain coherent.
- Toggle reduced motion: continuous/positional movement must stop, while short color/opacity feedback remains perceivable.
- Test keyboard focus with reduced motion enabled and verify focus visibility is unchanged.
- **Done when**: interactive transition timing consistently uses the shared token, no unexplained pulse remains, and reduced motion suppresses movement without erasing all feedback.
