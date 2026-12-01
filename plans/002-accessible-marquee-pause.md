# 002 — Add an accessible marquee pause control

- **Status**: TODO
- **Commit**: N/A — working directory is not a Git repository
- **Severity**: MEDIUM
- **Category**: Accessibility; Purpose & frequency
- **Estimated scope**: 3 files, approximately 25 lines

## Problem

The specialization marquee moves continuously on a 45-second loop and only pauses on pointer hover. Keyboard users have no way to stop it. The duplicated second list is already hidden from assistive technology.

`styles.css:157-158` (current):

```css
.marquee-track{display:flex;flex-shrink:0;animation:marquee 45s linear infinite}
.marquee:hover .marquee-track{animation-play-state:paused}
```

`index.html:103-110` contains the marquee and duplicate list.

## Target

- Add a native button labeled “Pausar animación” / “Reanudar animación” next to the marquee.
- The button toggles a paused state on the marquee track and updates its accessible name and `aria-pressed`.
- Preserve hover pause as an additional pointer convenience, not the only control.
- Under reduced motion, keep the marquee stopped and hide or disable the pause button because it has no action.

## Repo conventions to follow

- The site uses native `<button>` controls and updates accessible attributes in `script.js` (for example the project filters at `script.js:58-70`).
- Reduced motion is already detected by CSS at `styles.css:460-464`; script setup is plain DOM JavaScript.
- The secondary duplicated marquee list is `aria-hidden="true"` and must remain so.

## Steps

1. In `index.html`, add a native button adjacent to `.marquee-track` within `.marquee`, initially labeled “Pausar animación”, with `type="button"` and `aria-pressed="false"`.
2. In `styles.css`, add a paused-state selector that sets `.marquee-track { animation-play-state: paused; }`; retain hover pause. Style the button with a visible focus state and sufficient contrast without changing the moving content layout at narrow widths.
3. In `script.js`, bind the button once after DOM access: toggle the paused class/state, set `aria-pressed`, and switch the label between “Pausar animación” and “Reanudar animación”.
4. When `(prefers-reduced-motion: reduce)` matches, leave the marquee animation disabled and remove the pause button from keyboard navigation (or hide it); respond if the preference changes at runtime.

## Boundaries

- Do not add dependencies or change the marquee text.
- Keep the duplicate content hidden from assistive technology.
- Do not rely on hover as the only pause mechanism.
- If the markup has drifted, stop and report instead of improvising.

## Verification

- **Mechanical**: `node --check script.js` must pass.
- **Feel check**: Tab to the pause control, activate with Enter and Space, and verify the marquee stops/resumes and the label and `aria-pressed` stay synchronized.
- Confirm pointer hover still pauses and leaving resumes only when the user has not explicitly paused it; explicit pause must remain paused after pointer leaves.
- Toggle `prefers-reduced-motion`; the marquee must stay still and the inactive pause control must not receive focus.
- **Done when**: keyboard, pointer, and reduced-motion states behave consistently without duplicate announcements from the hidden list.
