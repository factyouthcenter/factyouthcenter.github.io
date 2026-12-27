# Content Model Specification

**Project:** FACT website
**Status:** Draft
**Last updated:** 2026-12-27
**Related:** [[stack.md]], [[sitemap-and-design.md]], [[handover.md]], [[open-questions.md]]

## 1. Purpose

Define the content types the president and other editors manage through the CMS, and the fields of each. This file is the single source of truth for both the Astro content collection schemas and the CMS configuration. If a field changes, change it here first.

## 2. Principles

- **Keep it small.** Three editable content types (Project, Workshop, News post) plus a few single pages and site settings. Fewer fields mean fewer mistakes.
- **Required fields are only what the page truly needs.** Everything else is optional.
- **Accessibility is enforced by the schema.** Every image has alt text.
- **Editors never touch code.** Everything below is editable in the CMS.
- Content is stored as Markdown files with front matter in `src/content/`, committed to the repository by the CMS.

## 3. Language strategy (decision pending)

| Option | How it works | Trade-off |
|---|---|---|
| A. Greek only | One set of files | Simplest, excludes international partners |
| B. Two languages, folder per language | `projects/el/…` and `projects/en/…`, linked by a shared `translationKey` | Clean separation, double the editing work |
| C. Two languages in one file | Fields like `title_el`, `title_en` | One file per item, but long and error-prone forms |

Recommendation if bilingual: **B**, and allow an item to exist in one language only. The decision is listed in [[open-questions.md]]. The schemas below are written for a single language and gain a `lang` field (or folder) under option B.

## 4. Shared rules

| Rule | Value |
|---|---|
| File name = URL slug | Lowercase Latin letters, digits and hyphens, for example `summer-exchange-2027.md`. For Greek titles, the slug is Latin. |
| Dates | `YYYY-MM-DD` |
| Title | Up to 80 characters |
| Summary | Up to 200 characters, plain text, used on cards and in link previews |
| Cover image | Landscape, at least 1600 px wide, JPG or PNG |
| Alt text | Required for every image, at least 5 characters, describes what is in the photo |
| Draft | `draft: true` hides the item from the live site |
| Body | Markdown: headings, bold, italics, links, lists. No raw HTML. |

Scheduled publishing is not supported (static site). A future date does not hide an item.

## 5. Collections

### 5.1 Project (`src/content/projects/`)

Erasmus+ projects, mobilities, local initiatives.

| Field | Type | Required | Notes |
|---|---|---|---|
| `title` | string | Yes | Max 80 |
| `summary` | string | Yes | Max 200 |
| `type` | select | Yes | `erasmus-plus`, `mobility`, `local`, `other` |
| `status` | select | Yes | `upcoming`, `ongoing`, `completed` |
| `startDate` | date | Yes | |
| `endDate` | date | No | |
| `location` | string | No | City, country |
| `partners` | list of strings | No | Partner organizations or countries |
| `cover` | image | Yes | |
| `coverAlt` | string | Yes | |
| `gallery` | list of {image, alt} | No | Additional photos |
| `youtubeUrl` | URL | No | Embedded as a click-to-load player |
| `applyUrl` | URL | No | Link to apply or learn more |
| `erasmusFunded` | boolean | No (default false) | Shows the EU funding acknowledgment (see note) |
| `featured` | boolean | No | Shown on the home page |
| `draft` | boolean | No | |
| body | Markdown | Yes | Full description |

**Note on EU funding.** Erasmus+ projects normally must show the EU emblem and a funding statement. The exact wording and logo rules come from the grant agreement and the current Erasmus+ visibility guidelines (**verify**). The site renders it automatically when `erasmusFunded` is true, so editors do not have to remember it.

### 5.2 Workshop (`src/content/workshops/`)

Art and theater workshops, discussions, and other recurring or one-off activities at the youth center.

| Field | Type | Required | Notes |
|---|---|---|---|
| `title` | string | Yes | |
| `summary` | string | Yes | |
| `category` | select | Yes | `art`, `theater`, `discussion`, `other` |
| `schedule` | string | Yes | Free text, max 120, for example "Thursdays, 18:00-20:00" |
| `startDate` | date | No | For dated series or one-offs |
| `endDate` | date | No | |
| `location` | string | No | Default "Youth center" |
| `facilitator` | string | No | |
| `audience` | string | No | For example "Ages 15-25" |
| `howToJoin` | string | No | How to register or whom to contact |
| `cover` | image | Yes | |
| `coverAlt` | string | Yes | |
| `active` | boolean | No (default true) | Inactive workshops move to "past" |
| `draft` | boolean | No | |
| body | Markdown | Yes | |

### 5.3 News post (`src/content/news/`)

| Field | Type | Required | Notes |
|---|---|---|---|
| `title` | string | Yes | |
| `date` | date | Yes | Used for ordering |
| `summary` | string | Yes | |
| `cover` | image | No | |
| `coverAlt` | string | Only if `cover` is set | |
| `tags` | list of strings | No | |
| `draft` | boolean | No | |
| body | Markdown | Yes | |

### 5.4 Pages (`src/content/pages/`)

Single pages edited as files: `about`, `youth-center`, `privacy`.

| Field | Type | Required |
|---|---|---|
| `title` | string | Yes |
| `description` | string (max 160, for search and previews) | Yes |
| `heroImage` / `heroAlt` | image / string | No |
| body | Markdown | Yes |

### 5.5 Site settings (`src/data/site.json`)

Edited as a single file in the CMS.

