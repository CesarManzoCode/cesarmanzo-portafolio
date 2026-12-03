# cesarmanzo-portafolio

Portfolio of César Alberto Manzo Olivares — software engineer, Guadalajara, México.

The site is built around one idea: **the work should be visible before anyone has to read about it.**
Every project is a *room* painted with the palette of its own captures and led by what it actually
produced — a page rendered by its own browser engine, an incident report, a terminal run, a storefront,
a benchmark curve, a NAT matrix. A browser engine, a hardware store and a classroom never share a treatment.

| Route | What it is |
|---|---|
| `/` | **The selection — five projects and nothing else**: vidrio, CommitProof, bitacora, mta-proof, Ferrol. Five “doors” side by side, then one chapter each, the loop they share, one door to the rest of the work, contact |
| `/projects` | All 24 projects by kind: a contents list, then one band per project in its own palette, led by its capture, by its own evidence drawn at size (scaling curve, release gates, capability matrix, IOPS, mutant matrix, NAT matrix, query plan…) or by a terminal run; a band’s size follows the project’s weight |
| `/projects/:slug` | One continuous descent: the room at full size → the plain story → captures → the **engineering record** (architecture, invariants, trust boundaries, measurements, failures, limitations, what is not proven, how to reproduce) |
| `/technical` | Evidence ledger, kept like one: what was measured on one side of a spine, the main limitation on the other, grouped by how deep each record goes |
| `/technical/:slug` | Kept for old links: opens the project page at its engineering record |
| `/about` | Who, where the work happens (each practice area linked to the projects that show it), the loop, contact |

Bilingual (English / Spanish), English by default.

## Content

All project content lives in `src/data/` and nowhere else:

- `projects.ts` — projects, categories, room stats; `SELECTED` / `SELECTION` (the five projects on `/`, each with what it was checked against) and `REST` (the site order continues with them: Thalyx, chispa, sello, paridad, Andén, calco, veta, oteadero, malla-wg, Thalyx-Kernel, then the earlier work).
- `technical.ts` — one engineering record per project, at the depth it has earned. A section only exists when there is evidence for it.
- `evidence.ts` — the datasets the charts draw, each copied from a machine-readable or tabulated artifact in the project’s own public repository (path noted per dataset): vidrio’s `bench/results/ratio.json` tables, CommitProof’s K7 matrix and findings, bitacora’s `results/c06.json` and `results/c21.json`, mta-proof’s campaign and mutants, sello’s `norms/clauses.json`, Andén’s C13/C26, calco’s `build/bench/results.json`, malla-wg’s `matrix/theory.json` and `findings.json`, Thalyx-Kernel’s K6 campaign and its K7 branch, SupaKernel’s `release/manifest.json`, SupaDiff’s `release-evidence/v1.0.0.json`, and more.
- `runs.ts` — terminal output of each project’s own commands, run on 2026-12-03 from a fresh clone (light demos and criteria, never the heavy campaigns), copied verbatim; the only edits are a local build path shortened to the binary’s name. A run that failed on this machine is shown failing (Andén’s C12).
- `media.ts` — image keys → files in `src/assets/work/`, with intrinsic sizes.

Interface copy is in `src/i18n/content.ts`. Private repositories (Ferrol, Ennard) are described from
their documentation — no source links, code, keys or private data.

`npm test` checks the editorial invariants: `/` presents exactly the five selected projects (its modules may
not reach for the whole collection or name any other project) and the order after them is the one set by the owner; every project placed exactly once in site order, each in its category
and at its technical depth; deep dives keep a limitations / not-proven section; both languages filled
and carrying the same numbers; chart datasets add up to the figures quoted in the copy (vidrio’s 1,794-unit margin and test262 totals, CommitProof’s 130/19/14, the 185 NAT cells, 22 gates, 27×6
capabilities, 56 units, 177 topics…); vidrio’s lead over Servo always stated as one run; every terminal run starts with its command and carries no local path; disclaimers present; and no stale or private wording.

## Why the root shows five

`/` is the one surface nearly every visitor sees, so it presents five projects in full rather than twenty-four
in part, and the design effort is concentrated there. It opens with all five at once — five panels, each in
its own palette with its own real output; the one under the pointer widens to show more of its capture and
the evidence behind it — and each opens a chapter further down, where the header counts `01/05 … 05/05`.
Every selected project carries the same line: what it was **checked against** (web-platform-tests and test262,
Multigres under faults, Railway’s published IOPS, 30 kill -9 and Haraka, 12,027 real products). The rest of the work is one link away,
in the index and the evidence ledger; project pages of the selection lead back to their chapter.

