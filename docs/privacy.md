# Privacy and GDPR Specification

**Project:** FACT website
**Status:** Draft, needs board review
**Last updated:** 2026-12-27
**Related:** `ideas-form.md`, `accounts.md`, `operations.md`, `content-model.md`

> This is a technical and organizational checklist, not legal advice. The board should have it reviewed by someone qualified (a legal advisor, or the data protection contact of a partner organization) before launch. Items marked **verify** depend on current law or on decisions the board must make.

## 1. Purpose

The organization collects personal data through the website (ideas form, later a newsletter) and publishes photos and videos of people. This file defines what is collected, why, how long it is kept, who can see it, and what the website must show visitors.

## 2. Roles

| Role | Who |
|---|---|
| Data controller | The organization (legal name TBD) |
| Contact for privacy requests | `<privacy contact email>` (TBD) |
| Person responsible for requests | TBD (named board member) |
| Supervisory authority | Hellenic Data Protection Authority (verify current contact details for the policy page) |

## 3. Data inventory

| Data | Source | Purpose | Legal basis | Stored in | Retention | Access |
|---|---|---|---|---|---|---|
| Name, email, phone (optional), idea text | Ideas form | Read and respond to ideas, consider them for projects | Consent | Google Sheet (organization's Google account) | Proposed: 12 months after submission, then contact details removed (**board decides**) | Named people only (TBD) |
| Notification emails with the same data | Apps Script | Alert the team | Consent | Organization inbox | Same as above. Delete old notification emails on the same schedule. | Inbox users |
| Newsletter email (later) | Signup form | Send newsletter | Consent, double opt-in | Newsletter provider | Until unsubscribe | TBD |
| Visit statistics | Cloudflare Web Analytics | Understand site usage | Legitimate interest (verify) | Cloudflare | Per provider settings | Admins |
| Technical logs (IP address) | Hosting provider | Delivery and security | Legitimate interest | Cloudflare, GitHub | Per provider | Providers (processors) |
| Photos and videos of people | Events and workshops | Promote activities | Consent (see section 9) | Repository, YouTube | Until consent withdrawn | Public |

## 4. Principles for the website

1. **Collect the minimum.** Name and email are required. Phone is optional. No ID numbers, health data, or other sensitive categories, ever.
2. **No pre-ticked boxes.** Consent is an unchecked checkbox with a link to the privacy policy.
3. **No tracking cookies.** No advertising pixels, no embedded social widgets, no third-party chat.
4. **Self-host fonts.** Do not load fonts from Google Fonts at runtime.
5. **The Google Maps embed loads only on click.** Before the visitor presses "Show the map", nothing is requested from Google. The page says so next to the button, and the policy says so too. A normal link to Google Maps is always there as well.
6. **YouTube embeds load only on click**, using the `youtube-nocookie.com` domain, and the policy says so.
7. Personal data is never stored in the Git repository.

## 5. Ideas form requirements

- Consent checkbox text (translate to Greek):
  > I agree that [Organization] stores my name, email address and phone number (if provided) in order to read and reply to my idea. I can withdraw my consent at any time by writing to [email]. See the [Privacy Policy].
- The form shows, near the button, who receives the data and for how long (short version of section 3).
- **Minimum age (decision needed):** Greece sets the age of digital consent at 15 (verify). Options: state "you must be 15 or older, or have a parent or guardian's permission", or ask for a parent's contact for under-15s. The board chooses and the form text follows.
- The Sheet is shared only with the named people. No "anyone with the link" access.

## 6. Retention and deletion

- The Apps Script includes a monthly job that removes name, email and phone from rows older than the retention period, unless the row's Status is `Active` (an ongoing conversation or collaboration). See `ideas-form.md`.
- The idea text may be kept without contact details, because it is the organization's working material. Free text can contain personal data, so review it occasionally.
- Notification emails are deleted manually on the same schedule (a reminder is in `operations.md`).
- Backups containing personal data are not kept beyond the retention period.

## 7. Requests from individuals

People can ask to see, correct, or delete their data, or withdraw consent.

1. Requests arrive at `<privacy contact email>`.
2. Confirm the person's identity by replying to the email address they used.
3. Find their rows in the Sheet and matching emails in the inbox (search by email address).
4. Provide a copy or delete/correct as requested.
5. Reply within **one month** (the GDPR deadline, verify) and note the request in a simple log (date, type, done by). The log contains no personal data beyond a reference.

## 8. Processors and international transfers

| Provider | Role | Notes |
|---|---|---|
| Google (Sheets, Apps Script, Gmail) | Processor | Stores submissions and sends notifications |
| Cloudflare | Processor | Hosting, DNS, analytics |
| GitHub | Processor for editors' account data | No visitor data |
| Newsletter provider (later) | Processor | Choose one with EU-compliant terms |
| YouTube | Third-party content | Only after a click |

These providers may process data outside the EU. The board should check each provider's current data processing terms and transfer safeguards (verify) and list them in the policy.

## 9. Photos and videos of people

This matters especially for a youth organization.

- Get **written consent** from every identifiable person before publishing a photo or video. For participants under 18, get consent from a parent or guardian (verify the age rules that apply).
- Keep a simple consent record (who, event, date, scope, how to withdraw), stored outside the repository.
- If someone withdraws consent, remove the image from the site and repository, and note that old copies in Git history may remain. For serious cases, ask the developer to purge history.
- Prefer group and activity shots over close portraits. Never publish names of minors next to their photos.
- Erasmus+ projects may have their own consent forms and rules. Follow them.
- Add a "photo consent" reminder to the handover guide (`handover.md`).

## 10. Security measures (summary)

- 2FA on all accounts, role-based access, offboarding checklist (`accounts.md`).
- The Sheet is not public. The Apps Script URL only accepts submissions and cannot read data.
- Input validation, honeypot, optional Turnstile (`ideas-form.md`).
- HTTPS everywhere (provided by Cloudflare).

## 11. Data breach procedure

If personal data may have been exposed (for example, the Sheet shared too widely or an account taken over):

1. Contain it: remove access, change passwords, revoke sharing.
2. Tell the board immediately and record what happened, when, and what data.
3. Decide with the board whether the supervisory authority must be notified. The GDPR deadline is generally **72 hours** from becoming aware, unless the breach is unlikely to risk people's rights (verify).
4. Notify affected people if the risk to them is high.

## 12. Privacy policy page outline

Page `/privacy` (Greek and English if the site is bilingual). It should contain:

1. Who we are and how to contact us.
2. What data we collect (form, newsletter, analytics, logs) and why.
3. Legal basis for each.
4. How long we keep it.
5. Who receives it (processors) and transfers outside the EU.
6. People's rights and how to use them.
7. How to complain to the supervisory authority.
8. Cookies and third-party content (analytics without cookies, Google Maps and YouTube on click). The chosen theme and the animations setting are kept in the browser (`localStorage`) and are not sent anywhere.
9. Children and the minimum age for the form.
10. Date of the last update.

## 13. Pre-launch privacy checklist

- [ ] Board reviewed this file and answered the open decisions (`open-questions.md`).
- [ ] Privacy policy published and linked from the form and the footer.
- [ ] Consent text and minimum age implemented on the form.
- [ ] Sheet shared only with named people.
- [ ] Retention trigger installed and tested.
- [ ] Photo consent records exist for every published person.
- [ ] No fonts, maps, or widgets loaded from third parties at page load.
