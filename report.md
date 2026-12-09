# City Prod evaluation: SF QR Code Generator

Repository: `/Users/anna.utgoff/code/qr_code` (`SFDigitalServices/sf-qr-code-generator`)
Date: 2026-12-09

## Who this app is for

Per `APP-FACTSHEET.md` and `README.md`, this app is built for **City employees / City staff** to generate QR codes carrying the City seal for use on City materials that residents see. `city-prod-guardrails` targets public, resident-facing apps and flags City internal tools for escalation (`city-prod-guardrails/SKILL.md#escalate`), though this app has no login, no connection to internal City systems, and handles only a browser-only Level 1 (public URL) input. On 2026-12-09, the builder reported that **Digital Services said to go ahead** with City Prod.

## Checks coverage

- **Scripted (`run_checks.py`):** Fact sheet completeness and review-by date, git remote check, no login/cookies, static browser-only input heuristics, no storage, no generative AI markers, architecture shape (single Dockerfile, no Terraform/queues/VPC), Cloud Run config presence, `package-lock.json` lockfile and dependency count (`1` direct dependency), `npm audit`, `gitleaks`, security header references (`CSP`, `HSTS`, `X-Content-Type-Options`, `Referrer-Policy`), static HTML semantics (`lang`, `h1`, `alt`, `label`, viewport meta), body `font-size`, and Flesch-Kincaid reading grade (`6.0`).
- **Agent judgment (`checks.md` + `ui-quality.md` + `cloud-run-baseline.md`):** Launch-step status check with the builder, `APP-FACTSHEET.md` accuracy review, plain-language walkthrough (sentence length, acronyms, jargon, headings, one next step), City theme and seal asset verification against `frontend-design/assets/`, `package-lock.json` official registry check, Dependabot config check, and hover-dependence review.
- **Live browser (`playwright-core` + Google Chrome + `axe-core` against `node server.js`):** `axe-core` accessibility scan across initial, validation-error, and generated-QR states; full `Tab` / `Shift+Tab` / `ArrowRight` keyboard-trap and `:focus-visible` walk; live network request monitoring during URL entry, QR generation, and PNG download; viewport reflow and element overlap/overflow checks at `320px`, `375px`, `768px`, and `1280px`; `200%` zoom and `320x256` reflow checks; tap-target geometry and spacing checks; loaded Google Fonts check; and existing `npm test` (13 unit tests) + `npm run test:e2e` (6 Chrome tests, including high-contrast mode and failure states).
- **Not run / unable to verify:**
  - `pip-audit`: Not installed (`pip-audit not found`), and **not applicable** because this is a Node.js repository with no Python dependencies or manifest (`package.json` / `package-lock.json` only; `npm audit` and `gitleaks` are both installed and ran cleanly).
  - City GitHub Enterprise remote verification: `[TBD]` host/org has not yet been published by Digital Services.
  - Cloud Run deploy configuration & approved base image: No Cloud Run service YAML or `gcloud run deploy` script is committed in the repo, and the approved minimal base image list is `[TBD]`.

**Summary:** 0 critical, 2 medium, 2 low, 3 not verified, 25 info / passed.

## Critical

None.

## Medium

- **[launch_steps]** `APP-FACTSHEET.md` launch checklist and deploy note are out of sync with the builder's current status. -- `APP-FACTSHEET.md`:9-18 (`city-prod-guardrails/references/checks.md#launch-steps`, `city-prod-guardrails/references/launch-path.md#stage-4-before-the-first-deploy`)
  - Agent check: On 2026-12-09, the builder reported **deploy access is pending** and **Digital Services said to go ahead** on the consult. However, `APP-FACTSHEET.md` currently states `"Deploy access granted | Yes | Approved by Digital Services (reported by owner 2026-12-03)"`, records a `2026-12-03` Cloud Run deploy (`sf-qr-code-generator-322519217734.us-west1.run.app`), and still says `"Confirm whether they said to go ahead"` for the consult row. Per `launch-path.md`, the builder cannot deploy until Digital Services grants access, and `APP-FACTSHEET.md` should reflect actual current status (`apps.sf.gov` / SF.gov embed request is also not yet sent).
- **[dependencies_secrets]** No Dependabot configuration (`.github/dependabot.yml`) found in the repository. -- (`city-prod-guardrails/references/cloud-run-baseline.md#dependencies-and-secrets`)
  - Agent check: `cloud-run-baseline.md` requires Dependabot configured to wait seven days after a release before proposing an update (per `github-actions-cicd`). Add `.github/dependabot.yml` with a 7-day cooldown.

