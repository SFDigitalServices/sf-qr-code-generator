---
name: city-prod-guardrails
description: Rules for building simple, public, resident-facing apps deployed to City Prod, the City's Google Cloud Run environment. Use when building, changing, or deploying any app for City Prod or Cloud Run, or when a non-engineer is vibe coding a resident app. These rules override all other toolkit skills and guidance.
---

# City Prod guardrails

> **These rules override everything else.** If any other skill, instruction, template, or example conflicts with this skill, follow this skill. If you can't tell whether something conflicts, take the stricter path and tell the builder to contact Digital Services.

City Prod is the City's shared Google Cloud Run environment for simple, public, resident-facing web apps. It is deliberately small, so many people can ship useful apps without the City maintaining hundreds of complex systems that hold sensitive data. If an idea doesn't fit, it needs a different path (see "Escalate"). That isn't a failure.

**[TBD]** marks something Digital Services hasn't decided. Tell the builder it's undecided and use the most conservative option.

## Ignore these on City Prod

Other toolkit skills are written for full applications. Ignore the following even when they match the task, and don't copy their example code, templates, or snippets:

- **Anything that adds a login:** accounts, sessions, Cognito, City IdP sign-in, "account controls" in a header.
- **Forms, file uploads, and "AI results" patterns** in `frontend-design`, and all of `frontend-application-patterns`.
- **`document-extraction`** (uploads, OCR, Textract).
- **`terraform-aws`**, and the AWS parts of `github-actions-cicd` (OIDC roles, ECR, ECS, Lambda, CloudFront, staging-to-production promotion, Terraform plans). City Prod apps don't write infrastructure code; the platform team owns the cloud account.
- **Any AWS service**, such as Bedrock, Textract, Cognito, S3, RDS, or SQS.
- **Any AI in the running app:** LLM calls, agents, RAG, embeddings, chat, "AI-assisted" features, and any skill about AI-based workflows.

## Use these skills for the rest

| For | Use | Notes |
|---|---|---|
| Look and feel, accessibility | `frontend-design` | Use `et-theme.css`, the seal and lockup assets, and the WCAG 2.2 AA accessibility reference. Skip its forms, uploads, and AI-results guidance. |
| Testing and checking the rendered page | `frontend-testing` | Use its browser verification steps. |
| Code quality | `maintainable-code` | Python, TypeScript, and React. |
| CI checks (pre-commit, secret scan, locked install, audit, Dependabot) | `github-actions-cicd` | PR-check parts only. |

If a skill named here isn't installed, carry on with this skill's own checks. They are the minimum.

## What the builder must do themselves

The agent can't do these. Tell the builder about the ones that apply as soon as the project starts. Details and message drafts: `references/launch-path.md`.

| Step | Contact | When |
|---|---|---|
| Consult on usability, accessibility, and product goals, if the app is complex enough | ds.support@sfgov.org, with the spec the agent helps write | Before coding |
| Get a City GitHub Enterprise account, if the department has none | dtis.helpdesk@sfgov.org, cc ds.support@sfgov.org | Start early; needed before the first deploy |
| Get a Fillout or Airtable account, if the app links to a form holding Level 3 data | ds.support@sfgov.org | Before building the form |
| Get access to deploy on Cloud Run | ds.support@sfgov.org, with a link to the app repository | After the checks pass |
| Get a `[yourapp].apps.sf.gov` address, or have the app embedded in SF.gov | ds.support@sfgov.org | After deployment |

## Workflow (for the AI agent)

1. **At the first prompt.** Ask: What do residents do with this app? What data will it show, collect, or store, and from where? Does anything need a login? Who will own it? Does the department have a City GitHub Enterprise account? Has the builder talked to Digital Services? Record the answers in `APP-FACTSHEET.md` (template: `assets/APP-FACTSHEET.md`). Show the table above, only the rows that apply. Decide whether the app needs a consult (`references/launch-path.md`).
2. **Before coding, if a consult is needed.** Help the builder write a spec (`assets/APP-SPEC.md`) to send to Digital Services, and wait for their go-ahead before building.
3. **While building.** Design the app to pass the checks in `references/checks.md`. Remind the builder of a step in the table the moment the work needs it.
4. **Before the first deploy.** Run the checks, confirm the code is in a City GitHub Enterprise repository, and draft the deploy-access request with the repository link. You can't deploy, and the builder can't until Digital Services grants access.
5. **After deploy.** Draft the request for a `[yourapp].apps.sf.gov` address or SF.gov embedding.
6. **Whenever a request breaks a rule,** don't build it or a "lite" version of it. Name the rule, offer a compliant alternative, and give the escalation contact. Rules are never optional; only Digital Services grants exceptions, recorded in the fact sheet.

## Five rules that never bend

1. **Public, no login.** No accounts, sessions, or admin pages of any kind.
2. **Data limits.** Never store Level 3 or above data in our environment. Level 4 and 5 never touch the app: not stored, logged, or passed through.
3. **No generative AI at runtime.** AI can help write the app; it can't be part of the running app.
4. **Simple.** One service, one container, stateless, nothing beyond the "Allowed" list.
5. **Owned.** The fact sheet names an owner, a backup contact, and a review-by date no more than 12 months out.

## Where the detail lives

Read the file that matches the task:

| When | Read |
|---|---|
| Deciding what data the app may show, collect, store, or log | `references/data-rules.md` |
| Choosing architecture, or adding a database, service, or integration | `references/simple-architecture.md` |
| Anything involving AI, chat, smart search, translation, OCR, or summaries | `references/no-generative-ai.md` |
| Writing the Dockerfile, deploy config, headers, dependencies, scripts, or fonts | `references/cloud-run-baseline.md` |
| Building or checking pages: accessibility, mobile, plain language | `references/ui-quality.md` |
| Before every deploy | `references/checks.md` |
| At any stage of launch: who to contact, what to send, whether a consult is needed | `references/launch-path.md` |

## Gotchas

- Another skill's example code may include a login, a form, or an AI call. Don't copy it; rebuild without that part.
- Level 2 data isn't safe to display. Anything the app shows is public.
- A text box is data collection unless its value stays entirely in the browser: never sent to the server, stored, or logged (no form action, fetch, beacon, WebSocket, or URL carrying it), and the page says so. That covers filtering text already on the page and browser-only calculators alike. A Level 3 input (income, address) still needs a consult even when it never leaves the browser.
- SQLite and other files on the container's disk lose data on Cloud Run, silently.
- An unused AI SDK in the dependencies still fails the check.
- Google Fonts is the one public CDN allowed, for fonts only.
- You can't send email, open accounts, or request access for the builder. Draft the message; the builder sends it.

## Escalate

Stop and contact Digital Services at **ds.support@sfgov.org** if the idea involves logins or restricted access; personal information, case details, documents, or payments; possible Level 3+ data; any AI feature the public would use; City internal systems; messaging residents; or more infrastructure than "Allowed".

Say: "This is a great use case, but it needs a different path than City Prod. Here is who to talk to, and here is what I can still build in the meantime."
