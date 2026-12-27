# Handover and Training Specification

**Project:** FACT website
**Status:** Draft
**Last updated:** 2026-10-10
**Related:** `accounts.md`, `content-model.md`, `operations.md`, `privacy.md`

## 1. Purpose

Make sure the president and other editors can run the website without the developer. The test of the whole project is simple: an editor publishes a real post, with photos, on their own.

## 2. Success criteria

An editor can, without help:

1. Log in to the CMS and publish a news post with a photo in 15 minutes or less.
2. Edit an existing project or workshop page.
3. Hide a page (draft) and bring it back.
4. Open the ideas Sheet, find new submissions, and update their Status.
5. Undo a mistake.
6. Say who to contact when something is not working.

## 3. Roles

| Role | Who | Responsibility |
|---|---|---|
| Content editors | President + 1-2 others (TBD) | Publish posts, photos, workshops |
| Technical maintainer | Developer (TBD) | Fix problems, updates, questions |
| **Backup maintainer** | **TBD, must be named before launch** | Covers when the maintainer is unavailable |
| Ideas triage owner | TBD | Reads submissions weekly, replies, updates Status |

## 4. Prerequisites (before the first session)

- [ ] Each editor has their own GitHub account with 2FA, invited to the GitHub organization with Write access (`accounts.md`).
- [ ] Each editor can log in to the CMS.
- [ ] Triage owner has access to the ideas Sheet.
- [ ] Test content exists (a sample post and a sample project) so editors can practice without touching real pages.
- [ ] Shared password manager set up for people who need it.

## 5. Training plan

| Session | Length | Content |
|---|---|---|
| 1. Walkthrough | About 90 min | Tour of the site, CMS and Sheet. Demo of adding a post and photos. Guided practice on a test post. |
| 2. Hands-off practice | About 60 min, within a week of session 1 | The editor publishes a **real** post. The maintainer only watches and notes every point where they hesitate. |
| 3. Follow-up | 30 min, 2-4 weeks later | Review what went wrong, answer questions, update the guide. |

Fix anything session 2 reveals (unclear labels, too many fields, missing steps) before launch.

## 6. Materials to produce

1. **One-page quick guide** (PDF and printed copy), with screenshots:
   - How to log in
   - Add a news post
   - Add or change photos
   - Edit a project or workshop
   - Hide / show a page (draft)
   - Undo a mistake
   - Where to see submitted ideas
   - Who to contact
2. **Three short screen recordings** (about 2-5 minutes each): publish a post, add photos, use the ideas Sheet. Stored where editors can find them.
3. **Photo preparation card** (section 7).
4. **"If something goes wrong" card** (section 9).
5. **Example posts** filled in, to copy from.

Screenshots go stale when the CMS interface changes. Re-check the guide after any CMS update (`operations.md`).

## 7. Content and photo guidelines for editors

**Photos**
- Use **JPG**. iPhone HEIC photos may not work: set the phone camera format to "Most Compatible" or export as JPG before uploading.
- Resize large originals before uploading (for example about 2400 px on the long side, ideally under 2 MB). Every upload stays in the repository forever, and the site optimizes the display copy automatically.
- Every photo needs a short **description** (alt text): one plain sentence saying what is in the photo, for example "Young people rehearsing a theater scene in the youth center". Do not start with "Image of".
- **Photo consent:** do not upload a photo of an identifiable person without the consent record described in `privacy.md`. For anyone under 18, a parent or guardian must consent. Never put a minor's name next to their photo.

**Videos**
- Upload to the organization's YouTube channel, then paste the link into the video field. Do not upload video files to the website.

**Writing**
- Title up to 80 characters, summary one or two sentences (up to 200 characters).
- Short paragraphs, plain language. Say who it is for, when and where, and how to join.

## 8. Publishing workflow for editors

1. Open the CMS and log in with GitHub.
2. Create or edit the item. For something new, **keep "Hide from website" on** until it is ready.
3. Save.
4. Turn "Hide from website" off and save again to publish.
5. Wait one to two minutes, then check the live page on a phone.
6. If it is not visible after 10 minutes, use the "If something goes wrong" card.

## 9. If something goes wrong (card)

| Problem | What to do |
|---|---|
| I made a mistake in a post | Open it, fix it, save. Or ask the maintainer to restore the previous version (everything is saved in history, nothing is lost). |
| My change is not on the site | Wait 10 minutes. Then message the maintainer with the page name and the time you saved. |
| A photo does not show | Check it is a JPG and not huge. Message the maintainer if it still fails. |
| The CMS shows an error when saving | Take a screenshot and send it to the maintainer. Do not retry many times. |
| The whole site is down | Message the maintainer and the backup maintainer. |
| Someone says their personal data should be removed | Forward to `<privacy contact>` the same day (`privacy.md`). |

Contact channel: `<WhatsApp group or email, TBD>`. Expected response: best effort within `<3 days>`; urgent site-down issues the same day (agree this with the volunteers).

## 10. Ideas triage routine

- Check the Sheet at least **weekly** (more often during campaigns).
- Set Status to **New**, **In review**, **Active** (in contact or being developed) or **Archived**.
- Reply from the organization's mailbox. The notification email's Reply-To goes straight to the person.
- Aim to answer within `<14 days>` (the group decides, `open-questions.md`).
- Do not copy people's contact details into chats or other documents.

## 11. Acceptance checklist

- [ ] Session 2 completed with the editor working alone.
- [ ] The editor published a real post and a photo within the time target.
- [ ] Guide, recordings and cards delivered in a shared place.
- [ ] Backup maintainer named and has all access (`accounts.md`).
- [ ] Triage owner knows the weekly routine.
- [ ] Follow-up session scheduled.
