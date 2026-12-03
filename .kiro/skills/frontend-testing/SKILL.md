---
name: frontend-testing
description: >
  Verifies Emerging Technologies frontend behavior with component tests, E2E tests, and real-browser checks. Use
  when writing or running frontend tests, editing *.test.* / *.spec.* files or Playwright
  configuration, or when the user explicitly requests frontend verification.
---

# Frontend testing

Pairs with `frontend-design`: that skill says what an ET frontend should look like and do; this
one says how to confirm it does.

## Workflow

1. **Write the failing test first.** For new behavior or a bug fix, write a test that fails
   before changing the code, then implement until it passes. The CCSF SDLC standard requires this
   by default, not only for complex logic.
2. **Run the automated checks.** Read [component testing](references/component-testing.md) for
   the check sequence.
3. **Decide whether the change needs an E2E test.** Read [E2E testing](references/e2e-testing.md).
4. **Verify the rendered UI in a real browser.** Read
   [browser verification](references/browser-verification.md).
5. **Disclose honestly.** State what was checked, at which widths and states, any boundary still
   mocked, and what could not be confirmed.

## Gotchas

- jsdom has no layout engine and does not load fonts. Component tests cannot confirm wrapping,
  clipping, overlap, or the rendered font; only a real browser can.
- A build, lint pass, or `curl` against the dev server proves the app compiles and the server
  responds -- not that the UI renders or works. Never report one as verifying rendered behavior.
- `userEvent.upload()` drops files that fail the input's `accept` attribute before the
  application sees them. Use `userEvent.setup({ applyAccept: false })` to test the rejection path.
- Before adopting an accessibility matcher package, confirm in one test that it registers at
  runtime and type-checks under the repository's real TypeScript config. Reject it if that needs
  deep internal imports.
- A passing visual snapshot test means "unchanged", not "correct".
