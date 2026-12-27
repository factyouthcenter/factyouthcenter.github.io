# Open Questions and Decisions Needed

**Project:** FACT website
**Status:** Living document
**Last updated:** 2026-12-27
**Related:** all other spec files

## 1. Purpose

One place for everything that is undecided, who decides it, and by when. When a question is answered, move it to the "Decided" table with the date and, if it is a major technical choice, add an entry in `decisions.md`.

**Blocking** means it must be answered before the phase shown. Phase numbers refer to `roadmap.md`.

## 2. Open

| # | Question | Options / notes | Decides | Needed by | Affects |
|---|---|---|---|---|---|
| 1 | Which language(s) will the site have? | Greek only, or Greek and English (folder per language recommended) | Group | Phase 0, **blocking** | `content-model.md`, `sitemap-and-design.md`, all pages |
| 2 | Domain name and registrar | Check availability. Does the organization want a `.gr` domain? Who pays and in whose name? | President | Phase 0 for registration, Phase 6 for launch | `accounts.md`, `stack.md` |
| 3 | Legal name of the organization (data controller) | Needed in the privacy policy and domain registration | President | Phase 0, **blocking** | `privacy.md`, `accounts.md` |
| 4 | How comfortable is the president with a browser-based editor and a GitHub account? | Decides between Pages CMS and a more guided option | Developer with president | Phase 2 | `handover.md`, ADR-003 |
| 5 | Who is the backup technical maintainer? | A board member or second volunteer | Group | Phase 0, **blocking** | `accounts.md`, `handover.md` |
| 6 | Who triages submitted ideas, and what reply time is promised? | For example weekly check, reply within 14 days | Group | Phase 4 | `ideas-form.md`, `handover.md`, `sitemap-and-design.md` |
| 7 | Retention period for submitted contact details | Proposed 12 months | Board | Phase 4, **blocking** | `privacy.md`, `ideas-form.md` |
| 8 | Minimum age and consent rules for the form | Greece's digital consent age is 15 (verify). Options: "15 or older or with parent's permission", or ask for a parent's contact for under-15s | Board, with legal advice | Phase 4, **blocking** | `privacy.md`, `ideas-form.md` |
| 9 | Photo and video consent process, especially for minors | Written forms, who stores them, where | Board | Phase 3 | `privacy.md`, `handover.md` |
| 10 | Who receives the form notification emails? | The organization inbox (president) and anyone else | President | Phase 4 | `ideas-form.md` |
| 11 | Erasmus+ visibility requirements | Exact emblem and wording from the grant agreement or national agency (verify) | President / project coordinators | Phase 3 | `content-model.md`, `sitemap-and-design.md` |
| 12 | Visual identity | Logo, colors, fonts with Greek support. Subtle polish or bold and playful? | Group | Phase 1 for basics, Phase 5 for polish | `sitemap-and-design.md` |
| 13 | Does the organization qualify for Google Workspace for Nonprofits? | Would give a domain mailbox and higher quotas | President | Phase 0 | `accounts.md`, ADR-007 |
| 14 | Who are the content editors? | President plus 1-2 others | President | Phase 2 | `handover.md`, `accounts.md` |
| 15 | Which shared password manager? | For example Bitwarden (check free limits) | Developer | Phase 0 | `accounts.md` |

## 3. Technical items to verify during the build

| # | Item | Where it is tested |
|---|---|---|
| T1 | Pages CMS writes image paths that Astro's `image()` accepts | Phase 2 spike |
| T2 | Greek titles produce usable file names or a `slug` field is needed | Phase 2 spike |
| T3 | Branch protection on `main` allows CMS commits | Phase 2 |
| T4 | Workers builds create preview URLs for non-production branches | Phase 1 |
| T5 | Custom domain on Workers when DNS stays outside Cloudflare | Before Phase 6 |
| T6 | Current free-tier limits (Cloudflare build minutes, Gmail quota, newsletter provider) | `operations.md` section 8 |
| T7 | `.pages.yml` syntax in `content-model.md` against the current CMS docs | Phase 2 |
| T8 | Astro `content.config.ts` syntax for the installed Astro version | Phase 2 |
| T9 | Apps Script response is readable from the browser (otherwise use the `no-cors` fallback) | Phase 4 |

## 4. Decided

| Date | Question | Decision | Recorded in |
|---|---|---|---|
| 2026-10-10 | Framework | Astro, static output | `decisions.md` ADR-001 |
| 2026-10-10 | Hosting | Cloudflare Workers with static assets, GitHub Pages as fallback | ADR-002 |
| 2026-10-10 | Content editing | Git-based CMS (Pages CMS), pending the spike | ADR-003 |
| 2026-10-10 | Ideas form backend | Google Apps Script + Google Sheet | ADR-004 |
| 2026-10-10 | Media | YouTube for videos, build-time optimized photos | ADR-005 |
| 2026-10-10 | Accounts | Organization-owned, roles instead of shared logins | ADR-007 |
| 2026-12-27 | Google Maps | Embedded, loads on click. The exact location will be added later | ADR-008, `privacy.md` |
