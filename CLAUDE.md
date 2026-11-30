# Gvanim (team B10)

Colour-coded residence-matching web app for the Eastern Galilee cluster and the WELCOME initiative. Team project for Advanced Web Technologies (61776) at Braude. The full spec and the cluster's working paper are in Yazan's course repo under the git-ignored `materials/` folder (not in this repo: they aren't ours to publish).

## Commands

- `npm install`, `npm run dev`, `npm run build` (runs `tsc -b`, so it fails on type errors), `npm run lint` (oxlint), `npm test` (Vitest), `npm run demo-data` (regenerates the demo scores)
- Before every commit: lint, test and build must all pass.

## Hard rules

- **Commits and pull requests have Yazan as the only author.** Never add a `Co-Authored-By` trailer or any other AI attribution to commit messages or PR descriptions.
- **Never commit to `main`.** Each team member works on their own branch. **All of Yazan's work goes on the branch `YazanSerhan`**: switch to it (and pull) before the first edit. Work reaches `main` through a pull request that a teammate reviews and merges (as the README says); Claude merges `YazanSerhan` into `main` only when Yazan asks.
- **AI disclosure is still required by the course.** After any work Claude does here, add a row to `AI_USAGE.md` (date, tool, what it helped with) and write "TODO: fill in what we read and checked ourselves" in the last column. Never fill in that column.
- The team must be able to explain every line to the lecturer. Write simple, standard code at the course's level. When you use something new, explain it in a sentence or two.
- Ask before adding a new library. The spec already names React-Leaflet or MapLibre, Turf.js, GeoJSON, Recharts or D3, data.gov.il or OpenStreetMap, and MongoDB or Firebase.
- No secrets in git: `.env*` is ignored. Describe needed variables in `.env.example`.

## Code conventions

- React 19 + TypeScript + Vite + Tailwind v4 + React Router (declarative `<Routes>`).
- `erasableSyntaxOnly` is on, so **no `enum`**: use union types (`type TrackId = 'family' | ...`). `verbatimModuleSyntax` is on, so import types with `import type`.
- The UI is Hebrew and right-to-left (`<html lang="he" dir="rtl">`). Use Tailwind's logical classes (`ms-`, `me-`, `ps-`, `pe-`, `text-start`) instead of left/right ones.
- Domain colours come only from `src/domain/domains.ts`. Always show a domain's name next to its colour.
- To add a page: create `src/pages/NamePage.tsx`, add a `<Route>` in `App.tsx`, and a link in `Header.tsx` if it belongs in the nav. Update the Screens table in `README.md`.

## Quality bar: this will be a real public website

Real families will use Gvanim to decide where to live, under the cluster's name. Every feature must meet:

- **Accessibility, Israeli standard IS 5568 (WCAG 2.0 AA).** Use real form elements: one choice from several is a radio group, several choices are checkboxes (`components/ChoiceChip.tsx` does both), sliders are `<input type="range">` with a `<label>`. Never a clickable `<div>`. Every page calls `usePageTitle(...)`. When content changes without a page change (like a questionnaire step), move focus to its heading. Keep a visible focus ring. Body text on light backgrounds is `slate-600` or darker.
- **Privacy, Israeli Privacy Protection Law.** Anonymous by default, collect only what a feature needs, explicit consent before anything leaves the device. No requests to third-party servers (fonts, CDNs, analytics) without consent: serve assets from this site, like the Rubik font in `src/assets/fonts/`.
- **Honest data.** Synthetic or demo data is always labelled as such. Every data layer shows its source and update date: every screen that shows settlement data renders `components/DataNotice.tsx`. The demo settlements in `public/data/settlements.json` are real names with made-up scores; never present them as facts. Demo scores come only from `npm run demo-data` (random 60–80, no pattern by settlement type or community, so no real place looks weak): never hand-edit them. Don't add or remove localities until the cluster sends its official list of authorities.
- **The cluster's principles.** "Match, not ranking": never show a general ranking of settlements (when every weight is equal, the match page shows no ranking). "Why here" reasons are only domains where the settlement is above the cluster average, always shown with the score and the average.
- **Collect only what's used.** Don't ask a question the app doesn't use yet (that's why there's no travel-time question until the workplace is asked).
- **Correctness.** Every change to `matching/engine.ts` or to the calculations in `domain/` comes with a test. The match engine's tests include the working paper's worked example (67.1 / 70.3 / 64.1 filtered); they must keep passing.
- **Real-world use.** Works on a phone and a slow connection, with loading, empty and error states on every screen that shows data: load settlement data with `useSettlementData()` and show `components/DataLoadStatus.tsx` until it's ready.

## Structure and flexibility rules

The project will change a lot (real GIS data, a backend, questionnaire changes, Arabic/English), so each kind of change must touch one place.

| Folder | Holds | Rule |
|--------|-------|------|
| `pages/` | One short file per route | The only place that combines feature folders |
| `profile/`, `matching/`, later `map/`, `welcome/`, ... | One feature each (Lecture 3 "logic packages") | May import `domain/`, `texts/`, `services/`, `store/`, `components/` and `matching/engine.ts`. Never another feature's components. Create the folder only when building the feature |
| `store/` | App-wide state: the family profile (Context + `useReducer`) | Imports only `domain/` and `services/` |
| `components/` | Shared UI used by several features | No feature logic, never imports a feature folder |
| `domain/` | The data model and its rules: ids, colours, lists, types, validation, weight calculations | No text, no React |
| `texts/` | **All** interface text, including domain, track and type names | No Hebrew typed inside components. Add a key to `texts/he.ts` instead |
| `services/` | The only code that loads or saves data | Pages and components never fetch or touch storage directly |

- The family's answers live in one store: read and change them with `useProfile()` from `store/ProfileContext.ts`. Changes go only through the actions in `store/profileReducer.ts`.
- `matching/engine.ts` stays pure calculations (no React, no data loading), so it can be tested alone and later run on a server.
- Saved or received data is never trusted as-is: it goes through a parse function in `domain/` (like `parseProfile`) that keeps only valid values.
- The questionnaire's numbers (default weight, "important" level, thresholds) are named constants in `domain/profile.ts`, never typed inside components.
- `Layout` moves focus to each page's `h1` and scrolls to the top on every page change, so every page needs exactly one `h1`.
- Lists that drive the UI (domains, tracks, filter types) are data in `domain/`. Screens are built by mapping over them, so adding an item never needs a component change.

## Saving tokens

- Don't read `node_modules/`, `dist/` or `package-lock.json`.
