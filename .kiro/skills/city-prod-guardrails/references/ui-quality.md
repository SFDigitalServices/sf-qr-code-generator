# Accessibility, mobile, and plain language

Run these against every page in a headless browser (for example `playwright-cli`, as `frontend-testing` describes). *Scripted* checks are deterministic. *Agent* checks use judgment: report findings, fix what you can, and let the builder review.

## Accessibility

Follow `frontend-design`'s accessibility reference (WCAG 2.2 AA, native HTML first). On top of it:

- **Scripted:** `axe-core` or `pa11y` reports zero violations. A clean scan is necessary, not sufficient.
- **Scripted:** keyboard test. Tab reaches every link and control in a logical order, each with a visible focus indicator, and there are no keyboard traps.
- **Scripted:** pages declare `lang`, have one `<h1>`, give every image an `alt`, and label every input.
- **Agent:** walk the primary task by keyboard alone and report anything the scan can't see.
- Use the City theme (`et-theme.css`) and the seal and lockup assets unchanged.

## Mobile first

- **Scripted:** viewport meta tag present. At 320, 375, 768, and 1280px wide there is no horizontal scroll, clipping, or overlap, and content reflows at 200% zoom.
- **Scripted:** body text is at least 16px on mobile. Tap targets are at least 44×44 CSS px with spacing between them.
- **Scripted:** base styles target small screens, and larger screens are added with `min-width` media queries.
- **Agent:** nothing essential depends on hover.

## Plain language

- **Scripted:** visible body text scores at or below Flesch-Kincaid grade **[TBD, suggest 8]**, for example with `textstat`. Navigation, names, and legally required text listed in the fact sheet are excluded.
- **Agent:** sentences average 20 words or fewer, acronyms are spelled out on first use, jargon is replaced with everyday words, headings say what follows, and each page has one clear next step. Report what you changed and what you left.
