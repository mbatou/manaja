# Early-access email capture → Google Sheet

When a visitor submits their email (via any "Get Early Access" button or the
Contact section), the site POSTs it to `/api/early-access`, which forwards it to
a Google Sheet using a Google Apps Script Web App. This keeps the Sheet's write
access off the public internet — the browser only ever talks to our own API.

## 1. Create the Sheet

1. Go to <https://sheets.google.com> and create a new spreadsheet, e.g.
   **Manaja Early Access**.
2. (Optional) Rename the first tab to `Signups`.
3. Put these headers in row 1: `Timestamp`, `Email`, `Source`, `User Agent`.

## 2. Add the Apps Script

1. In the Sheet: **Extensions → Apps Script**.
2. Delete the placeholder code and paste this:

   ```javascript
   function doPost(e) {
     var lock = LockService.getScriptLock();
     lock.waitLock(20000); // avoid race conditions on concurrent signups
     try {
       var ss = SpreadsheetApp.getActiveSpreadsheet();
       var sheet = ss.getSheetByName('Signups') || ss.getSheets()[0];
       var data = JSON.parse(e.postData.contents);
       sheet.appendRow([
         data.timestamp || new Date().toISOString(),
         data.email || '',
         data.source || '',
         data.userAgent || ''
       ]);
       return ContentService
         .createTextOutput(JSON.stringify({ ok: true }))
         .setMimeType(ContentService.MimeType.JSON);
     } catch (err) {
       return ContentService
         .createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
         .setMimeType(ContentService.MimeType.JSON);
     } finally {
       lock.releaseLock();
     }
   }
   ```

3. **Save** (disk icon).

## 3. Deploy as a Web App

1. **Deploy → New deployment**.
2. Click the gear → **Web app**.
3. Settings:
   - **Execute as:** Me
   - **Who has access:** Anyone
4. **Deploy**, authorize when prompted, and copy the **Web app URL**
   (`https://script.google.com/macros/s/AKfyc.../exec`).

> Re-deploying after a code change: use **Manage deployments → edit → New version**
> so the same URL keeps working.

## 4. Wire it into the app

Add the URL to your environment:

```bash
# .env.local (local)  — and in your host's env vars (e.g. Vercel project settings)
GOOGLE_SHEET_WEBHOOK_URL=https://script.google.com/macros/s/AKfyc.../exec
```

Restart `npm run dev` (or redeploy) and submit a test email — a new row should
appear in the Sheet within a second or two.

## Notes

- **Without the env var**, the API still returns success so the form works in
  local dev, but the signup is **not stored** (a warning is logged server-side).
  Make sure the var is set in production.
- Validation (format + required) happens both client-side and in the API route.
- To switch storage later (Supabase, Airtable, Resend email, etc.), only
  `app/api/early-access/route.ts` needs to change — the UI stays the same.
