# גוונים – מצפן המגורים של הגליל המזרחי

**Gvanim** is a web app that helps families, professionals, educators and returning residents find where they would feel at home in the Eastern Galilee. It speaks one "colour language": each of 8 life domains has its own colour. The family is "coloured" by what matters to it (a short questionnaire), the area is "coloured" by what it offers (a hexagon map), and a transparent match engine connects the two.

Guiding principle: **match, not rank**. There is no good or bad settlement, only a better or worse fit for a specific family.

Team B10 project for Advanced Web Technologies (61776), Braude, winter 2026–27, with the Eastern Galilee cluster and the WELCOME initiative.

> Until the cluster's regional GIS is ready, the app will run on real settlement names and locations from open data with **synthetic domain scores**, in the same shape the real GIS API will return. (The data layer isn't built yet.)

## Team

| Name | Role |
|------|------|
| Yazan Serhan | |
| Fares Naser | |
| Lamis Odatalla | |
| Tali Hamoud | |

## Run it

```bash
npm install   # first time, and after pulling new dependencies
npm run dev   # dev server; open the URL it prints
```

| Script | What it does |
|--------|--------------|
| `npm run dev` | Dev server with instant reload |
| `npm run build` | Type-checks with TypeScript, then builds into `dist/` |
| `npm run lint` | Lints with oxlint |
| `npm run preview` | Serves the built `dist/` |

## Stack

| Tool | Why |
|------|-----|
| [React](https://react.dev) + [TypeScript](https://www.typescriptlang.org) | UI as components, with types that catch data-shape mistakes early |
| [Vite](https://vite.dev) | Dev server and production build |
| [React Router](https://reactrouter.com) | Pages by URL without reloads |
| [Tailwind CSS](https://tailwindcss.com) | Styling with utility classes, mobile first |

Planned, as named in the project spec: React-Leaflet (map), Turf.js (hexagon grid, GeoJSON), Recharts (fingerprint and radar charts), an open-data API (data.gov.il), and a cloud database.

## Screens

| Route | Page | Spec requirement |
|-------|------|------------------|
| `/` | `HomePage` | Choose a track (family / professional / educator / returning) |
| `/questionnaire` | `QuestionnairePage` | "The family's colour" questionnaire, domain sliders, must-have thresholds (built: steps 1–3) |
| `/result` | `FamilyColorPage` | The family's colour fingerprint (built: arcs, leading domains, shares, answers summary) |
| `/match` | `MatchPage` | Match map + ranked list |
| `/settlements/:id` | `SettlementPage` | "Why here" |
| `/compare` | `ComparePage` | Radar comparison with up to 3 settlements |
| `/welcome` | `WelcomeRequestPage` | Request WELCOME support (explicit consent) |
| `/pro` | `ProDashboardPage` | Professional interface and demand dashboard (login) |
| `/admin` | `AdminPage` | Data management (login) |

## Structure

Organized by Lecture 3's method: each feature is a "logic package" folder, with low coupling between folders and high cohesion inside each one.

```
src/
  main.tsx              entry point: mounts <App /> inside the router
  App.tsx               the route table, wrapped in the family profile store
  index.css             Tailwind and the font
  pages/                one short file per route; the only place that combines features
  profile/              Interface 1, "the family's colour": the questionnaire, the family profile store,
                        and the result page (colour fingerprint, domain shares, answers summary)
  components/           shared UI: Layout, Header, Footer, Logo, ChoiceChip, PagePlaceholder, usePageTitle
  assets/fonts/         the Rubik font (Hebrew, Latin, Arabic), served from this site
  domain/               the data model: domains and colours, tracks, filter types, the FamilyProfile type,
                        and weight calculations shared with the future match engine (weights.ts)
  texts/                all interface text (he.ts). A new language is one new file
  services/             the only code that loads or saves data (today: the profile in sessionStorage)
```

Coming next, each in its own folder: `matching/` (the match engine and results), `map/` (Interface 2, the hexagon map), `welcome/` (the support request).

### Where each future change lands

| Change | Files to touch |
|--------|----------------|
| Real data from the cluster's GIS, or a backend (Express/MongoDB or Supabase) | `services/` only |
| New or changed questionnaire questions | `profile/` and `texts/` |
| Add or rename a domain, change a colour | `domain/domains.ts` and `texts/he.ts` (also by hand: `public/favicon.svg` and the word "שמונה" in the home page heading) |
| Arabic or English | a new file in `texts/`, plus a language switch that also sets `<html lang dir>` (not built yet) |
| Questionnaire rules (default weight, "important" level, thresholds) | the constants in `domain/profile.ts` |
| A new feature | a new folder and one route |

### The family profile store

The questionnaire's answers are needed on several pages, so they live in one place: `ProfileProvider` (React Context + `useReducer`) wraps the whole app. Any component reads or changes them with `useProfile()`. Every change is an action handled in `profile/profileReducer.ts`. The answers are kept in `sessionStorage`: they survive a refresh and never leave the device (anonymous by default, as the spec requires), and the "מחיקת התשובות" button deletes them. Saved answers are checked value by value when loaded (`parseProfile` in `domain/profile.ts`), so old or broken data can't break the app.

### The family's colour

Each domain's **share** is its weight divided by the sum of all weights (`weightShares` in `domain/weights.ts`). It's the same "weight" the spec's match formula uses: Σ(weight × score) ÷ Σ(weights). If every weight is 0, all domains count equally. The fingerprint draws one half-circle arc per domain, as thick as its share, always in the same ring order. The headline shows the two strongest domains that have any weight at all. Percentages use the largest-remainder method, so they always add up to exactly 100.

The questionnaire's current step is in the URL (`/questionnaire?step=2`), so the phone's Back button, a refresh, and links all work step by step.

## Working together

- **Nobody commits to `main`.** Each member works on their own branch, named after them (Yazan's is `YazanSerhan`).
- First time: `git switch main`, `git pull`, `git switch -c <YourName>`, `git push -u origin <YourName>`. After that, just `git switch <YourName>`.
- To get your teammates' merged work: `git switch <YourName>`, then `git merge main`.
- Run `npm run lint` and `npm run build` before you push. The build fails on type errors.
- When your work is ready, open a pull request from your branch into `main`.

## Standards

Gvanim is built to be a real public website:

- **Accessibility:** Israeli standard IS 5568 (WCAG 2.0 AA): keyboard and screen-reader support, real form controls, a unique title per page, visible focus.
- **Privacy:** anonymous by default, and no requests to third-party servers. The questionnaire's answers stay in the browser's `sessionStorage` and are deleted when the tab closes. The font is served from this site.
- **Honest data:** demo data is always labelled, and every data layer shows its source and update date.

## Credits

- [Rubik](https://github.com/googlefonts/rubik) font by The Rubik Project Authors, SIL Open Font License 1.1 (`src/assets/fonts/OFL.txt`), files from [Fontsource](https://fontsource.org).

## AI usage

The course allows AI tools with disclosure. Every use is logged in [AI_USAGE.md](AI_USAGE.md).
