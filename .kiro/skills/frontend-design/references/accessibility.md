# Accessibility

Use WCAG 2.2 AA as the baseline unless applicable policy is stricter. Prefer native HTML; add
ARIA only when native semantics cannot express the behavior.

For interactive changes, verify:

- the primary task works by keyboard alone;
- focus is visible, logically ordered, and restored after temporary UI;
- links navigate, buttons act, and custom widgets implement their full keyboard pattern;
- inputs have visible labels and associated instructions and errors;
- important dynamic updates are announced without making every render live;
- icon-only controls have accessible names and decorative images are hidden;
- layouts reflow at narrow widths and browser zoom without clipping;
- hover is not the only path to content or actions; and
- nonessential motion respects reduced-motion preferences.

Automated scans catch only part of this and cannot replace inspecting the criteria above
directly.
