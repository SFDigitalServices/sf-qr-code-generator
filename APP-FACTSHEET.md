# City QR Code Generator
<!-- Copy to the repository root as APP-FACTSHEET.md and keep it current.
     It is the owner's record and the starting point for the Agile Governance kickoff. -->
- Purpose (one sentence, in resident terms): City employees make a QR code that carries the City seal, to use on City materials that residents see.
- Department / program: ADM, Digital Services
- Owner (name, email): Anna Utgoff, anna.utgoff@sfgov.org
- Backup contact (name, email): Bekah Otto, bekah.otto@sfgov.org
- Review-by date (no more than 12 months out): 2027-11-30
- Repository and deploy pipeline: https://github.com/SFDigitalServices/sf-qr-code-generator. Deployed to Cloud Run (project digital-services-ai, region us-west1, service sf-qr-code-generator) with `gcloud run deploy --source .` on 2026-12-03. URL: https://sf-qr-code-generator-322519217734.us-west1.run.app. Service account: sf-qr-code-generator@digital-services-ai.iam.gserviceaccount.com (no roles). Max instances 10. Labels: department, owner, data_classification=public, internet_exposure=public-facing. Region, labels and City pipeline are defaults pending Digital Services confirmation [TBD]
## Launch checklist
| Step | Needed? | Status / date |
|---|---|---|
| Consult with Digital Services (usability, accessibility, product goals) | Not required: one task, one audience, no data. Builder says Digital Services has already been contacted. | Confirm whether they said to go ahead |
| City GitHub Enterprise account and repository | Yes | Account exists. Repository: SFDigitalServices/sf-qr-code-generator (retrofit merged to main in PR #2) |
| Fillout or Airtable account (Level 3 form) | No | n/a |
| Deploy access requested (date; repository link sent) | Yes | Sent by owner (reported 2026-12-03) |
| Deploy access granted | Yes | Approved by Digital Services (reported by owner 2026-12-03) |
| `[yourapp].apps.sf.gov` address or SF.gov embed requested (after deploy) | Yes | Deployed 2026-12-03; request not yet sent |
## Data inventory
Include any input left in the browser only (never sent, stored, or logged) — give its level and write "browser only, not transmitted" under "Where it lives." A Level 3 browser-only input still needs a consult.
| Data | Source / owner | Declared level (public / internal / sensitive / protected / regulated) | Shown to public? | Where it lives |
|---|---|---|---|---|
| Text or URL the employee types to encode (expected to be a public link) | City employee using the app | public (Level 1) | No. Only the resulting QR code is shown, to that user | Browser only, not transmitted |
## Storage and architecture
- Database or storage used (default: none): none
- Exceptions approved (who approved, date): none
## External services (APIs called, embeds, scripts; Google Fonts needs no entry)
| Origin | Purpose | Data sent |
|---|---|---|
| none | | |
## Text excluded from the readability check (legally required text)
- none
## Generative AI in the running app
- **None** (required)
