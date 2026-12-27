# Decision Log

**Project:** FACT website
**Status:** Draft
**Last updated:** 2026-10-10
**Related:** `stack.md`, `accounts.md`, `ideas-form.md`

## 1. Purpose

Record why each major choice was made, what else was considered, and what would make us revisit it. This keeps settled questions settled and lets future volunteers understand the reasoning. Add a new entry (never rewrite an old one) when a decision changes, and mark the old one as superseded.

Entry format: **Context, Decision, Alternatives considered, Consequences, Revisit when.**

---

## ADR-001: Astro as the framework

**Status:** Accepted

**Context:** The site is mostly pages, posts and photos, edited by non-developers, with one form. Photos must load fast. The developer already knows React and Vite.

**Decision:** Astro with static output. React is used only for interactive islands (gallery, filter).

**Alternatives considered:**
- React + Vite (single-page app): ships a larger JavaScript bundle, weaker SEO and link previews by default, and routing, content loading and image optimization would have to be built by hand.
- Plain HTML/CSS/JS: simplest, but no content collections or image optimization, and repetitive to maintain.
- Other static generators (Eleventy): fine, but less support for the React experience the developer already has.

**Consequences:**
- Fast pages, built-in image optimization, content collections that fit a Git-based CMS.
- A new `.astro` syntax to learn and a smaller ecosystem than React.
- Every content change triggers a rebuild (about a minute).
- Major Astro upgrades may need small migrations.

**Revisit when:** the site needs logged-in areas or app-like features.

---

## ADR-002: Cloudflare Workers with static assets for hosting (GitHub Pages as fallback)

**Status:** Accepted

**Context:** Free hosting with a Git workflow, a custom domain, fast delivery, and room to grow. Cloudflare's current guidance for new projects is Workers with static assets, while Pages remains supported but receives fewer new features.

**Decision:** Host on Cloudflare Workers with static assets, connected to the GitHub repository. Keep GitHub Pages as a documented fallback.

**Alternatives considered:**
- GitHub Pages: simplest, same place as the code, but no per-branch preview URLs, no control over headers and redirects, soft bandwidth and size limits, and nothing to build on if backend features are needed.
- Cloudflare Pages: works, but new investment goes to Workers.
- Netlify, Vercel: capable, but free-tier terms and limits are less favorable for an organization site.

**Consequences:**
- Free static delivery, preview deployments, one dashboard for hosting, DNS, analytics and later features.
- A small `wrangler.jsonc` to maintain and slightly more setup than Pages.
- Because the output is plain static files, switching to GitHub Pages only changes the publishing step.

**Revisit when:** Cloudflare changes its free tier or product direction, or the volunteers find the dashboard too complex.

---

## ADR-003: Git-based CMS (Pages CMS) for content

**Status:** Accepted, pending the phase 2 spike

**Context:** The president must publish posts and photos without code or Git.

**Decision:** Use Pages CMS, which edits the GitHub repository through a browser form. Sveltia CMS is the alternative.

**Alternatives considered:**
- Sveltia/Decap CMS: capable and lives at `/admin`, but needs an OAuth proxy on Cloudflare for GitHub login.
- TinaCMS: visual editing, but heavier to set up.
- Editing Markdown files directly: too technical for the president.
- A database-backed CMS (Strapi, Sanity, WordPress): needs hosting or a paid plan, and adds maintenance.

**Consequences:**
- Free, no extra server, full history in Git, and mistakes are reversible.
- Every editor needs a GitHub account.
- The CMS has no live preview of the final design.

**Revisit when:** the spike shows the image or Greek-slug flow cannot work, or editors struggle in session 2.

---

## ADR-004: Google Apps Script + Google Sheet for the ideas form

**Status:** Accepted

**Context:** The form must store submissions and notify the team, for free. Submissions will be read by non-technical volunteers. The people running the site will change over time.

**Decision:** The form posts to an Apps Script web app that writes to a Google Sheet and sends a notification email.

**Alternatives considered:**
- Cloudflare Worker + D1 + Resend/Brevo: clean `/api` endpoint and proper bot protection, but no spreadsheet view (an admin page would have to be built), email needs a verified domain, and it needs someone comfortable with the terminal.
- Supabase: good dashboard, but the free project can pause after inactivity and the extra service is not needed at this volume.
- Form-to-email services (Formspree, Web3Forms): easiest, but limited free tiers and less control over the data.

**Consequences:**
- Free, no domain needed for email, and the whole team can work in a spreadsheet.
- Depends on one Google account (`accounts.md`), Apps Script quirks (CORS, 1-3 second cold starts), and consumer email quotas.
- No per-IP rate limiting, so abuse control relies on the honeypot, limits, and optional Turnstile.

**Revisit when:** spam or volume outgrows the Sheet, the team wants tagging or an admin panel, or Google changes the terms. The endpoint can be swapped without changing the form.

---

## ADR-005: YouTube for video, build-time optimization for photos

**Status:** Accepted

**Context:** Photos and videos must load quickly, and the free budget rules out a paid media platform.

**Decision:** Videos live on the organization's YouTube channel and are embedded with a click-to-load player. Photos are stored in the repository (`src/assets/`) and optimized by Astro at build time. Cloudflare R2 or Cloudinary is the later option for large media.

**Alternatives considered:**
- Supabase Storage: small free storage and not built as a media CDN.
- Self-hosting video on R2 or in the repository: costs bandwidth and effort, and the repository has a practical size limit of about 1 GB.
- Cloudflare Stream / Images: good, but paid.

**Consequences:**
- Fast pages with no media infrastructure to run.
- Photos add to repository size. A size budget and a migration trigger are in `operations.md`.
- YouTube is a third party. Embeds load only on click and use the no-cookie domain (`privacy.md`).

**Revisit when:** the repository nears 700 MB, or the organization produces a lot of video.

---

## ADR-006: Static site with no database

**Status:** Accepted

**Context:** Content changes through the CMS and Git. The only dynamic need is the form, which Apps Script covers.

**Decision:** No database and no custom server. All content is files in the repository.

**Consequences:** Minimal cost, security surface and maintenance. Features that need server state (accounts, registrations, comments) are out of scope for version 1.

**Revisit when:** such features are needed (Cloudflare Workers with D1 is the natural next step).

---

## ADR-007: Organization-owned accounts and roles

**Status:** Accepted

**Context:** The organization's main email is controlled by the president, and the website depends on volunteers who may leave.

**Decision:** Use a dedicated technical email held by at least two people, a GitHub Organization with two or more owners (individual accounts), Cloudflare members invited individually, the domain registered in the organization's name, and a shared password manager. Details in `accounts.md`.

**Consequences:** Slightly more setup, and no single point of failure. Access changes are tracked through the inventory and checklists.

**Revisit when:** the organization qualifies for and adopts Google Workspace for Nonprofits or a domain mailbox, which would replace the Gmail account.

---

## ADR-008: Privacy by design on the website

**Status:** Accepted, needs board approval of the open parameters

**Context:** The site collects personal data from young people in the EU and publishes photos of participants.

**Decision:** Collect the minimum, use explicit consent, avoid tracking cookies, self-host fonts, no embedded maps or social widgets, load YouTube on click, and anonymize old submissions automatically. Details in `privacy.md`.

**Consequences:** Some convenience is given up (embedded maps, easy social feeds) in exchange for lower legal risk and faster pages.

**Revisit when:** the law or a provider's terms change, or the board decides on different retention and age rules.
