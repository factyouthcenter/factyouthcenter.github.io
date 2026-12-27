# Roadmap

**Project:** FACT website
**Status:** Draft
**Last updated:** 2026-12-27
**Related:** all other spec files

## 1. Purpose

Define the build order, what "done" means for each phase, and what is deliberately left for later. Effort is given as S (a few hours), M (a few days of volunteer time), L (a week or more). Owners and dates are filled in by the group.

## 2. Phases

### Phase 0: Decisions and accounts (S-M)

Nothing is built before the accounts exist and the main questions have answers.

- [ ] Answer the blocking questions in `open-questions.md` (languages, domain, legal name, retention period, minimum age).
- [ ] Create the dedicated email, GitHub Organization, Cloudflare account and shared password manager (`accounts.md`).
- [ ] Name the backup maintainer.
- [ ] Collect brand assets (logo, colors, first photos).

**Done when:** every service in the inventory has two people with access and 2FA on.

### Phase 1: Skeleton and first deploy (M)

- [ ] Create the Astro project (`npm create cloudflare@latest -- <name> --framework=astro`) and the repository in the GitHub organization.
- [ ] Add `wrangler.jsonc`, connect the repository to Cloudflare, set build and deploy commands (`stack.md`).
- [ ] Empty pages for the whole sitemap, header, footer, 404.
- [ ] Self-hosted fonts, CSS variables, base layout.
- [ ] Confirm that pushing to `main` deploys, and check whether other branches get preview URLs.

**Done when:** the empty site is live on the Cloudflare address and deploys on every push.

### Phase 2: Content model and CMS spike (M)

This phase proves the riskiest integration before anything else depends on it.

- [ ] Add the content collections and schemas (`content-model.md`).
- [ ] Configure the CMS and create **one real entry end to end**: editor logs in, uploads a photo, saves, the site rebuilds, the photo appears optimized.
- [ ] Check the five risks in `content-model.md` section 9 (image paths, Greek slugs, schema errors, HEIC, repo growth).
- [ ] Decide branch handling so editors' commits work with the developer's workflow (`accounts.md`).

**Done when:** a non-developer can publish a post with a photo and see it live. If the CMS cannot meet this, switch to the alternative CMS before continuing.

### Phase 3: Pages and components (L)

- [ ] Home, About, Projects (list and detail), Workshops (list and detail), Youth Center, News (list and detail), Contact.
- [ ] Reusable components: cards, hero, gallery (React island if needed), YouTube click-to-load embed, funding acknowledgment block.
- [ ] Real content for About and Youth Center, and 3-5 sample projects, workshops and posts.
- [ ] Filtering by type and status on Projects.
- [ ] Add the location of the youth center to `site/src/data/site.json` (`address`, `metro`, `mapQuery`).

**Done when:** every page in the sitemap renders real content on mobile and desktop.

### Phase 4: Ideas form and privacy (M)

- [ ] Create the Sheet, Apps Script and deployment (`ideas-form.md`).
- [ ] Build the form component and the `/ideas` page.
- [ ] Write and publish the privacy policy, consent text and minimum-age wording (`privacy.md`).
- [ ] Install the retention trigger.
- [ ] Run the acceptance tests in `ideas-form.md` section 10.

**Done when:** every acceptance criterion passes and the board approved the privacy texts.

### Phase 5: Design, animation, quality (M-L)

- [ ] Apply the visual design (`sitemap-and-design.md`).
- [ ] Add scroll reveals, hover effects and page transitions, with reduced-motion support.
- [ ] Accessibility pass (keyboard, screen reader, contrast).
- [ ] Performance pass against the budget.
- [ ] SEO: titles, descriptions, Open Graph images, sitemap, robots.
- [ ] Test on at least two real phones and two browsers.

**Done when:** Lighthouse targets are met and the checklist in section 3 is complete.

### Phase 6: Domain and launch (S)

- [ ] Register the domain in the organization's name and attach it (`accounts.md`).
- [ ] Set up the email alias and, if desired, Cloudflare Web Analytics.
- [ ] Update the form's allowed origin or any hard-coded URLs, then retest the form on the live domain.
- [ ] Announce.

**Done when:** the site is live on the organization's domain with HTTPS.

### Phase 7: Handover (M)

- [ ] Produce the guide, recordings and cards (`handover.md`).
- [ ] Run session 1, session 2 and schedule the follow-up.
- [ ] Set up the operations calendar reminders (`operations.md`).

**Done when:** the handover acceptance checklist is complete.

### Phase 8: Later (not for launch)

| Item | Trigger to do it |
|---|---|
| Newsletter (MailerLite or Brevo embed, double opt-in) | The group wants to send regular updates |
| Cloudflare Turnstile on the form | Spam gets through the honeypot |
| Event calendar | More than a handful of recurring events |
| Greek/English versions | If not done at launch (`content-model.md` option B) |
| Move media to R2 or Cloudinary | Repository nearing 700 MB (`operations.md`) |
| Admin page or database for ideas (Worker + D1) | The Sheet no longer suffices |
| Structured data for events | Search visibility becomes important |

## 3. Launch checklist

- [ ] All pages reviewed on a phone.
- [ ] Privacy policy live and linked from the form and footer.
- [ ] Form tested on the live domain, notification email received and not in spam.
- [ ] No third-party fonts, maps or trackers loaded at page load.
- [ ] 404 page and `robots.txt` and sitemap in place.
- [ ] Social link previews checked (Facebook, WhatsApp, Instagram).
- [ ] Erasmus+ funding acknowledgment present on funded projects.
- [ ] Two people can log in to every service.
- [ ] Rollback tested once (`operations.md`).
- [ ] Handover session 2 completed.

## 4. Risks

| Risk | Mitigation |
|---|---|
| CMS image flow does not work with Astro | Spike in phase 2, alternative CMS ready |
| Volunteers' availability | Small phases, named backup maintainer |
| Content delays (texts, photos, consent) | Collect assets in phase 0 and 1 |
| Scope creep | Anything not listed above goes to phase 8 |
| Single person holds knowledge | Docs in this repository, `decisions.md`, handover |
