# Checks to run before deploy

Run every check and fix failures before telling the builder the app is ready. *Scripted* checks pass or fail the same way every time. *Agent* checks use judgment, so report findings and let the builder review. Say plainly which checks you ran and which you couldn't.

| Check | Kind | How |
|---|---|---|
| Fact sheet complete | Scripted | All fields filled, including the launch checklist; review-by date in the future and within 12 months |
| Code in a City repository | Scripted | `git remote` points to the City's GitHub Enterprise **[TBD: host/org]** |
| Launch steps | Agent | Ask the builder for the consult status and whether the deploy-access request has been sent with the repository link; record the answers in the fact sheet. You can't verify access was granted. |
| No login or cookies | Scripted | No auth or session libraries; no `Set-Cookie` in responses |
| No input leaves the browser | Scripted | Only `GET`/`HEAD` routes (plus `/healthz`) accept no input; no submitting `<form>`; no script sends an input's value via fetch, beacon, WebSocket, or URL; no analytics or error tracking captures field values; each such input has an on-page "not saved or sent" notice |
| No storage | Scripted | No DB drivers, ORMs, file writes, or Cloud Storage clients (except an approved Firestore exception) |
| No generative AI | Scripted | No markers from `no-generative-ai.md` |
| Simple architecture | Scripted | One Dockerfile, one service, no scheduler, queue, or VPC settings |
| Cloud Run config | Scripted | Per `cloud-run-baseline.md`: max instances, service account, labels, secrets |
| Dependencies and secrets | Scripted | Lockfile, audit clean, official registry only, under the dependency limit, secret scan clean |
| Headers, CSP, third parties | Scripted | Headers on every response; CSP origins match the fact sheet plus Google Fonts |
| Accessibility | Scripted + agent | Per `ui-quality.md` |
| Mobile | Scripted + agent | Per `ui-quality.md` |
| Plain language | Scripted + agent | Per `ui-quality.md` |
