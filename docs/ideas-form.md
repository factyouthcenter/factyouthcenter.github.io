# "Bring Your Own Ideas" Form Specification

**Project:** FACT website
**Status:** Draft
**Last updated:** 2026-10-10
**Related:** `stack.md`, `privacy.md`, `accounts.md`, `operations.md`

## 1. Purpose

Let visitors send the organization an idea for a project, mobility, workshop, or discussion. Submissions must reach the team in a place non-technical volunteers can use (a spreadsheet) and trigger an email notification. The site itself stays static.

## 2. User flow

1. Visitor opens `/ideas`.
2. Fills in name, email, optional phone, idea type, and the idea text. Ticks the consent box.
3. Presses "Send my idea". The button shows "Sending...".
4. The browser posts the data to a Google Apps Script web app.
5. The script validates, writes a row to the Google Sheet, and emails the organization.
6. The page shows a thank-you message (or a clear error) without reloading.
7. The team reads the idea in the Sheet, updates its Status, and replies from the organization's mailbox.

## 3. Fields

| Field (`name`) | Label | Type | Required | Validation | Max length |
|---|---|---|---|---|---|
| `name` | Name | text | Yes | At least 2 characters | 100 |
| `email` | Email | email | Yes | Valid email format | 200 |
| `phone` | Phone (optional) | tel | No | Digits, spaces, `+ ( ) . -`, 6-30 characters | 30 |
| `type` | What is your idea about? | select | Yes | One of the allowed values below | n/a |
| `idea` | Your idea | textarea | Yes | At least 10 characters | 3000 |
| `consent` | Consent checkbox | checkbox (value `yes`) | Yes | Must be `yes` | n/a |
| `website` | Honeypot | text, hidden | No | Must be empty | n/a |
| `cf-turnstile-response` | Turnstile token | hidden (added by widget) | Only if Turnstile is on | Verified server-side | n/a |

Allowed `type` values: `erasmus-project`, `mobility`, `local-activity`, `workshop-event`, `discussion`, `other`. Labels are translated in the interface. Unknown values are stored as `other`.

## 4. Frontend requirements

- Every input has a visible `<label>`. The status message uses `role="status"` and `aria-live="polite"`.
- Native browser validation is used (`required`, `type`, `maxlength`). Messages are not blocked by custom scripts.
- The honeypot is positioned off-screen (not `display: none`), has `tabindex="-1"` and `autocomplete="off"`, and is hidden from assistive technology with `aria-hidden`.
- The consent label links to `/privacy` and states who receives the data and for how long (`privacy.md`).
- The button is disabled while sending, to prevent double submissions.
- Request timeout of 15 seconds, with a clear failure message and the fallback email address.
- No data is stored in the browser.
- The Apps Script URL is read from the environment variable `PUBLIC_IDEAS_ENDPOINT`. It is not secret (it is visible in the page source), but it is configured in one place.
- All visible text is translatable (Greek and English if the site is bilingual).

### Messages

| State | Text (English draft) |
|---|---|
| Sending | Sending... |
| Success | Thank you! We received your idea and will get back to you. |
| Validation error | Please check your details and try again. |
| Failure or timeout | Something went wrong. Please try again, or email us at `<contact email>`. |

### Component: `src/components/IdeaForm.astro`