| Field | Notes |
|---|---|
| `orgName`, `tagline` | |
| `email`, `phone` | Public contact details |
| `address`, `metro` | Shown under the map, in both languages |
| `mapQuery` | What Google Maps searches for: the full address, or coordinates. Used by the embedded map (loads on click, `privacy.md`) and by the "Open in Google Maps" link. **To do:** it is "Athens, Greece" until the location of the youth center is added |
| `openingHours` | Free text |
| `social` | `instagram`, `facebook`, `youtube`, `tiktok` URLs (all optional) |
| `footerNote` | Short text, for example funding acknowledgment |

### 5.6 Team member (`src/content/team/`)

The people in "Meet the team" on the About page. One file per person and language.

| Field | Type | Required | Notes |
|---|---|---|---|
| `name` | string | Yes | |
| `role` | string | Yes | For example "Theater" |
| `order` | number | Yes | Lowest first |
| `shape` | number | No (default 1) | The shape and colors behind the person (1 to 6) |
| `photo` | image | No | A cut-out: PNG or WebP with a transparent background, about 850 x 800 px, head at the top and shoulders at the bottom edge. Without it, the first letter of the name is shown. Needs written consent (`privacy.md`, section 9) |
| `photoAlt` | string | With a photo | |
| `draft` | boolean | No | |

## 6. Ordering and filtering

| Collection | Default order | Home page |
|---|---|---|
| Projects | `startDate` descending, upcoming and ongoing first | Featured items, then latest |
| Workshops | Active first, then by title or start date | Next 3 active |
| News | `date` descending | Latest 3 |

Drafts are excluded in production builds.

## 7. Astro schema (`src/content.config.ts`)

Syntax follows Astro 5's content layer. Check the docs of the installed Astro version at build time (the `z` import has moved between versions).

```ts
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string().max(80),
      summary: z.string().max(200),
      type: z.enum(['erasmus-plus', 'mobility', 'local', 'other']),
      status: z.enum(['upcoming', 'ongoing', 'completed']),
      startDate: z.coerce.date(),
      endDate: z.coerce.date().optional(),
      location: z.string().optional(),
      partners: z.array(z.string()).default([]),
      cover: image(),
      coverAlt: z.string().min(5),
      gallery: z.array(z.object({ image: image(), alt: z.string().min(5) })).default([]),
      youtubeUrl: z.string().url().optional(),
      applyUrl: z.string().url().optional(),
      erasmusFunded: z.boolean().default(false),
      featured: z.boolean().default(false),
      draft: z.boolean().default(false),
    }),
});

const workshops = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/workshops' }),
  schema: ({ image }) =>
    z.object({
      title: z.string().max(80),
      summary: z.string().max(200),
      category: z.enum(['art', 'theater', 'discussion', 'other']),
      schedule: z.string().max(120),
      startDate: z.coerce.date().optional(),
      endDate: z.coerce.date().optional(),
      location: z.string().default('Youth center'),
      facilitator: z.string().optional(),
      audience: z.string().optional(),
      howToJoin: z.string().optional(),
      cover: image(),
      coverAlt: z.string().min(5),
      active: z.boolean().default(true),
      draft: z.boolean().default(false),
    }),
});

const news = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/news' }),
  schema: ({ image }) =>
    z
      .object({
        title: z.string().max(80),
        date: z.coerce.date(),
        summary: z.string().max(200),
        cover: image().optional(),
        coverAlt: z.string().optional(),
        tags: z.array(z.string()).default([]),
        draft: z.boolean().default(false),
      })
      .refine((d) => !d.cover || (d.coverAlt && d.coverAlt.length >= 5), {
        message: 'Add alt text for the cover image',
        path: ['coverAlt'],
      }),
});

const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string().max(160),
      heroImage: image().optional(),
      heroAlt: z.string().optional(),
    }),
});

export const collections = { projects, workshops, news, pages };
```

A schema error fails the build with a clear message, so a bad entry never reaches the live site. Check how the CMS surfaces that to editors (see risks).

## 8. CMS configuration (sketch)

Pages CMS reads a `.pages.yml` file in the repository root. This is a sketch of the pattern, not a tested file. **Verify the syntax against the Pages CMS documentation.**

```yaml
media:
  input: src/assets/uploads
  output: /src/assets/uploads      # must produce a path that Astro's image() accepts (see risks)

content:
  - name: projects
    label: Projects
    type: collection
    path: src/content/projects
    fields:
      - { name: title, label: Title, type: string, required: true }
      - { name: summary, label: Short summary, type: text, required: true }
      - { name: type, label: Type, type: select, required: true,
          options: { values: [erasmus-plus, mobility, local, other] } }
      - { name: startDate, label: Start date, type: date, required: true }
      - { name: cover, label: Cover photo, type: image, required: true }
      - { name: coverAlt, label: Describe the photo, type: string, required: true }
      - { name: draft, label: Hide from website, type: boolean }
      - { name: body, label: Description, type: rich-text }
  # workshops, news, pages and site settings follow the same pattern
```

Use plain-language labels in the CMS ("Hide from website" instead of "draft"), and group optional fields so the default form is short.

## 9. Risks to prove early (CMS spike)

These are the integration points most likely to cause trouble. Test them with one real entry before building everything (`roadmap.md`, phase 2).

1. **Image paths.** Astro's `image()` helper expects a path it can resolve from the content file (for example `../../assets/uploads/photo.jpg`). The CMS must write paths in that form. If it cannot, fall back to a string field plus a lookup with `import.meta.glob`, or accept un-optimized images in `public/` for those fields only.
2. **Greek titles and slugs.** Check what file name the CMS generates from a Greek title. If it produces an unusable name, add a required `slug` field.
3. **Schema errors.** Check what the editor sees if a required field is missing and the build fails.
4. **HEIC photos.** iPhone HEIC files may not be processed. The handover guide tells editors to upload JPG (`handover.md`).
5. **Repo growth.** Original phone photos add up. See the repository size budget in `operations.md`.
