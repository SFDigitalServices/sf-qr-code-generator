# What "simple" means

## Allowed

- One Cloud Run service built from one container, stateless.
- Static pages, or a small server-rendered app, in the approved stack: **Python (uv) or TypeScript/React (npm)** [TBD: confirm].
- Content baked into the app at build time (JSON, CSV, Markdown in the repository), updated by redeploying.
- Read-only `GET` calls over HTTPS to documented public APIs, such as DataSF, with in-memory caching. Each is listed in the fact sheet.
- Secrets in Secret Manager.
- The City theme and assets from `frontend-design` (`et-theme.css`).
- Default Cloud Logging and Cloud Run metrics.

## Needs a written exception

- A second service (no microservices, no separate "API" service).
- Background workers, scheduled jobs, Cloud Run jobs, Cloud Scheduler, queues, Pub/Sub, Redis.
- Any login or session system, including "just a simple admin page".
- File uploads or Cloud Storage buckets.
- Email, SMS, or push notifications.
- Payment processing.
- Cloud SQL, any self-run database, or more than one data store.
- VPC connectors, private networking, or access to City internal systems.
- Custom domains, load balancers, or DNS. After deployment, Digital Services arranges a `[yourapp].apps.sf.gov` address or embedding in SF.gov.
- GKE, Compute Engine, or any Google Cloud service not on the approved list **[TBD]**.
- Fetching a URL a visitor supplies, or scraping.

## Is a database OK?

Work down this list and stop at the first yes:

1. Can the data live in the repository and update by redeploying? Do that. Most informational apps stop here.
2. Can the app read it live from a public API and cache it in memory? Do that.
3. Does the app need to record something residents submit? Use a Fillout or Airtable form instead (see `data-rules.md`).
4. Still need a store? Request an exception for **one Firestore database**: Level 1–2 non-personal data only, no free text, writes limited to fixed-list values or counters, collections documented in the fact sheet.

Never use SQLite, JSON files written at runtime, or any other file on the container's disk to store data. Cloud Run's disk is temporary, so the data disappears silently when an instance restarts or scales. Never run a database inside the container.