## Low

- **[mobile_tap_targets]** Header app-title link `<a class="et-app-header__name" href="/">QR code generator</a>` measures `123.5 × 22.5` CSS px at `320px`, `375px`, `768px`, and `1280px`, below the `44×44` CSS px tap-target requirement (and below WCAG 2.2 AA `24×24` CSS px minimum target size). -- `public/index.html`:16, `public/et-theme.css`:175 (`city-prod-guardrails/references/ui-quality.md#mobile-first`)
  - Browser check: Inherited from `et-theme.css`'s `.et-app-header__name` styling (which `ui-quality.md` directs apps to use unchanged). Rendering the current-page title as non-interactive text (`<span>`) or increasing its hit-target height/padding in `public/styles.css` would resolve it.
- **[plain_language]** "QR" is not spelled out ("Quick Response") on first use in visible page copy. -- `public/index.html`:20-21 (`city-prod-guardrails/references/ui-quality.md#plain-language`)
  - Agent check: `ui-quality.md` asks to spell out acronyms on first use. "QR" is widely recognized on its own; noted here for builder review rather than changing copy automatically.

## Not verified

- **[fact_sheet]** Cannot verify the repository is on the City's GitHub Enterprise -- Digital Services has not yet published the host/org to check against (`[TBD]` in `checks.md`). (`city-prod-guardrails/references/checks.md#fact-sheet-complete`)
  - Scripted check: `git remote -v` points to `https://github.com/SFDigitalServices/sf-qr-code-generator` (public `github.com`). Confirm with Digital Services that this repository satisfies the City GitHub Enterprise requirement.
- **[cloud_run_config]** No `gcloud run deploy` command or Cloud Run service YAML found in the repository -- cannot verify live Cloud Run max instances, service account, or labels from repo files alone. (`city-prod-guardrails/references/cloud-run-baseline.md#deploy-configuration`)
  - Scripted + agent check: `APP-FACTSHEET.md`:9 documents `max instances 10`, dedicated service account `sf-qr-code-generator@digital-services-ai.iam.gserviceaccount.com` (no roles), `us-west1` `[TBD]`, and labels `[TBD]`, whereas `README.md`:28 states those are set by the City pipeline. Confirm the live/pipeline deploy configuration matches `cloud-run-baseline.md`.
- **[cloud_run_config]** Approved minimal container base image list is `[TBD]` by Digital Services (`Dockerfile` uses `node:22-slim` with non-root `USER node`). -- `Dockerfile`:1,9,14 (`city-prod-guardrails/references/cloud-run-baseline.md#deploy-configuration`)

## Info / passed

