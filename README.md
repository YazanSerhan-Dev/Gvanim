# גוונים – מצפן המגורים של הגליל המזרחי

**Gvanim** is a web app that helps families, professionals, educators and returning residents find where they would feel at home in the Eastern Galilee. It speaks one "colour language": each of 8 life domains has its own colour. The family is "coloured" by what matters to it (a short questionnaire), the area is "coloured" by what it offers (a hexagon map), and a transparent match engine connects the two.

Guiding principle: **match, not rank**. There is no good or bad settlement, only a better or worse fit for a specific family.

Team B10 project for Advanced Web Technologies (61776), Braude, winter 2026–27, with the Eastern Galilee cluster and the WELCOME initiative.

> **Demo data.** Until the cluster's regional GIS is ready, the app runs on a demo dataset: 21 real settlements in 10 authorities of the Eastern Galilee, with **random domain scores between 60 and 80**. It's labelled on every screen that shows it. The data has the same shape the real GIS API will return. The demo doesn't yet cover every community in the cluster: we're waiting for the cluster's official list of its 18 authorities and their localities, and the real scores.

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
| `npm test` | Runs the automated tests (Vitest): the match engine, weights, data and profile checks |
| `npm run demo-data` | Regenerates the random demo scores in `public/data/settlements.json` |
| `npm run preview` | Serves the built `dist/` |

## Stack

