# Operations Runbook

**Project:** FACT website
**Status:** Draft
**Last updated:** 2026-10-10
**Related:** `accounts.md`, `ideas-form.md`, `handover.md`, `privacy.md`, `stack.md`

## 1. Purpose

Day-to-day maintenance for whoever runs the site: routine checks, how to fix common problems, and the limits to watch. Written for the technical maintainer and the backup maintainer.

## 2. Routine schedule

Put these in a shared calendar owned by two people.

| Frequency | Task | Who |
|---|---|---|
| Weekly | Check the ideas Sheet for new submissions and update Status (`handover.md`) | Triage owner |
| Monthly | Confirm the latest deployment succeeded and the site loads. Check the form with a test submission. | Maintainer |
| Monthly | Confirm the retention job ran (rows older than the retention period have contact details removed) | Maintainer |
| Monthly | Delete old notification emails in the organization inbox according to the retention period (`privacy.md`) | Inbox owner |
| Quarterly | Update dependencies (section 6), re-run Lighthouse on the home page | Maintainer |
| Quarterly | Sign in to the dedicated Google account to keep it active (`accounts.md`) | Maintainer |
| Every 6 months | Review the account inventory, test one account recovery, check the emergency access record | Both maintainers |
| Every 6 months | Re-check free-tier limits (section 8) | Maintainer |
| Yearly | Domain renewal. Reminders at 60 and 30 days. | President + maintainer |

## 3. Common tasks

### Where to see things

| What | Where |
|---|---|
| Live site and deployments | Cloudflare dashboard, Workers & Pages |
| Code and edit history | GitHub repository |
| Submitted ideas | Google Sheet (dedicated account) |
| Script errors and runs | Apps Script editor, **Executions** |
| Content editing | CMS (login with GitHub) |

### Republish the Apps Script after a change

**Deploy > Manage deployments > pencil icon > Version: New version > Deploy.** This keeps the same URL. Never use "New deployment" for an update: it creates a new URL and the form stops working.

### Roll back a bad deployment

1. **Fast:** in the Cloudflare dashboard, open the project's deployments and roll back to the previous version (verify the exact option for the current dashboard).
2. **Permanent:** in GitHub, revert the commit that caused the problem (`git revert <commit>` or the Revert button on the commit's pull request). The site rebuilds from the reverted code.
3. Test a rollback once before launch (`roadmap.md`).

### Restore an editor's mistaken change

Every CMS save is a Git commit. Open the file's history on GitHub, find the previous version, and either revert the commit or copy the old text back.

### Add or remove an editor

Follow the onboarding and offboarding checklists in `accounts.md`.

## 4. Troubleshooting

### The ideas form does not work

1. Open the Apps Script URL in a browser. It should show `OK`. If not, the deployment is broken or its access is not "Anyone".
2. Open Apps Script **Executions** and look for errors from the last submissions.
3. Check that the `PUBLIC_IDEAS_ENDPOINT` value in the site matches the current deployment URL.
4. Common causes: the script was edited but not redeployed as a new version, Google permissions expired (re-run a function in the editor and authorize again), or the owner account changed.
5. If the row is saved but no email arrives: check the daily email quota, the hourly cap (`MAX_EMAILS_PER_HOUR`), and the spam folder.
6. If the browser console shows a CORS error, switch to the `no-cors` fallback described in `ideas-form.md`.

### Spam submissions

1. Check whether they fill the honeypot (they should be rejected silently). If not, the bot ignores it.
2. Enable Turnstile (`ideas-form.md` section 9).
3. Lower `MAX_EMAILS_PER_HOUR` temporarily and filter the Sheet by Status.

### A change made in the CMS is not live

1. Check GitHub: did the commit appear on `main`?
2. Check Cloudflare: did a build start, and did it fail? Open the build log.
3. A schema error (missing required field, bad date) fails the build with a message naming the file and field. Fix the entry or revert the commit.

### Photos do not appear or look wrong

1. Is the file JPG or PNG? HEIC is not reliably supported.
2. Is the image inside `src/assets/`, not `public/`? Only `src/assets/` is optimized.
3. Does the entry have alt text?
4. Is the path in the front matter correct and relative?

### Cannot log in to the CMS

Check the editor's GitHub account has Write access to the repository, their 2FA works, and the CMS is configured for the correct repository and branch.

### Domain or HTTPS problem

1. Check the Cloudflare dashboard for the domain's status and certificate.
2. Check that DNS records were not changed at the registrar.
3. Check the domain's expiry date.

### The Google account is locked or lost

Use the recovery options and the emergency access record (`accounts.md`). If the account cannot be recovered, create a new one, recreate the Sheet from the last export, redeploy the script, and update `PUBLIC_IDEAS_ENDPOINT`. Do not keep full backups of old personal data beyond the retention period (`privacy.md`).

## 5. Repository size budget

Photos are stored in the repository, which works best under about 1 GB.

| Level | Action |
|---|---|
| Under 500 MB | Normal |
| 500-700 MB | Remind editors to shrink photos before uploading (`handover.md`). Check for oversized files. |
| Over 700 MB | Start moving media to Cloudflare R2 or Cloudinary (`decisions.md`, ADR-005) |

Check the size quarterly (GitHub repository settings, or `git count-objects -vH` locally). Also watch build time: it grows with the number of images.

## 6. Dependency updates

- Enable GitHub Dependabot (or review manually every quarter).
- Before merging a major Astro upgrade, test it on a branch and check the preview URL if available.
- Run `npm audit` and fix serious issues.
- After any CMS or Astro update, check the editor flow once (publish a test post as draft) and update the handover guide if screenshots changed.

## 7. Monitoring

- Optional free uptime monitor (for example UptimeRobot) pointed at the home page and at the Apps Script URL (`doGet` returns `OK`), alerting the dedicated email and the maintainer.
- Cloudflare Web Analytics for traffic. It does not require a cookie banner (verify against Cloudflare's current description and `privacy.md`).

## 8. Limits to re-check (free tiers change)

| Service | What to check |
|---|---|
| Cloudflare Workers / static assets | Free-tier limits for requests and build minutes per month |
| Cloudflare custom domain | Requirements if DNS stays at another registrar |
| Gmail / Apps Script | Daily email recipient quota, script runtime limits |
| MailerLite / Brevo (later) | Free subscriber and sending limits |
| GitHub | Repository size recommendations, organization free-plan features |
| Bitwarden or chosen password manager | Free-plan limits for shared collections |

## 9. Incident log

Keep a short log in the shared drive (not the repository if it contains personal data): date, what happened, how it was fixed, and what to change so it does not repeat.

## 10. Security incidents

If an account may be compromised or personal data exposed: contain it first (change passwords, remove access), then follow the breach procedure in `privacy.md` section 11.