```astro
---
const endpoint = import.meta.env.PUBLIC_IDEAS_ENDPOINT;
---
<form id="idea-form" method="post" data-endpoint={endpoint}>
  <div class="field">
    <label for="name">Name</label>
    <input id="name" name="name" type="text" autocomplete="name" required minlength="2" maxlength="100" />
  </div>

  <div class="field">
    <label for="email">Email</label>
    <input id="email" name="email" type="email" autocomplete="email" required maxlength="200" />
  </div>

  <div class="field">
    <label for="phone">Phone (optional)</label>
    <input id="phone" name="phone" type="tel" autocomplete="tel" maxlength="30" />
  </div>

  <div class="field">
    <label for="type">What is your idea about?</label>
    <select id="type" name="type" required>
      <option value="erasmus-project">An Erasmus+ project</option>
      <option value="mobility">A mobility / exchange</option>
      <option value="local-activity">A local activity</option>
      <option value="workshop-event">A workshop or event</option>
      <option value="discussion">A discussion topic</option>
      <option value="other">Something else</option>
    </select>
  </div>

  <div class="field">
    <label for="idea">Your idea</label>
    <textarea id="idea" name="idea" rows="8" required minlength="10" maxlength="3000"></textarea>
  </div>

  <!-- Honeypot: real visitors never see or fill this field -->
  <div class="hp" aria-hidden="true">
    <label for="website">Leave this field empty</label>
    <input id="website" name="website" type="text" tabindex="-1" autocomplete="off" />
  </div>

  <!-- Turnstile (only if enabled, see section 9):
  <div class="cf-turnstile" data-sitekey="PUBLIC_SITE_KEY"></div> -->

  <div class="field consent">
    <input id="consent" name="consent" type="checkbox" value="yes" required />
    <label for="consent">
      I agree that [Organization] stores my name, email and phone number (if provided)
      to read and reply to my idea. See the <a href="/privacy">Privacy Policy</a>.
    </label>
  </div>

  <button type="submit">Send my idea</button>
  <p id="form-status" role="status" aria-live="polite"></p>
</form>

<style>
  .hp { position: absolute; left: -9999px; width: 1px; height: 1px; overflow: hidden; }
</style>

<script>
  const form = document.getElementById('idea-form') as HTMLFormElement;
  const statusEl = document.getElementById('form-status') as HTMLElement;
  const button = form.querySelector('button[type="submit"]') as HTMLButtonElement;
  const endpoint = form.dataset.endpoint as string;

  const MESSAGES = {
    sending: 'Sending...',
    ok: 'Thank you! We received your idea and will get back to you.',
    invalid: 'Please check your details and try again.',
    failed: 'Something went wrong. Please try again, or email us at info@example.org.',
  };

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    button.disabled = true;
    statusEl.textContent = MESSAGES.sending;

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 15000);

    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        body: new URLSearchParams(new FormData(form) as any), // form-urlencoded avoids CORS preflight
        signal: controller.signal,
      });
      const data = await res.json();
      if (data.ok) {
        form.reset();
        statusEl.textContent = MESSAGES.ok;
      } else {
        statusEl.textContent = MESSAGES.invalid;
      }
    } catch (err) {
      statusEl.textContent = MESSAGES.failed;
    } finally {
      clearTimeout(timer);
      button.disabled = false;
      // If Turnstile is enabled, call turnstile.reset() here: tokens are single-use.
    }
  });
</script>
```

**CORS fallback.** If the browser blocks reading the Apps Script response, replace the `fetch` call with `fetch(endpoint, { method: 'POST', body, mode: 'no-cors', signal })` and show the success message. The submission still arrives, but the page can no longer see server-side validation errors, so keep the client-side validation strict.

## 5. Backend: Google Sheet

Create a Google Sheet in the dedicated organization Google account (`accounts.md`) with a tab named `Ideas`. Run `setupSheet()` (section 6) once to create:

| Column | Content |
|---|---|
| A | Timestamp |
| B | Name |
| C | Email |
| D | Phone |
| E | Type |
| F | Idea |
| G | Status (dropdown: New, In review, Active, Archived) |
| H | Notes (free text for the team) |

Columns B-F are set to **plain text**, so nothing a visitor types (for example `=IMPORTXML(...)`) is ever treated as a formula. Phone numbers also keep their leading `+` and zeros. Share the Sheet only with named people (`privacy.md`).

## 6. Backend: Apps Script (`Code.gs`)

In the Sheet: **Extensions > Apps Script**. Replace the settings at the top with real values.

