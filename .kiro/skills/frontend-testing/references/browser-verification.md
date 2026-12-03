# Browser verification

Interactive checking of the rendered UI, for what written tests don't cover yet. Use
`playwright-cli` (`npm install -g @playwright/cli`), or another configured browser automation
tool with equivalent commands.

## Setup

1. Confirm the tool: `command -v playwright-cli`. If browsers are missing, run
   `playwright-cli install-browser` -- a normal first-run step, not a reason to skip the check.
2. Start the dev server in the background, then `playwright-cli open <url>`.
3. When finished, `playwright-cli close`; use `kill-all` for stale sessions.

## Commands

- `snapshot` -- the accessibility tree: names, roles, hierarchy. Use it to catch missing labels
  and wrong roles. `find <text>` searches the last snapshot without re-running it.
- `click`, `fill`, `type`, `select`, `upload`, `press` -- complete the task as a user would, then
  check the result with `snapshot` or `screenshot`.
- `console` -- client and hydration errors a page can have despite returning valid HTML.
- `resize <w> <h>` -- use the app's breakpoints, or 375, 768, and 1280 wide. `resize 320 256`
  approximates WCAG's 400% zoom reflow test. Inspect for overlap, clipping, truncation, and
  off-screen content.
- `screenshot` -- visual record for the handoff. It shows appearance, not accessible structure.
- `eval "() => document.fonts.ready.then(() => [...document.fonts].filter(f => f.status === 'loaded').map(f => f.family))"`
  -- lists the fonts that actually loaded.
- `route <pattern> --status 500` and `network-state-set offline` -- force error and failure
  states without a live backend.
- `set-reduced-motion reduce` and `set-forced-colors active` -- check motion preferences and
  high-contrast mode.

For deeper needs such as tracing or video, `playwright-cli install --skills` installs the tool's
own reference skill.

## What to check

Walk through the accessibility criteria in the `frontend-design` skill directly: complete the
primary task by keyboard alone, and exercise every applicable task state, not just success. An
automated scan with zero violations does not establish compliance; record unresolved issues.

## Without a browser

If no browser tool works after setup, run what remains and name exactly what went unconfirmed.
For example: "Verified via a production build and component tests; did not confirm client-side
rendering, layout at any width, keyboard focus, or rendered fonts -- no browser automation was
available."
