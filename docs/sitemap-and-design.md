# Sitemap and Design Specification

**Project:** FACT website
**Status:** Draft, needs input from the group
**Last updated:** 2026-12-27
**Related:** `content-model.md`, `stack.md`, `privacy.md`, `open-questions.md`

## 1. Purpose

Describe the pages of the website, what each one contains and where its content comes from, and set the design, animation, accessibility and performance rules. Design choices marked **TBD** are decisions for the group.

## 2. Audience and goals

| Audience | What they want |
|---|---|
| Young people (mostly on phones) | What is happening, how to join, how to share an idea |
| Partner organizations and funders | Credible track record of Erasmus+ projects, partners, contact |
| Local community and parents | What the youth center is, where it is, whether it is safe and welcoming |
| Volunteers and the president | Easy updating (`handover.md`) |

Primary calls to action: **join a workshop** and **Bring your own ideas**.

## 3. Sitemap

| Page | URL | Content source |
|---|---|---|
| Home | `/` | Settings, featured projects, next workshops, latest news |
| About | `/about` | `pages/about.md` |
| Projects (list) | `/projects` | `projects` collection |
| Project (detail) | `/projects/<slug>` | One project |
| Workshops (list) | `/workshops` | `workshops` collection |
| Workshop (detail) | `/workshops/<slug>` | One workshop |
| Youth Center | `/youth-center` | `pages/youth-center.md` plus settings (address, hours) |
| News (list) | `/news` | `news` collection |
| News post | `/news/<slug>` | One post |
| Bring your own ideas | `/ideas` | Form (`ideas-form.md`) |
| Contact | `/contact` | Settings |
| Privacy policy | `/privacy` | `pages/privacy.md` (`privacy.md`) |
| Not found | `/404` | Static |

If the site becomes bilingual, each URL gets a language prefix (for example `/el/…` and `/en/…`) and a language switch in the header.

## 4. Navigation

- **Header:** a floating panel with rounded corners, always visible. Logo, About, Youth Center, Projects, Workshops, News, Contact, the language switch, and a highlighted button **Bring your idea**.
- **Projects menu:** hovering over "Projects" (or reaching it with the keyboard) opens a dropdown with all, European and local projects. Clicking "Projects" goes straight to all projects.
- **Beside the header:** a button that turns the animations off, with a tooltip in both languages, and in the top right corner the light/dark theme switch. Both choices are remembered in the visitor's browser (`decisions.md`, ADR-010).
- **Mobile:** menu button opening a full-width list. Large tap targets. The theme switch stays beside the header, and the animations button is a line of text inside the menu, because phones have no hover for a tooltip.
- **Footer:** contact details, social links, privacy link, funding acknowledgment where required, newsletter signup (later).

## 5. Page outlines

**Home**
1. Hero: "Free Active Creative Team", short mission line, and the logo in a large circle with a small "Scroll for more info" note under it. The logo's van drives through an illustrated landscape, by day or by night (`decisions.md`, ADR-009 and ADR-010).
2. "What's on": the next workshops and open calls, with a link to all workshops.
3. Short "About us" text next to a photo slideshow.
4. Featured projects (up to 4), with a link to all projects.
5. The ideas form.
6. Contact: Google Maps embed (loads on click), address, metro stop, opening hours, email, social links.

**About:** one large photo, what FACT stands for, what we do, a short explanation of Erasmus+, and "Meet the team" (cut-out portrait on a colorful shape, name and role, reference: `assets/inspo/meet-the-team-inspo.png`).

**Projects:** filter by type and status. Simple cards with a square-cornered cover, the location as a small spaced label, title and dates. On hover the cover gets a thin outline and a hard, flat shadow, and the text turns the same color (reference: `assets/inspo/post-normal.png` and `post-hover.png`). The lists in Workshops and News use the same hover, with the schedule or date as the label. Detail page: cover, facts (dates, place, partners), description, gallery, video, apply link, funding acknowledgment.

**Workshops:** grouped by category, with a "past" section. Detail page: schedule, audience, facilitator, how to join.

**Youth Center:** what the space offers, address with a map link, opening hours, how to book or visit, photos, house rules (short, welcoming).

**News:** reverse-chronological list and posts.

**Ideas:** one friendly paragraph explaining what happens to an idea, then the form. Expected reply time shown if the group commits to one (`open-questions.md`).

**Contact:** Google Maps embed (loads on click), address, metro stop, opening hours, email, phone, social links.

**Empty states:** "No upcoming workshops right now, share an idea instead" with a link to `/ideas`.