```javascript
/**
 * "Bring your own ideas" form handler.
 * Container-bound to the Google Sheet.
 */
const SHEET_NAME = 'Ideas';
const NOTIFY_EMAIL = 'info@example.org';   // several addresses: comma-separated
const MAX_EMAILS_PER_HOUR = 20;            // protects the daily mail quota during a spam wave
const RETENTION_MONTHS = 12;               // board decision, see privacy.md
const ALLOWED_TYPES = ['erasmus-project', 'mobility', 'local-activity', 'workshop-event', 'discussion', 'other'];
const STATUSES = ['New', 'In review', 'Active', 'Archived'];
const LIMITS = { name: 100, email: 200, phone: 30, idea: 3000 };

/** Health check: opening the URL in a browser shows "OK". */
function doGet() {
  return ContentService.createTextOutput('OK');
}

function doPost(e) {
  try {
    const p = (e && e.parameter) || {};

    if (p.website) return reply(true);                                   // honeypot: pretend success
    if (!verifyTurnstile(p['cf-turnstile-response'])) return reply(false, 'captcha');

    const data = validate(p);
    if (data.error) return reply(false, data.error);

    saveAndNotify(data);
    return reply(true);
  } catch (err) {
    console.error(err);
    return reply(false, 'server');
  }
}

function validate(p) {
  const d = {
    name:  clean(p.name,  LIMITS.name),
    email: clean(p.email, LIMITS.email),
    phone: clean(p.phone, LIMITS.phone),
    idea:  clean(p.idea,  LIMITS.idea),
    type:  ALLOWED_TYPES.indexOf(p.type) >= 0 ? p.type : 'other',
  };
  if (p.consent !== 'yes')                                         d.error = 'consent';
  else if (d.name.length < 2)                                      d.error = 'name';
  else if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(d.email))            d.error = 'email';
  else if (d.phone && !/^[+()\d\s.-]{6,30}$/.test(d.phone))        d.error = 'phone';
  else if (d.idea.length < 10)                                     d.error = 'idea';
  return d;
}

function saveAndNotify(d) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);                       // throws if busy for 10 s: caught in doPost
  let sendMail = false;
  try {
    SpreadsheetApp.getActive().getSheetByName(SHEET_NAME)
      .appendRow([new Date(), d.name, d.email, d.phone, d.type, d.idea, 'New']);
    sendMail = allowEmail();
  } finally {
    lock.releaseLock();
  }

  // The row is already saved. A mail failure must not lose the submission.
  if (sendMail) {
    try {
      MailApp.sendEmail({
        to: NOTIFY_EMAIL,
        replyTo: d.email,
        subject: 'New idea (' + d.type + ') from ' + d.name.replace(/[\r\n]+/g, ' ').slice(0, 60),
        body: [
          'Name: ' + d.name,
          'Email: ' + d.email,
          'Phone: ' + (d.phone || '-'),
          'Type: ' + d.type,
          '',
          d.idea,
          '',
          'All ideas: ' + SpreadsheetApp.getActive().getUrl(),
        ].join('\n'),
      });
    } catch (mailErr) {
      console.error('Mail failed: ' + mailErr);
    }
  }
}

/** Fixed one-hour window counter. Must be called while holding the lock. */
function allowEmail() {
  const cache = CacheService.getScriptCache();
  const key = 'mail-' + Math.floor(Date.now() / 3600000);
  const n = Number(cache.get(key) || 0);
  if (n >= MAX_EMAILS_PER_HOUR) return false;
  cache.put(key, String(n + 1), 3600);
  return true;
}

/** Removes control characters, trims, and truncates. Keeps line breaks and tabs. */
function clean(value, max) {
  return String(value || '')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '')
    .trim()
    .slice(0, max);
}

function reply(ok, error) {
  const body = ok ? { ok: true } : { ok: false, error: error || 'unknown' };
  return ContentService.createTextOutput(JSON.stringify(body))
    .setMimeType(ContentService.MimeType.JSON);
}

/** Optional. Active only if the script property TURNSTILE_SECRET is set. */
function verifyTurnstile(token) {
  const secret = PropertiesService.getScriptProperties().getProperty('TURNSTILE_SECRET');
  if (!secret) return true;
  if (!token) return false;
  const res = UrlFetchApp.fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'post',
    payload: { secret: secret, response: token },
    muteHttpExceptions: true,
  });
  try { return JSON.parse(res.getContentText()).success === true; } catch (e) { return false; }
}

/** Run once to prepare the Sheet. */
function setupSheet() {
  const ss = SpreadsheetApp.getActive();
  const sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
  sheet.getRange(1, 1, 1, 8)
    .setValues([['Timestamp', 'Name', 'Email', 'Phone', 'Type', 'Idea', 'Status', 'Notes']])
    .setFontWeight('bold');
  sheet.setFrozenRows(1);
  sheet.getRange('B:F').setNumberFormat('@');                    // plain text: never a formula
  sheet.getRange('A:A').setNumberFormat('yyyy-mm-dd hh:mm');
  sheet.getRange('G2:G').setDataValidation(
    SpreadsheetApp.newDataValidation().requireValueInList(STATUSES, true).setAllowInvalid(false).build()
  );
}

/** Monthly trigger: removes contact details from old rows (see privacy.md). */
function anonymizeOldRows() {
  const sheet = SpreadsheetApp.getActive().getSheetByName(SHEET_NAME);
  const last = sheet.getLastRow();
  if (last < 2) return;
  const cutoff = new Date();
  cutoff.setMonth(cutoff.getMonth() - RETENTION_MONTHS);
  const rows = sheet.getRange(2, 1, last - 1, 7).getValues();
  rows.forEach(function (row, i) {
    const created = row[0], name = row[1], status = row[6];
    if (created instanceof Date && created < cutoff && status !== 'Active' && name !== '[removed]') {
      sheet.getRange(i + 2, 2, 1, 3).setValues([['[removed]', '', '']]);   // name, email, phone
    }
  });
}
```

