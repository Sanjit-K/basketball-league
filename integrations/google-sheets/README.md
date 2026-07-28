# Google Sheets registration connection

The website sends registrations to its own
`/api/dih-cup-registration` endpoint. That server-side endpoint forwards valid
submissions to a Google Apps Script web app, so the Google URL and optional
shared secret never reach the browser.

## Connect the sheet

1. Create or open the Google Sheet that should receive registrations.
2. Open **Extensions → Apps Script**.
3. Replace the editor contents with `Code.gs` from this folder.
4. In **Project Settings → Script Properties**, optionally add
   `DIH_CUP_WEBHOOK_SECRET` with a long random value.
5. Choose **Deploy → New deployment → Web app**.
6. Run the app as yourself and allow access for anyone who can submit the public
   tournament form.
7. For a different spreadsheet, copy its deployed `/exec` URL into
   `DIH_CUP_GOOGLE_SHEETS_WEBHOOK_URL` in `.env.local`. The current DIH Cup
   endpoint is already the production fallback.
8. If a shared secret was added, copy the same value into
   `DIH_CUP_GOOGLE_SHEETS_WEBHOOK_SECRET`.
9. Restart the local server.

The script creates a **DIH Cup Signups** tab automatically, appends one row per
team, and rejects duplicate active team names or captain emails. The first 10
active teams receive `Pending` status. Every later team remains eligible to
submit and is automatically marked `Waitlisted`.