| Tool | Why |
|------|-----|
| [React](https://react.dev) + [TypeScript](https://www.typescriptlang.org) | UI as components, with types that catch data-shape mistakes early |
| [Vite](https://vite.dev) | Dev server and production build |
| [React Router](https://reactrouter.com) | Pages by URL without reloads |
| [Tailwind CSS](https://tailwindcss.com) | Styling with utility classes, mobile first |
| [Vitest](https://vitest.dev) | Automated tests, so the match engine is provably correct |

Planned, as named in the project spec: React-Leaflet (map), Turf.js (hexagon grid, GeoJSON), Recharts (fingerprint and radar charts), an open-data API (data.gov.il), and a cloud database.

## Screens

| Route | Page | Spec requirement |
|-------|------|------------------|
| `/` | `HomePage` | Choose a track (family / professional / educator / returning) |
| `/questionnaire` | `QuestionnairePage` | "The family's colour" questionnaire, domain sliders, must-have thresholds (built: steps 1–3) |
| `/result` | `FamilyColorPage` | The family's colour fingerprint (built: arcs, leading domains, shares, answers summary) |
| `/match` | `MatchPage` | Match map + ranked list (built: ranked list with "why here", filtered-out list with reasons; no map yet) |
| `/settlements/:id` | `SettlementPage` | "Why here" (built: match score, filter warnings, above-average strengths, score breakdown table, "not found" state) |
| `/compare` | `ComparePage` | Radar comparison with up to 3 settlements (built: SVG radar chart of the family's preference shape and the chosen settlements, score table, choice kept in the URL `?ids=`; mark settlements from the match list) |
| `/welcome` | `WelcomeRequestPage` | Request WELCOME support (built: form with validation, shows exactly what would be sent, explicit consent; the prototype sends nothing yet: `services/welcomeService.ts`) |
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
  profile/              Interface 1, "the family's colour": the questionnaire and the result page
                        (colour fingerprint, domain shares, answers summary)
  matching/             the match engine (engine.ts, pure calculations + tests), the results list,
                        and the "why here" settlement page with its score breakdown table
  store/                app-wide state: the family profile (Context + useReducer), used by every feature
  components/           shared UI: Layout, Header, Footer, Logo, ChoiceChip, DomainChip, DataNotice,
                        DataLoadStatus, PagePlaceholder, usePageTitle
  assets/fonts/         the Rubik font (Hebrew, Latin, Arabic), served from this site
  domain/               the data model and its rules: domains, tracks, filters, the family profile,
                        settlements (types + validation) and weight calculations
  texts/                all interface text (he.ts)
  services/             the only code that loads or saves data: the profile (sessionStorage) and the
                        settlement data (settlementService.ts + the useSettlementData hook)
public/data/            the demo settlement data (settlements.json)
scripts/                generate-demo-scores.mjs: makes the random demo scores (npm run demo-data)
docs/                   course documents: B10_Win27.docx (the HW1 Word file, with the interview
                        transcript at its end) and use-case-diagram.png
```

Coming next, in its own folder: `map/` (Interface 2, the hexagon map). Built: `compare/` (radar comparison) and `welcome/` (the support request).

### Where each future change lands

| Change | Files to touch |
|--------|----------------|
| Real data from the cluster's GIS, or a backend (Express/MongoDB or Supabase) | `services/settlementService.ts` only (same `SettlementData` shape) |
| The match formula or a filter | `matching/engine.ts`, and its tests in `matching/engine.test.ts` |
| New or changed questionnaire questions | `profile/` and `texts/` |
| Add or rename a domain, change a colour | `domain/domains.ts` and `texts/he.ts` (also by hand: `public/favicon.svg` and the word "שמונה" in the home page heading) |
| Arabic or English | a new file in `texts/`, plus a language switch that also sets `<html lang dir>` (not built yet) |
| Questionnaire rules (default weight, "important" level, thresholds) | the constants in `domain/profile.ts` |
| A new feature | a new folder and one route |

### The family profile store

The questionnaire's answers are needed on several pages, so they live in one place: `ProfileProvider` (React Context + `useReducer`) wraps the whole app. Any component reads or changes them with `useProfile()`. Every change is an action handled in `store/profileReducer.ts`. The answers are kept in `sessionStorage`: they survive a refresh and never leave the device (anonymous by default, as the spec requires), and the "מחיקת התשובות" button deletes them. Saved answers are checked value by value when loaded (`parseProfile` in `domain/profile.ts`), so old or broken data can't break the app.

### The family's colour

Each domain's **share** is its weight divided by the sum of all weights (`weightShares` in `domain/weights.ts`). It's the same "weight" the spec's match formula uses: Σ(weight × score) ÷ Σ(weights). If every weight is 0, all domains count equally. The fingerprint draws one half-circle arc per domain, as thick as its share, always in the same ring order. The headline shows the two strongest domains that have any weight at all. Percentages use the largest-remainder method, so they always add up to exactly 100.

The questionnaire's current step is in the URL (`/questionnaire?step=2`), so the phone's Back button, a refresh, and links all work step by step.

### The match engine

`matching/engine.ts` follows the spec's three steps, for one family and one settlement:

1. **Filter.** The settlement is filtered out, with a reason, if its type isn't one the family chose, if it offers none of the housing types the family wants, or if its score in a domain is below the family's must-have threshold for that domain. A score exactly at the threshold passes.
2. **Score.** `score = Σ (share × settlement's domain score)`, where each share is the domain's weight ÷ the sum of all weights. That's the spec's `Σ(weight × score) ÷ Σ(weights)`: a score from 0 to 100 (shown as "ציון התאמה … מתוך 100", not a percentage). If every weight is 0, every domain counts equally.
3. **Explain ("why here").** A domain is a reason only if the settlement is **above the cluster average** in it, and the family gives it some weight. Reasons are ranked by `share × (score − cluster average)`, and the three biggest are shown with the settlement's score and the average. So a domain where a settlement is weak is never given as a reason to come, however much the family cares about it. The cluster average is the plain average over all settlements (`averageScores` in `domain/settlements.ts`).

Settlements that pass are ranked by score (equal scores by name). Filtered-out settlements are listed by name, not by score: they aren't matches, and ordering them by score would be a hidden general ranking. The ranking is always personal (principle "match, not ranking"). **If every weight is equal**, a ranking would only be a general average of all settlements, the "league table" the cluster's principles forbid. So the page shows no ranking and no scores: it asks the family to set priorities, and lists the settlements that pass the filters alphabetically.

The spec's third hard filter, the maximum travel time to work, isn't asked yet: it needs to know where the family works (a question for the interview with the cluster). The app doesn't collect what it can't use.

**The "why here" page** (`/settlements/:id`) shows the family's score for one settlement, a warning with the reasons if it doesn't pass their filters, the above-average strengths, and a table of what the score is made of: for every domain, the family's weight, the settlement's score, the cluster average, and the points it added, with the total. Before the questionnaire, or when every weight is equal, it shows no score, only the settlement's scores next to the cluster average. The filter warning is shown in every case, because filters don't depend on the weights. The table's values are rounded one by one, and a note under it says so.

The tests (`matching/engine.test.ts`) include the worked example from the cluster's working paper: family A scores settlement A 67.1 and B 70.3, and C (64.1) is filtered out because its education score 62 is below the family's threshold of 65. They also check that a settlement's weakest domain is never a reason.

### Data

`public/data/settlements.json` holds:

| Part | Shape |
|------|-------|
| `layer` | `source`, `updatedAt` (ISO date), `synthetic` (true for demo data). Shown on screen by `DataNotice` |
| `councils` | `id`, `name`, `type` (`city`, `localCouncil` or `regionalCouncil`) |
| `settlements` | `id`, `name`, `councilId`, `type` (city, local council, community settlement, moshav, kibbutz), `housingTypes` on offer, and `scores`: one 0–100 score per domain |

Data is never trusted as it arrives: `parseSettlementData` (`domain/settlements.ts`) refuses data without a source and a real update date, leaves out any council or settlement with a missing or invalid field, and keeps only the first record when an id repeats. If no valid settlement is left, the page says there's no data instead of blaming the family's filters. A test checks that the demo file has no invalid records. To switch to real data, change only `services/settlementService.ts` so it fetches from the API, keeping the same shape.

**How the demo scores are made.** `npm run demo-data` (`scripts/generate-demo-scores.mjs`) sets every score to a number from 60 to 80, computed from the settlement's id and the domain name: it looks random but is always the same. There's deliberately no pattern by settlement type, size or community, and the band is narrow, so no real place is made to look weak by invented numbers. Never edit the demo scores by hand.

## Working together

- **Nobody commits to `main`.** Each member works on their own branch, named after them (Yazan's is `YazanSerhan`).
- First time: `git switch main`, `git pull`, `git switch -c <YourName>`, `git push -u origin <YourName>`. After that, just `git switch <YourName>`.
- To get your teammates' merged work: `git switch <YourName>`, then `git merge main`.
- Run `npm run lint`, `npm test` and `npm run build` before you push. The build fails on type errors.
- When your work is ready, open a pull request from your branch into `main`. Work reaches `main` only through a pull request that a teammate reviews and merges.

## Standards

Gvanim is built to be a real public website:

- **Accessibility:** Israeli standard IS 5568 (WCAG 2.0 AA): keyboard and screen-reader support, real form controls, a unique title per page, visible focus.
- **Privacy:** anonymous by default, and no requests to third-party servers. The questionnaire's answers stay in the browser's `sessionStorage`, and the "מחיקת התשובות" button deletes them. The font is served from this site.
- **Honest data:** demo data is always labelled, and every data layer shows its source and update date.

## Credits

- [Rubik](https://github.com/googlefonts/rubik) font by The Rubik Project Authors, SIL Open Font License 1.1 (`src/assets/fonts/OFL.txt`), files from [Fontsource](https://fontsource.org).

## AI usage

The course allows AI tools with disclosure. Section 3 of [B10_Win27.docx](docs/B10_Win27.docx) says how we used them.
