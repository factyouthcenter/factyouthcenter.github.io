# factyouthcenter.github.io

FACT Website

The site lives in `site/`. It is built with [Astro](https://astro.build), which uses Vite for its dev server. The current design is a draft: its projects, workshops, news, photos and contact details are samples.

## First time: clone and start

You need [Git](https://git-scm.com) and [Node.js](https://nodejs.org) 22.23.4 or newer (`node --version` shows yours).

```bash
git clone https://github.com/factyouthcenter/factyouthcenter.github.io.git
cd factyouthcenter.github.io/site
npm install
npm run dev
```

Then open <http://localhost:4321>. It sends you to Greek (`/el/`) or English (`/en/`), depending on your browser language.

You do not need to build anything first. The photos are in the repository, and the dev server prepares them when a page asks for them, so the first visit to a page can be a little slower.

## Every other time

```bash
cd site
npm run dev
```

Run `npm install` again if `package.json` or `package-lock.json` changed after a `git pull`.

Pages reload when you save a file. Press `Ctrl+C` to stop the server. If it is running in the background, use `npx astro dev stop`.

## Folders that are not in the repository

These are listed in `.gitignore`, because each computer makes its own copy. They are safe to delete: the command brings them back.

| Folder | What it is | Made by |
| --- | --- | --- |
| `site/node_modules/` | The installed dependencies | `npm install` |
| `site/dist/` | The finished site | `npm run build` |
| `site/.astro/` | Astro's working files | `npm run dev` or `npm run build` |

The private settings file `site/.env` is also left out. Never commit it.

## Other commands

Run these inside `site/`.

| Command | What it does |
| --- | --- |
| `npm run build` | Builds the finished site into `site/dist/` |
| `npm run preview` | Serves the built site, to check it before publishing. Run `npm run build` first |
| `npm run check` | Looks for type errors |

## Ideas form

The form runs in preview mode and sends nothing until it has an address to send to. To connect it, copy `site/.env.example` to `site/.env`, fill in `PUBLIC_IDEAS_ENDPOINT` and restart the server. The setup is described in [docs/ideas-form.md](docs/ideas-form.md).

## Where things are

| Folder | Contents |
| --- | --- |
| `site/src/content/` | Projects, workshops, news, team and page texts, in `el/` and `en/` |
| `site/src/assets/` | Photos, and the cut-out team portraits in `team/` |
| `site/src/data/site.json` | Address, map location (`mapQuery`), email, opening hours and social links |
| `site/src/lib/i18n.ts` | Menu, button and heading texts, in both languages |
| `site/src/styles/global.css` | Colors of the light and dark theme, fonts, corners and spacing |
| `site/src/components/` | Header, hero, cards and other parts of the pages |
| `site/src/pages/` | The pages |
| `assets/` | The original logo files, and reference screenshots in `inspo/` |
| `docs/` | Decisions, plans and guides |
