# Cloud Run, security, and dependency baseline

All items are checkable in the repository, deploy config, or running app.

## Deploy configuration

- Listen on `PORT`. Provide `/healthz` returning 200 and nothing sensitive.
- Stateless: nothing written to local disk matters after a restart.
- Minimum instances 0. Maximum instances **[TBD, default 10]**, so a traffic spike or an attack can't run up the bill.
- Dedicated service account. Not the default compute account, and no `roles/editor`, `roles/owner`, or other broad roles.
- Secrets from Secret Manager, never the repo, `Dockerfile`, or environment-variable literals.
- Service labels follow the City cloud tagging policy **[TBD: confirm the GCP label mapping]**. At minimum: department, owner, `data_classification` (`public` or `internal`), and `internet_exposure=public-facing`.
- Region **[TBD]**. Deployed through the City pipeline **[TBD]** from a City-owned repository.
- Approved minimal base image **[TBD: list]**, non-root user.

## Code

- HTTPS only.
- Every response sends `Content-Security-Policy`, `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`, and `Referrer-Policy`.
- CSP uses `default-src 'self'`, plus the Google Fonts origins below, plus only the origins listed in the fact sheet.
- The app sets no cookies. CORS is limited to the app's own origin.
- Validate input and encode output. No `eval`, no shell commands built from request data, no open redirects.
- No stack traces, debug pages, directory listings, or debug/admin routes in production.

## Dependencies and secrets

- Lockfile committed, versions pinned.
- `npm audit`, `pip-audit`, or `osv-scanner` reports no high or critical findings.
- Every dependency resolves from the official public registry: no git URLs, tarball URLs, or custom registries.
- Dependabot waits seven days after a release before proposing an update, as `github-actions-cicd` sets it up.
- Direct dependencies under **[TBD, suggest 25]**. Don't add a library for something the platform or the City theme provides.
- A secret scan (gitleaks, as in `github-actions-cicd`'s `ci.yml`) of every commit comes back clean.

## Third parties and privacy

- **Google Fonts is allowed, for fonts only.** The City theme (`et-theme.css`) loads its fonts from there. The CSP allows exactly `style-src https://fonts.googleapis.com` and `font-src https://fonts.gstatic.com` for this. Nothing else is loaded from a public CDN, and Google Fonts needs no entry in the fact sheet.
- No advertising, tracking, session-replay, or social scripts. Analytics only through the City's approved tool **[TBD]**.
- Scripts, styles, and images are served from the app itself.
- Every other external origin the page loads or the server calls is in the fact sheet and matches the CSP.