## 6. Visual design

| Element               | Decision                                                                                                       |
| --------------------- | -------------------------------------------------------------------------------------------------------------- |
| Overall mood          | subtle and polished                                                                                            |
| Logo and brand colors | logo in `../assets/` directory, brand colors in `site/src/styles/global.css`                                                            |
| Typography            | One display font and one text font. **Both must include the Greek character set.** Self-hosted (`privacy.md`). |
| Photography           | Real photos of activities, consent confirmed (`privacy.md`)                                                    |
| Icons                 | Inline SVG                                                                                                     |
| Layout                | Mobile first, fluid grid, generous spacing                                                                     |
| Photo frames          | Straight, with slightly rounded corners (1rem). Project, workshop and news cards keep square corners            |
| Dark mode             | Yes: a sunset theme (sienna, plum, cocoa, gold), light by default, with a switch (`decisions.md`, ADR-010)      |

Define colors, spacing and type sizes as CSS variables once, so the look can change in one place.

## 7. Animation rules

Allowed:
- Fade and slide-in on scroll (`IntersectionObserver`), 300-600 ms. Not used in the draft design.
- Hover and focus effects on cards and buttons.
- Page transitions using Astro View Transitions.
- A short hero entrance: the title slides in and the van drives in.
- The globe turn in the hero when the theme changes (`decisions.md`, ADR-010). It runs only while it turns.
- The van that crosses the home page as the visitor scrolls, and the photo slideshow, which has a pause button.

Requirements:
- Animate only `opacity` and `transform`, to avoid layout jumps and keep it smooth on cheap phones. Exceptions: colors (hover and theme change), the card shadow, and the globe, which is drawn with WebGL.
- **Respect `prefers-reduced-motion`**: disable or minimize all movement for users who ask for it.
- **Respect the animations button** (`html[data-motion='off']`): it stops every animation and transition. New CSS is covered automatically. New scripts must ask `isCalm()` in `site/src/lib/motion.ts` before moving anything.
- Motion never carries essential information.
- No autoplay audio. Autoplay video only for a short, muted, looping hero clip that pauses under reduced motion.
- Heavy full-screen effects are out of scope for the first version.

## 8. Accessibility (target: WCAG 2.2 AA)

- Text contrast at least 4.5:1, with visible keyboard focus on every interactive element.
- Fully usable with keyboard only. "Skip to content" link.
- Correct heading order, one `h1` per page. `lang` attribute set per page (`el` or `en`).
- Alt text on all meaningful images (enforced by the schema, `content-model.md`).
- Tap targets at least 44 px. Text can be zoomed to 200% without breaking the layout.
- Form labels, error messages and status announcements as described in `ideas-form.md`.
- Videos from YouTube with captions where available.

## 9. Performance budget

| Metric | Target |
|---|---|
| Largest Contentful Paint | At most 2.5 s on a mid-range phone over 4G |
| Cumulative Layout Shift | Below 0.1 |
| JavaScript per page | Small (aim for under about 100 KB, excluding YouTube) |
| Hero image | Around 200 KB or less after optimization |
| Lighthouse (mobile) | Performance 90+, Accessibility 95+, SEO 95+, Best Practices 95+ |

Rules: all images through Astro `<Image>`, lazy loading below the fold, video behind click-to-load, no render-blocking third-party scripts.

## 10. SEO and sharing

- Unique `<title>` and meta description per page (from `description` and `summary` fields).
- Open Graph image per page, so links shared on Instagram, Facebook and WhatsApp show a proper preview.
- `sitemap.xml` (Astro sitemap integration) and `robots.txt`.
- Clean URLs. Optional structured data (Organization, and Event for workshops) in a later version.

## 11. Brand and content assets needed before building

- [ ] Logo (SVG) and favicon
- [ ] Brand colors and fonts (Greek support confirmed)
- [ ] At least 10 good photos with consent
- [ ] Partner logos with permission to use them
- [ ] EU emblem and funding text for Erasmus+ pages, per the grant rules (verify)
- [ ] Texts for About, Youth Center, Privacy (Greek, and English if bilingual)
- [ ] Contact details, address, opening hours

## 12. Tone of voice

Warm, plain language, short sentences, inclusive. Speak to young people directly. Avoid funding jargon on the main pages and explain terms such as "mobility" and "Erasmus+" the first time they appear.

## 13. Out of scope for version 1

Event calendar with filtering, online registration, user accounts, search, comments, donation or shop features. Candidates for later (`roadmap.md`, phase 8).
