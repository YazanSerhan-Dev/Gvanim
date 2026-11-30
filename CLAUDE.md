# Gvanim (team B10)

Colour-coded residence-matching web app for the Eastern Galilee cluster and the WELCOME initiative. Team project for Advanced Web Technologies (61776) at Braude. The full spec and the cluster's working paper are in Yazan's course repo under the git-ignored `materials/` folder (not in this repo: they aren't ours to publish).

## Commands

- `npm install`, `npm run dev`, `npm run build` (runs `tsc -b`, so it fails on type errors), `npm run lint` (oxlint)

## Hard rules

- **Commits and pull requests have Yazan as the only author.** Never add a `Co-Authored-By` trailer or any other AI attribution to commit messages or PR descriptions.
- **AI disclosure is still required by the course.** After any work Claude does here, add a row to `AI_USAGE.md` (date, tool, what it helped with) and write "TODO: fill in what we read and checked ourselves" in the last column. Never fill in that column.
- The team must be able to explain every line to the lecturer. Write simple, standard code at the course's level. When you use something new, explain it in a sentence or two.
- Ask before adding a new library. The spec already names React-Leaflet or MapLibre, Turf.js, GeoJSON, Recharts or D3, data.gov.il or OpenStreetMap, and MongoDB or Firebase.
- No secrets in git: `.env*` is ignored. Describe needed variables in `.env.example`.

## Code conventions

- React 19 + TypeScript + Vite + Tailwind v4 + React Router (declarative `<Routes>`).
- `erasableSyntaxOnly` is on, so **no `enum`**: use union types (`type TrackId = 'family' | ...`). `verbatimModuleSyntax` is on, so import types with `import type`.
- The UI is Hebrew and right-to-left (`<html lang="he" dir="rtl">`). Use Tailwind's logical classes (`ms-`, `me-`, `ps-`, `pe-`, `text-start`) instead of left/right ones.
- Domain colours come only from `src/domain/domains.ts`. Always show a domain's name next to its colour.
- Data is loaded and saved only through `src/services/` (when it exists), never fetched directly from pages.
- To add a page: create `src/pages/NamePage.tsx`, add a `<Route>` in `App.tsx`, and a link in `Header.tsx` if it belongs in the nav. Update the Screens table in `README.md`.

## Saving tokens

- Don't read `node_modules/`, `dist/` or `package-lock.json`.
