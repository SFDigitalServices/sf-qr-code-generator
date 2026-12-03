# Data rules

The builder declares each dataset's level in the fact sheet. Code can't verify that, so the app is built so that a wrong declaration can't cause much harm. When unsure, assume the higher level.

The level names match the City cloud tagging vocabulary used elsewhere in the toolkit (`public`, `internal`, `sensitive`, `protected`, `regulated`).

| Level | Tag value | What it is | In the app's own storage | Shown to the public |
|---|---|---|---|---|
| 1 | `public` | Already available for public release (open datasets, public reports, job postings) | OK | OK |
| 2 | `internal` | Operating information not proactively released (internal phone directory, drafts, minutes) | OK, if not personal information | **No.** Anything the app shows is effectively public, so shown data must be Level 1. |
| 3 | `sensitive` | Need-to-know or regulated: personal information, personnel records, investigative data | **Never** | Only through an approved Level 3 tool (see below) |
| 4 | `protected` | A breach requires notifying people or authorities: SSNs, license numbers, payment cards, health information | **Never, anywhere in the app** | Never |
| 5 | `regulated` | Threats to life or critical infrastructure | **Never** | Never |

## What counts as "stored"

Databases, files, buckets, caches, queues, backups, **logs, error reports, and analytics events**, and emails. If Level 3 data can land in any of them, the app is out of bounds.

## Inputs are allowed only if they stay in the browser

Anything residents type and **send** is Level 3 or worse: names, emails, phone numbers, addresses, case descriptions, and income are personal information, and free-text boxes also collect things nobody asked for, like SSNs. So an input is allowed only if its value is used entirely in the browser and is never sent to the server, stored, or logged. A calculator or local filter that never transmits what was typed is fine (an income calculator that computes a result on-page, for example); a contact form is not.

- The app exposes only `GET` and `HEAD` routes (plus `/healthz`). No `POST`, `PUT`, `PATCH`, or `DELETE` handlers that accept input.
- No `<form>` that submits to the app, and no script that sends an input's value off the page: no form action, `fetch`, `XMLHttpRequest`, `sendBeacon`, WebSocket, or URL (query string, redirect, analytics pixel) ever carries it.
- No error tracking, analytics, or session-replay script may capture field values or keystrokes.
- Near every such input, the page must say plainly that nothing typed there is saved, sent, or recorded (for example: "This stays on your device. Nothing you enter here is sent, saved, or logged.").
- An input that gathers Level 3 data (income, address, other personal or case information), even though it never leaves the browser, still needs a consult with Digital Services before building — staying in the browser limits where the data can go, it doesn't decide whether the use case needs review. Flag it at intake and record it in the fact sheet's data inventory with "browser only, not transmitted" in "Where it lives."
- To actually collect information from residents, link to or embed a **Fillout** or **Airtable** form, so the data goes straight to that system and never through our servers.
- Feedback uses the City's shared feedback tool **[TBD]**, not a custom box.

## Where Level 3 data may live

Level 3 data may be stored only outside our environment, in one of these approved tools:

- **Microsoft:** SharePoint, Excel, and Outlook.
- **Fillout.**
- **Airtable.**

If the builder doesn't have a Fillout or Airtable account, they should contact Digital Services at ds.support@sfgov.org. Don't suggest any other tool, and don't build a workaround.

The app doesn't carry Level 3 data. Linking to or embedding a Fillout or Airtable form is the only supported pattern. An app that relays Level 3 data between a resident and one of these tools needs a written exception. Level 4 and 5 data may not go in any of them through this app.

## Logging

Use the framework's default access logging (method, route, status, timing). Logging statements must not reference request bodies, query strings, headers, or cookies. Don't add error tracking or analytics that captures them.
