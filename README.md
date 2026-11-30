# גוונים – מצפן המגורים של הגליל המזרחי

**Gvanim** is a web app that helps families, professionals, educators and returning residents find where they would feel at home in the Eastern Galilee. It speaks one "colour language": each of 8 life domains has its own colour. The family is "coloured" by what matters to it (a short questionnaire), the area is "coloured" by what it offers (a hexagon map), and a transparent match engine connects the two.

Guiding principle: **match, not rank**. There is no good or bad settlement, only a better or worse fit for a specific family.

Team B10 project for Advanced Web Technologies (61776), Braude, winter 2026–27, with the Eastern Galilee cluster and the WELCOME initiative.

> Until the cluster's regional GIS is ready, the app runs on real settlement names and locations from open data with **synthetic domain scores**, in the same shape the real GIS API will return.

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
| `/questionnaire` | `QuestionnairePage` | "The family's colour" questionnaire, domain sliders, must-have thresholds |
| `/result` | `FamilyColorPage` | The family's colour fingerprint |
| `/match` | `MatchPage` | Match map + ranked list |
| `/settlements/:id` | `SettlementPage` | "Why here" |
| `/compare` | `ComparePage` | Radar comparison with up to 3 settlements |
| `/welcome` | `WelcomeRequestPage` | Request WELCOME support (explicit consent) |
| `/pro` | `ProDashboardPage` | Professional interface and demand dashboard (login) |
| `/admin` | `AdminPage` | Data management (login) |

## Structure

```
src/
  main.tsx              entry point: mounts <App /> inside the router
  App.tsx               the route table
  index.css             Tailwind and the font
  domain/               shared data model: the 8 domains and their colours, the tracks
  components/           shared UI: Layout, Header, Footer, Logo
  pages/                one file per route
```

Planned as the app grows (client-side architecture: low coupling between folders, high cohesion inside each):

```
  features/<name>/      the logic and components of one feature (questionnaire, matching, map, ...)
  services/             the ONLY place that loads or saves data. Today: JSON files.
                        Later: an API (Express/MongoDB or Supabase) without touching the pages.
```

## Working together

- Pull before you start: `git pull`.
- Work on a branch per feature (`git switch -c questionnaire`), open a pull request, and have one teammate review it before merging.
- Run `npm run build` before you push. It fails on type errors.

## AI usage

The course allows AI tools with disclosure. Every use is logged in [AI_USAGE.md](AI_USAGE.md).
