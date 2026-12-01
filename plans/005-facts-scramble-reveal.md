# 005 — Add a fast-to-slow facts scramble reveal

- **Status**: IN REVIEW — browser feel-check pending
- **Commit**: c6ce79b
- **Severity**: LOW
- **Category**: Purpose & frequency; Accessibility
- **Estimated scope**: 2 files, approximately 35 lines

## Problem

The `.facts` block currently counts only the numeric values from zero at a fixed 180ms interval. The text value “Público y privado” never animates, and the numeric update has no fast-to-slow character reveal.

`script.js:234-243` (current):

```js
const cio = new IntersectionObserver(entries => entries.forEach(en => {
  if (!en.isIntersecting) return;
  const el = en.target, to = +el.dataset.count; let n = 0;
  if (reduceMotion) return;
  el.textContent = '0';
  const t = setInterval(() => { n++; el.textContent = n; if (n >= to) clearInterval(t); }, 180);
  cio.unobserve(el);
}), { threshold: .6 });
$$('[data-count]').forEach(el => cio.observe(el));
```

## Target

- Animate all three `.facts dd` values when the facts block enters view: initially show rapidly changing digits/letters, progressively settle characters from left to right, reduce the scramble update rate, then show the exact final value.
- Use a total duration of **1400ms** and an update interval that eases from **30ms** at the start to **150ms** at the end.
- Keep spaces and punctuation fixed. Scramble digits with digits, uppercase letters with uppercase letters, lowercase letters with lowercase letters, and preserve accented Spanish letter cases.
- Respect `prefers-reduced-motion`: show final text immediately and do not scramble.
- Keep the accessible value stable during visual scrambling by setting each `<dd>`'s `aria-label` to its final text before changing the visible text.
- Observe the `.facts` block once, start all values together, and unobserve it whether motion is enabled or reduced.

## Repo conventions to follow

- Use the existing plain JavaScript and `IntersectionObserver` patterns in `script.js`.
- The global reduced-motion preference is `motionPreference`; its initial value is exposed through `reduceMotion` (`script.js:7-8`).
- Keep all edits in `script.js`; no new dependencies or markup are needed.

## Steps

1. Replace the fixed-interval counter observer with an observer on `.facts` using the existing `.6` threshold.
2. On intersection, collect each `.facts dd` final string with `textContent.trim()`, set its `aria-label` to that final string, and unobserve `.facts` immediately.
3. If `reduceMotion` is true, leave all final strings visible and return without scheduling animation.
4. Otherwise, animate each value with `requestAnimationFrame` for 1400ms. At each update, calculate progress from elapsed time; keep spaces and punctuation fixed, scramble unresolved digits/letters using a case-appropriate character set, and settle progressively more leading characters to their final value as progress increases.
5. Increase the update interval from 30ms to 150ms as progress goes from 0 to 1. When progress reaches 1, cancel further updates and assign the exact final string.
6. Avoid intervals that continue after completion or duplicate runs if the observer fires more than once.

## Boundaries

- Do not change the facts labels, final values, layout, or existing count attributes in `index.html`.
- Do not use an external animation library.
- Do not announce each intermediate scramble state to assistive technology; the accessible name remains the final value throughout.
- Do not use animation when reduced motion is requested.
- If the observer or counter markup has drifted, stop and report instead of improvising.

## Verification

- **Mechanical**: `node --check script.js` and `git diff --check` must pass.
- **Feel check**: scroll the facts block into view. All values should flicker quickly at first, settle character by character, visibly slow down, and end exactly as “4”, “3”, and “Público y privado” within 1400ms.
- Scroll away and back; values must not restart.
- Toggle `prefers-reduced-motion`; values must remain final and never scramble.
- Inspect the accessibility tree during animation: the three final values should remain exposed, without intermediate character announcements.
- **Done when**: all three values use the requested fast-to-slow scramble, final strings are exact, and reduced-motion users see static final values.
