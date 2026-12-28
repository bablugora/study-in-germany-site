# My Dream Guide Immigration

An original Germany visa-guidance website for My Dream Guide Immigration,
with route-specific information pages, a public consultation form and a
protected admin inbox. It is not affiliated with a government agency,
university, or law firm.

## Requirements

- Node.js 24 or later
- npm

## Run locally

```powershell
npm install
npm run dev
```

Open the local URL printed by Next.js (usually <http://localhost:3000>). The
SQLite database is created automatically at `data/wegweiser.sqlite`.

## Enquiry inbox access

1. Open `/account` and create an account.
2. From another terminal in this project folder, grant it admin access:

   ```powershell
   npm run make-admin -- "you@example.com"
   ```

3. Sign out and sign back in, then open `/admin`.

Consultation enquiries are stored locally in SQLite. They include the name,
email, phone number, requested service, message, contact consent, and
follow-up status.

## Important before public launch

- Confirm business contact details and WhatsApp availability.
- Confirm the actual service scope, consultancy pricing and any refund terms
  before publishing specific commitments. Route pages currently direct
  visitors to request a current quote.
- The visa cost guide avoids fixed amounts; verify and add any prices only
  when the route, application location and current official fee are confirmed.
- The visa checklist builder is a preparation aid, not an official or
  exhaustive checklist. Its route-specific progress is stored in the visitor's
  browser only; it does not upload documents or sync progress to an account.
- The visa preparation tracker stores visitor-selected stage statuses and
  personal target dates in the browser only. These dates are not official
  appointment availability or processing estimates.
- The Germany arrival guide is general preparation information. Local
  registration and residence-title steps must be confirmed with the
  responsible city and immigration authorities.
- The appointment-preparation guide is general information. An interview,
  biometrics or appointment channel is not universal; follow the current
  instructions from the responsible German mission.
- The application follow-up guide is general information. Status channels,
  processing times and refusal procedures vary; follow the notice and current
  instructions from the responsible German mission.
- Replace the demo illustration with approved brand photography or video.
- Replace the client-story placeholders only with genuine client media or
  feedback that the client has explicitly permitted you to publish.
- Verify visa categories, eligibility, financial and document information
  against current official government sources.
- Publish a privacy notice and configure secure handling and retention for
  personal data.
- Configure email notifications, rate limiting, password reset, and a managed
  production database.
- Do not promise visa approval; decisions are made by the relevant authorities.

## Validation

```powershell
npm run lint
npm run build
```