## How the evidence is shown

- **Annotated captures** (`Annotated` in `src/components/primitives.tsx`): numbered pins placed by hand on a real
  capture, each pointing at something visibly there, with the notes beside it. The notes are the accessible content.
  Pins live in `PINS` in `src/components/Rooms.tsx`; if a capture is replaced, its pins must be re-placed.
- **One composition per selected project**: vidrio’s own renders of real pages next to its `vjs` run, the per-directory
  web-platform-tests ratios against Servo and the test262 misses; CommitProof’s incident-report timeline with pins, its K7
  matrix run by run and its findings; bitacora’s IOPS against the published reference, its write path and a replica run;
  mta-proof’s 42-attempt backoff, its kill campaign and its mutant matrix; Ferrol’s catalogue, reduction and rubric.
- **Flows** (`Flow` in `src/components/charts.tsx`) draw the pipeline each repository documents — nothing more.
- **Terminals** (`Terminal`) show the verbatim runs of `src/data/runs.ts`.
- **The loop** on Home and About is drawn as one: six steps and a return from the last to the first.

## Design system

- **Type:** Archivo (variable, weight 100–900 and width 62–125 %) — pushed narrow and heavy for names and numbers, wide and small for labels, left alone for reading — plus JetBrains Mono for anything a machine produced. Self-hosted, latin + latin-ext.
- **Colour:** the site’s own surfaces are neutral (bone paper, ink). Each room’s palette is lifted from the project’s captures (`.room-<slug>` in `src/styles/index.css`); the engineering record shares one dark ground so technical readers find the same structure everywhere.
- **Motion:** each chart has one meaningful motion — a verify run filling in, a benchmark line drawing itself — driven by a single `IntersectionObserver`, and none under `prefers-reduced-motion`.

## Project imagery

Everything under `src/assets/work/` is a real capture or diagram taken from the project it illustrates:

| File | Origin |
|---|---|
| `thalyx-*.svg` | `CesarManzoCode/thalyx` → `docs/media/` |
| `orux-*.webp`, `orux-flow.svg` | `CesarManzoCode/orux` → `docs/img/` |
| `ferrol-*.webp` | `CesarManzoCode/ferrol` → `docs/capturas/` (private repo) |
| `acredita-*.webp` | `CesarManzoCode/study-acreditabach` → `docs/media/` |
| `studymation-*.webp`, `studymation-pipeline.svg` | `CesarManzoCode/Studymation` → `docs/media/` |
| `indice-cero-*.webp`, `indice-cycle.svg` | `CesarManzoCode/cpp-ceti` (Índice Cero) → `docs/media/`, sidebar cropped |
| `rice-signal.webp` | `CesarManzoCode/cesarmanzocode-rice` → `wallpapers/` |
| `vidrio-*.webp` | Pages rendered by vidrio 0.1.0 (built from `CesarManzoCode/vidrio` main), taken through its own WebDriver server on 2026-12-03, 800×600; four rendered, seven blank ones discarded |
| `commitproof-timeline.webp`, `commitproof-campaign.webp` | `CesarManzoCode/commitproof` → `evidence/K6/report/*.html` (timeline section) and `evidence/K7/report/k7/index.html`, rendered in Chromium; the K6 report re-renders byte-identical with `make ci-report` |
| `paridad-docs.webp` | `CesarManzoCode/paridad` → `docs/emails.html` as generated, rendered in Chromium |

Nothing here is a mock-up. PNGs are converted to WebP and, where a capture has wide empty margins,
cropped — never composited, restyled or redrawn. Window frames around captures carry a label we wrote,
never an invented URL. The only change to the two repository SVG diagrams is the removal of their
`aria-label` (the site supplies its own alt text).

## Develop

```sh
npm install
npm run dev        # http://localhost:5173
npm run check      # typecheck + lint + content tests + build
npm run preview
```

Routing uses the History API with no router dependency (`src/router.tsx`); `vercel.json` rewrites
unknown paths to `index.html`. `VITE_BASE_PATH` sets Vite’s base if the site is served from a sub-path.

## Social image

`public/og.png` (1200×630) is rendered from `scripts/og.html`, which mirrors the five doors of `/` with the real captures and
two drawn panels (bitacora’s IOPS, mta-proof’s backoff). To regenerate it, open that file in a browser at a 1200×630
viewport and screenshot it.
