# Launch path: the steps only the builder can do

The agent can't open accounts, request access, send email, or deploy. At each stage below, tell the builder what's next, draft any message they need to send, and update the launch checklist in `APP-FACTSHEET.md`. Never say a message was sent or access was granted unless the builder tells you so. Draft messages are below.

## Stage 1: the first prompt

Before any code:

1. Ask the intake questions in `SKILL.md`, plus: Does the department already have a City GitHub Enterprise account? Has the builder talked to Digital Services about this app?
2. Show the builder the "What the builder must do themselves" table from `SKILL.md`, leaving out rows that don't apply (no Fillout or Airtable row unless the app will link to a form holding Level 3 data; no GitHub row if they already have one). Suggest starting the GitHub Enterprise request now, since it's the step most likely to take time.
3. Decide whether the app needs a consult, using the next section. Tell the builder your decision and why. They can still choose a consult for a simple app.

### Does this app need a consult?

Recommend a consult if any of these is true **[TBD: Digital Services to confirm these criteria]**:

- It guides residents through a multi-step process, or has more than one main task.
- It has more than about five pages.
- It covers eligibility, benefits, legal, safety, or emergency information.
- It overlaps or replaces something already on SF.gov or in another City service.
- It needs several languages, or serves a group with specific access needs.
- It links to a form that holds Level 3 data, or has an input (even browser-only, never transmitted) that collects Level 3 data such as income or address.
- It combines data from several sources.
- The builder isn't sure.

Otherwise treat it as simple: one main task, one clear audience, content from one source. Record the decision in the fact sheet.

## Stage 2: before coding, if a consult is needed

Help the builder write a spec with `assets/APP-SPEC.md`, to send to Digital Services for a consult on usability, accessibility, and product goals.

- Ask for each section in turn. Leave anything unknown as an open question; don't invent facts, users, or goals.
- Draft the consult email (below). The builder sends it.
- Don't write app code until the builder says the consult is done or Digital Services has said to go ahead. Record the date in the fact sheet.

## Stage 3: while building

Remind the builder of a step when the work first needs it:

- The app will link to a form that holds Level 3 data: they need a Fillout or Airtable account from Digital Services. Draft the email below.
- Any other time a request would break a rule: follow the "Escalate" section of `SKILL.md`.

## Stage 4: before the first deploy

Trigger: the builder says the app is ready, asks how to deploy, or the checks pass.

1. Run the checks in `references/checks.md` and fix failures.
2. Confirm the code is in a repository on the City's GitHub Enterprise **[TBD: org name]**. If the builder has no account, draft the GitHub Enterprise email below.
3. Draft the deploy-access request below, with the repository link, the fact sheet, and the check results. The builder sends it to Digital Services.
4. Tell the builder they can't deploy until Digital Services grants access. Don't help deploy the app anywhere else, including a personal cloud or hosting account.

## Stage 5: after deploy

Trigger: the builder says the app is deployed or live, or asks how residents will find it.

Draft the address request below. Digital Services can set up a `[yourapp].apps.sf.gov` address, or have the app embedded in SF.gov. Remind the builder of the owner and the review-by date in the fact sheet.

## Message drafts

Fill in from the fact sheet and the conversation. Keep each message short and have the builder review it before sending.

**Consult request** (to ds.support@sfgov.org)
Subject: Consult request: [app name]
Hello, [department] is planning a resident-facing app, [app name], for City Prod. Before we start building, we'd like a consult on usability, accessibility, and product goals. Our draft spec is below. [Paste spec.] Owner: [name, email].

**GitHub Enterprise account** (to dtis.helpdesk@sfgov.org, cc ds.support@sfgov.org)
Subject: GitHub Enterprise account for [department]
Hello, [department] doesn't yet have a City GitHub Enterprise account, and we need one to build and deploy a resident-facing app on City Prod. Who should set it up for [name, email, role]? Digital Services is copied.

**Fillout or Airtable account** (to ds.support@sfgov.org)
Subject: [Fillout or Airtable] account for [app name]
Hello, [app name] will link to a [Fillout or Airtable] form that collects [type of information], which we've classified as Level 3. Could we get an account for [name, email]?

**Deploy access** (to ds.support@sfgov.org)
Subject: Request to deploy [app name] on City Prod
Hello, [app name] is ready to deploy on City Prod. Repository: [link]. Purpose: [one sentence]. Owner: [name, email]; backup: [name, email]. Highest data level: [level]. External services: [list or none]. The automated checks pass. The fact sheet is attached. Please grant us access to deploy.

**Address or SF.gov embed** (to ds.support@sfgov.org)
Subject: Address for [app name]
Hello, [app name] is deployed at [Cloud Run URL]. Repository: [link]. We'd like either a [yourapp].apps.sf.gov address or to have the app embedded in SF.gov. Which fits best?