- **[fact_sheet]** `APP-FACTSHEET.md` is present with required fields filled in, and review-by date `2027-11-30` is within 12 months. -- `APP-FACTSHEET.md` (`city-prod-guardrails/references/checks.md#fact-sheet-complete`)
- **[no_login]** No auth/session libraries or `Set-Cookie` usage found. (`city-prod-guardrails/SKILL.md#five-rules-that-never-bend`)
- **[browser_only_input]** Static heuristic scan and live Chrome network capture confirmed no input leaves the browser; only local assets and Google Fonts were requested while entering a URL, generating a QR code, and downloading the PNG, and `public/index.html`:25 displays the required "not sent, saved, or logged" notice. (`city-prod-guardrails/references/data-rules.md#inputs-are-allowed-only-if-they-stay-in-the-browser`)
- **[no_storage]** No database/ORM/storage client dependencies or runtime disk writes found. (`city-prod-guardrails/references/simple-architecture.md#is-a-database-ok`)
- **[no_generative_ai]** No generative-AI dependency, hostname, model-file, or secret-name markers found (baseline marker search, not a guarantee against unlisted proxies). (`city-prod-guardrails/references/no-generative-ai.md#how-this-is-checked-marker-search`)
- **[architecture]** Exactly one `Dockerfile` found (`Dockerfile`) and no second-service, Terraform, or scheduler/queue/VPC/Cloud-SQL markers found. -- `Dockerfile` (`city-prod-guardrails/references/simple-architecture.md#needs-a-written-exception`)
- **[dependencies_secrets]** `package-lock.json` is committed, `qrcode` is the only direct dependency (`1` <= `25` `[TBD]` limit), and all 59 locked packages resolve from `https://registry.npmjs.org/`. -- `package.json`, `package-lock.json` (`city-prod-guardrails/references/cloud-run-baseline.md#dependencies-and-secrets`)
- **[dependencies_secrets]** `npm audit` reports no high/critical vulnerabilities (run directly; `pip-audit` is not installed and N/A for this Node.js repo). (`city-prod-guardrails/references/cloud-run-baseline.md#dependencies-and-secrets`)
- **[dependencies_secrets]** `gitleaks` found no secrets in the working tree. (`city-prod-guardrails/references/cloud-run-baseline.md#dependencies-and-secrets`)
- **[headers_csp]** `Content-Security-Policy`, `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`, and `Referrer-Policy: no-referrer` are sent on responses, and CSP origins match `APP-FACTSHEET.md` plus Google Fonts (`fonts.googleapis.com` / `fonts.gstatic.com`) and `data:` for generated QR PNG previews. -- `server.js`:18-31 (`city-prod-guardrails/references/cloud-run-baseline.md#code`, `#third-parties-and-privacy`)
- **[cloud_run_config]** Server listens on `PORT` (default `8080`), answers `/health-check` with `200 ok`, and rejects non-`GET`/`HEAD` methods with `405`. -- `server.js`:63-83 (`city-prod-guardrails/references/cloud-run-baseline.md#deploy-configuration`)
- **[accessibility_axe]** `axe-core` reported `0` violations across `38` passing rules in all three tested live-browser states: initial load, validation error, and generated QR code preview. (`city-prod-guardrails/references/ui-quality.md#accessibility`)
- **[accessibility_keyboard]** Live Chrome `Tab` and `Shift+Tab` walk traversed every interactive control (`a.et-app-header__name` -> `#qr-url` -> `qr-size` radio group -> `#generate-btn` -> `#download-btn`) with `3px solid rgb(56, 110, 191)` `:focus-visible` indicators and zero keyboard traps; `ArrowRight`/`ArrowLeft` selects sizes and `Enter` preserves focus on `#generate-btn`. (`city-prod-guardrails/references/ui-quality.md#accessibility`)
- **[accessibility_semantics]** Static and live DOM checks confirmed `lang="en"`, single `<h1>`, `alt` on every `<img>`, associated labels on all inputs, `role="alert"` + `aria-invalid="true"` on URL errors, and `role="status"` on completion; zero console or page errors. -- `public/index.html`, `src/app.js` (`city-prod-guardrails/references/ui-quality.md#accessibility`)
- **[accessibility_assets]** `public/et-theme.css`, `public/assets/seal-white.svg`, and `public/assets/seal-black.svg` match `frontend-design/assets/` byte-for-byte; `Roboto Flex` and `Roboto Slab` loaded from Google Fonts. (`city-prod-guardrails/references/ui-quality.md#accessibility`)
- **[mobile_reflow]** Viewport meta tag is present; at `320px`, `375px`, `768px`, and `1280px` wide (and at `200%` zoom on `1280px` and `375px`, `640px` equivalent, and `320×256`), `scrollWidth === clientWidth` with `0` horizontal scroll, `0` clipping, and `0` overlaps. (`city-prod-guardrails/references/ui-quality.md#mobile-first`)
- **[mobile_styles]** Body text is `16px` across all viewports; `public/styles.css` uses small-screen base styles with `@media (min-width: 40rem)` for desktop columns and `@media (forced-colors: active)` for high contrast. -- `public/styles.css`:89-106 (`city-prod-guardrails/references/ui-quality.md#mobile-first`)
- **[mobile_tap_targets]** `#qr-url` (`46px` tall), the three `.qr-size` radio cards (`71px` tall with `12px` gaps), `#generate-btn` (`44px` tall), and `#download-btn` (`44px`–`60.4px` tall) all meet `>= 44×44` CSS px across all tested viewports. (`city-prod-guardrails/references/ui-quality.md#mobile-first`)
- **[mobile_hover]** Inspected all stylesheet `:hover` rules (`et-theme.css` and `styles.css`); nothing essential depends on hover. (`city-prod-guardrails/references/ui-quality.md#mobile-first`)
- **[plain_language]** Flesch-Kincaid grade is `6.0` (at or below `8` `[TBD]`). Agent review found short active sentences (~6–10 words on average), everyday wording ("Paste a web address, pick a size, and download the image"), descriptive headings (`QR code generator`, `Your QR code`), and one clear next step at each stage. -- `public/index.html`, `src/app.js` (`city-prod-guardrails/references/ui-quality.md#plain-language`)
- **[repo_tests]** Existing test suite passed against the current build: `npm test` (`13/13` passing) and `npm run test:e2e` (`6/6` Chrome tests passing, including QR scan decode by keyboard alone, error states, and high-contrast mode).
