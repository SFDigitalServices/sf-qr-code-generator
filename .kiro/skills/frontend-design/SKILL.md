---
name: frontend-design
description: >
  Designs accessible Emerging Technologies web interfaces using the City theme, brand assets, and UI and form
  patterns. Use when building or changing frontend pages, components, forms, layouts, or
  styles, including HTML, CSS, JSX/TSX, Vue, and Svelte files.
---

# Frontend design

Build frontends that feel related through shared foundations and quality standards, not
identical page layouts.

## Workflow

1. **Inspect first.** Identify whether the frontend is new or established, its framework,
   styling conventions, audience, primary task, and whether services are live or mocked.
   Preserve the existing stack; this skill governs design, not framework choice.
2. **Start from the shared theme.** For a new ET frontend, copy
   `assets/et-theme.css` into the application and import it before application-specific styles.
   Reuse its tokens and primitives instead of recreating them. In an established application,
   prefer its working conventions unless adopting the theme is explicitly in scope.
3. **Design the whole task.** Cover each applicable state: initial, loading, useful success,
   empty, partial success, recoverable error, and terminal failure. Mocked UI-first work needs
   the same honest states and must be visibly identified as simulated.

Read [visual foundations](references/visual-foundations.md) for a new frontend or a change to
brand, typography, color, layout, or controls.

Read [interaction patterns](references/interaction-patterns.md) for tables, dialogs,
destructive actions, or asynchronous status.

For forms, uploads, sign-in screens, or AI-assisted results, use the
`frontend-application-patterns` skill.

Read [plain language](references/plain-language.md) when writing or changing visible page copy.

Read [accessibility](references/accessibility.md) whenever interactive behavior changes.

## Gotchas

- Never draw or approximate the City seal. Use the SVGs in `assets/` unchanged.
- Existing applications are evidence, not templates. Reuse their sound conventions without
  copying an unrelated layout or an inaccessible implementation.
- The ET visual foundation is the default for ET products. Preserve an explicitly established
  non-City brand rather than recoloring it.
- `assets/et-theme.css` is the source of truth for shared visual values. Do not transcribe its
  values from prose or fork a second local token set without a documented reason. Build
  components it lacks, such as tables and dialogs, from its tokens, not new literal colors.
- Declaring `font-family` does not load a font. Load or self-host it, keep suitable fallbacks,
  and verify the computed font.
- A clickable `div` or table row is not a control. Use links for navigation and buttons for
  actions.
- `role="dialog"` does not supply focus movement, containment, Escape behavior, or restoration.
- Do not remove focus outlines unless the replacement is clearly visible.
- Status color is supplemental; include visible text.
- A mock proves interface behavior, not backend integration, authentication, or production
  readiness.
