# Stack Specification

**Project:** Website for the youth organization (Erasmus+ projects, local mobilities, youth center workshops) 
**Status:** Draft 
**Last updated:** 2026-10-10

## 1. Scope

This file lists the technologies chosen for the website and the rules for using them. It does not cover design, content structure, legal compliance, account ownership, or handover. See "Related specs" at the end.

## 2. Constraints driving the choices

- Free tier wherever possible. Budget is minimal.
- Mostly static site, no database to maintain.
- Non-technical editor (the president) must publish posts and photos without Git or code.
- Photos and videos must load fast.
- Volunteer-run, so the stack must be simple to hand over and must not depend on one person.

## 3. Stack summary

| Layer                       | Choice                                                               |
| --------------------------- | -------------------------------------------------------------------- |
| Framework                   | Astro (static output)                                                |
| Interactive components      | React islands, only where needed                                     |
| Styling / animation         | CSS, `IntersectionObserver`, Astro View Transitions                  |
| Hosting                     | Cloudflare Workers with static assets                                |
| Fallback hosting            | GitHub Pages                                                         |
| Source control              | GitHub Organization                                                  |
| Content editing             | Pages CMS (alternative: Sveltia CMS)                                 |
| Images                      | Astro `<Image>` from `src/assets/`                                   |
| Videos                      | YouTube embeds (lite embed)                                          |
| Large media (later)         | Cloudflare R2 or Cloudinary                                          |
| "Bring your own ideas" form | HTML form + JS `fetch` -> Google Apps Script -> Google Sheet + email |
| Spam protection             | Honeypot field; Cloudflare Turnstile if spam appears                 |
| Newsletter (later)          | MailerLite or Brevo embedded signup, double opt-in                   |
| Analytics (optional)        | Cloudflare Web Analytics                                             |
| DNS                         | Cloudflare DNS                                                       |
| Domain email alias          | Cloudflare Email Routing                                             |

## 4. Requirements per layer

### 4.1 Framework: Astro

- Output mode is **static**. No SSR adapter.
- Content is stored in **content collections** (Markdown/JSON) with a validated schema.
- React is added through the official integration and used only for interactive pieces (gallery, event filter), hydrated with `client:visible`.
- Animations use CSS and small scripts. In general, go light on the animation unless specified otherwise.

### 4.2 Hosting: Cloudflare Workers (static assets)

- Use Workers with static assets, not Pages, for this new project.
- Connected to the GitHub repo. A push to `main` deploys to production. Other branches should get preview URLs (verify when configuring).
- Build command: `npx astro build`
- Deploy command: `npx wrangler deploy`
- Minimal `wrangler.jsonc`:

```jsonc
{
  "name": "fact-website",
  "compatibility_date": "YYYY-MM-DD", // set to the deploy date
  "assets": { "directory": "./dist" }
}
```

- No Worker script is needed while the site stays static.
- **Fallback:** GitHub Pages using Astro's official GitHub Action. Switching only changes where the `dist` output is published.

### 4.3 Source control: GitHub

- Repository lives in a GitHub Organization, not a personal account.
- Standard branch-per-feature workflow. `main` is production.

### 4.4 Content editing: Pages CMS

- The CMS edits the GitHub repo directly. Each save is a commit that triggers a rebuild.
- Define only a few content types (Project, Workshop, News post) with a handful of fields each.
- The CMS media folder must point to `src/assets/`, not `public/`.
- If Sveltia/Decap is used instead, it needs a small OAuth proxy for GitHub login on Cloudflare.

### 4.5 Media

- **Images:** placed in `src/assets/` and rendered with `astro:assets` `<Image>` (resized, converted to WebP/AVIF, `srcset`, lazy loading). Images in `public/` are **not** optimized.
- **Images alternative**: use `Cloudflare R2` bucket system if there are a lot of photos on the website.
- **Videos:** hosted on YouTube and embedded with a lite embed so the player loads on click. No self-hosted long videos.
- **Short clips** (hero loops): compressed H.264 MP4 with fast start, hosted on R2 if needed.
- Move large media to R2 or Cloudinary if the repo approaches about 1 GB.

### 4.6 "Bring your own ideas" form

- Plain HTML form, enhanced with a small JS `fetch` for a "Sending..." state and inline success/error messages.
- Sent as `application/x-www-form-urlencoded` (`URLSearchParams`) to a Google Apps Script **Web App** to avoid CORS preflight issues. Fall back to `mode: 'no-cors'` if the response cannot be read.
- The script appends a row to a Google Sheet and sends a notification with `MailApp.sendEmail`.
- Fields: name, email, phone, type, idea, consent checkbox, hidden honeypot field.
- Script must: validate email and length limits, truncate inputs, neutralize formula injection (leading `=`, `+`, `-`, `@`), and use `LockService` for concurrent writes.
- Deploy settings: Execute as _Me_, access _Anyone_. Updates are published with **Manage deployments -> Edit -> New version** so the URL does not change.
- The Sheet and script are owned by an organization-controlled Google account, shared with team members individually.
- Add Cloudflare Turnstile (token verified in the script via `UrlFetchApp`) only if spam appears.

### 4.7 Newsletter (later)

- Embedded signup form from MailerLite or Brevo with double opt-in. Nothing custom to build.

### 4.8 Domain and DNS

- Domain DNS managed on Cloudflare. HTTPS is provided automatically.
- Optional alias such as `web@yourdomain.org` forwarded with Cloudflare Email Routing.
- Check if we can add a custom domain.

## 5. Data flow

1. Editor saves a post or photo in the CMS.
2. CMS commits the change to the GitHub repo.
3. Cloudflare detects the commit, runs the Astro build, and publishes the result (about one minute).
4. Visitors receive static HTML with optimized images.
5. A visitor submits an idea. The browser posts to the Apps Script URL, the row is written to the Sheet, and a notification email is sent to the organization inbox.

## 6. Non-goals

- No database, no custom backend server, no SSR.
- No self-hosted long-form video.
- No user accounts or logged-in areas.
- No Supabase or Cloudflare D1 for now. Revisit only if submissions need an admin dashboard or the site becomes app-like.

## 7. Items to verify before implementation

- Current free-tier limits (Cloudflare, Apps Script email quota, MailerLite/Brevo).
- Workers custom-domain behavior if DNS stays outside Cloudflare.
- Preview deployments for non-production branches on Workers builds.

## 8. Related specs (not covered here)

See the separate spec files proposed for accounts and ownership, handover, privacy and GDPR, the ideas form feature, the content model, and the roadmap.