### Deploy

1. Run `setupSheet()` once and authorize the permissions Google requests (Sheets, send email, external requests if Turnstile is used).
2. **Deploy > New deployment > Web app.** Execute as: **Me**. Who has access: **Anyone**.
3. Copy the web app URL into `.env` as `PUBLIC_IDEAS_ENDPOINT` (and into the hosting environment variables).
4. Add a trigger: **Triggers > Add trigger > `anonymizeOldRows` > Time-driven > Month timer.**
5. Open the URL in a browser. It should show `OK`.

### Updating the script later

Saving the code does not change the live site. Use **Deploy > Manage deployments > pencil icon > Version: New version > Deploy.** This keeps the same URL. "New deployment" creates a different URL and breaks the form.

## 7. Notification email

- From: the Google account that owns the script. To: `NOTIFY_EMAIL`. Reply-To: the visitor's email, so the team can answer directly.
- Subject: `New idea (<type>) from <name>`. Body: name, email, phone, type, idea text, link to the Sheet.
- Ask the receiving inbox to mark the first message as "not spam" so later ones arrive normally.
- At most `MAX_EMAILS_PER_HOUR` notifications are sent. Rows are always saved even when the email cap is reached or sending fails.

## 8. Abuse and spam controls (layered)

| Layer | Protects against |
|---|---|
| Honeypot field | Simple bots |
| Server-side validation and length limits | Malformed or oversized input |
| Plain-text columns and control-character stripping | Formula injection, odd characters |
| Script lock | Two submissions overwriting each other |
| Hourly email cap | Mail quota exhaustion during a spam wave |
| Cloudflare Turnstile (optional) | Persistent automated spam |

Apps Script cannot see the visitor's IP address, so per-IP rate limiting is not possible. Turnstile is the answer if spam becomes a problem.

## 9. Optional: Cloudflare Turnstile

1. Create a Turnstile widget in the Cloudflare dashboard. The public site key goes in the page, the secret key in the Apps Script **Script Properties** as `TURNSTILE_SECRET`.
2. Load `https://challenges.cloudflare.com/turnstile/v0/api.js` and add the widget `<div class="cf-turnstile" data-sitekey="...">` inside the form. It adds the token field automatically.
3. After each submission attempt, call `turnstile.reset()`, because tokens are single-use.
4. The script already verifies the token when `TURNSTILE_SECRET` is set. Remove the secret to turn verification off.

## 10. Acceptance criteria

- [ ] A valid submission creates exactly one new row and one notification email, and the page shows the success message.
- [ ] Each missing or invalid field produces the validation message and no row.
- [ ] A submission with the honeypot filled creates no row and no email.
- [ ] A submission without consent creates no row.
- [ ] Input starting with `=`, `+`, `-` or `@` appears as plain text in the Sheet.
- [ ] A 3000+ character idea is truncated, not rejected with a server error.
- [ ] Two submissions sent at the same moment both appear.
- [ ] If the mail send fails, the row is still saved and the visitor sees success.
- [ ] The form works with keyboard only and with a screen reader (labels announced, status read out).
- [ ] The form works on a phone and shows a clear message when offline.
- [ ] The monthly job clears name, email and phone on old rows, except rows with Status `Active`.
- [ ] Redeploying with "New version" keeps the same URL.

## 11. Known limitations

- Apps Script's first request after a quiet period can take 1-3 seconds.
- Consumer Gmail has a daily email limit (about 100 recipients per day at the time of writing, verify). Workspace accounts have a higher one.
- The script URL is public. Anyone can post to it, which is why the layered controls exist.
- The form depends on one Google account. See `accounts.md` for ownership and recovery.
- If the site later needs an admin dashboard, tagging, or heavy volume, the endpoint can be swapped for a Cloudflare Worker with D1 without changing the form markup (see `decisions.md`).
